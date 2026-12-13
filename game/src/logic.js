// GILDED GRID TACTICS — pure battle logic (no DOM), so the same code
// runs in the browser and in headless playtests under Node.
(function (root) {
  "use strict";
  var data = (typeof module !== "undefined" && module.exports)
    ? require("./data.js") : root.GG_DATA;
  var COLS = 8, ROWS = 6;

  function makeUnit(cls, side, x, y, id) {
    var c = data.CLASSES[cls];
    return { id: id, cls: cls, side: side, x: x, y: y, hp: c.hp, maxHp: c.hp,
             move: c.move, range: c.range, dmg: c.dmg, heal: c.heal,
             acted: false, moved: false, boss: cls === "king" };
  }
  function createGame(missionIndex) {
    var m = data.MISSIONS[missionIndex];
    var units = [], id = 1, i;
    for (i = 0; i < m.heroes.length; i++)
      units.push(makeUnit(m.heroes[i][0], "hero", m.heroes[i][1], m.heroes[i][2], id++));
    for (i = 0; i < m.foes.length; i++)
      units.push(makeUnit(m.foes[i][0], "foe", m.foes[i][1], m.foes[i][2], id++));
    return { mission: missionIndex, terrain: m.terrain.slice(), units: units,
             turn: 1, phase: "player", screen: "play", selected: null,
             cursor: { x: 0, y: 0 }, floaters: [], log: m.goal,
             stats: { dealt: 0, taken: 0, healed: 0, fallen: 0, slain: 0 } };
  }
  function unitAt(g, x, y) {
    for (var i = 0; i < g.units.length; i++)
      if (g.units[i].hp > 0 && g.units[i].x === x && g.units[i].y === y) return g.units[i];
    return null;
  }
  function dist(a, b) { return Math.abs(a.x - b.x) + Math.abs(a.y - b.y); }
  function alive(g, side) {
    return g.units.filter(function (u) { return u.hp > 0 && u.side === side; });
  }
  // Breadth-first move range; river tiles and occupied tiles block.
  function moveRange(g, u) {
    var seen = {}, out = [], queue = [{ x: u.x, y: u.y, d: 0 }];
    seen[u.x + "," + u.y] = true;
    while (queue.length) {
      var cur = queue.shift();
      if (cur.d > 0) out.push({ x: cur.x, y: cur.y });
      if (cur.d === u.move) continue;
      var dirs = [[1,0],[-1,0],[0,1],[0,-1]];
      for (var i = 0; i < 4; i++) {
        var nx = cur.x + dirs[i][0], ny = cur.y + dirs[i][1], key = nx + "," + ny;
        if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS || seen[key]) continue;
        if (g.terrain[ny][nx] === "r") continue;
        if (unitAt(g, nx, ny)) continue;
        seen[key] = true;
        queue.push({ x: nx, y: ny, d: cur.d + 1 });
      }
    }
    return out;
  }
  function inMoveRange(g, u, x, y) {
    return moveRange(g, u).some(function (t) { return t.x === x && t.y === y; });
  }
  // Tiles the unit could strike from where it stands (Manhattan ring).
  function attackTiles(g, u) {
    var out = [];
    for (var y = 0; y < ROWS; y++) for (var x = 0; x < COLS; x++) {
      var d = Math.abs(x - u.x) + Math.abs(y - u.y);
      if (d >= 1 && d <= u.range) out.push({ x: x, y: y });
    }
    return out;
  }
  function checkEnd(g) {
    if (alive(g, "foe").length === 0) { g.screen = "victory"; return "victory"; }
    if (alive(g, "hero").length === 0) { g.screen = "defeat"; return "defeat"; }
    return null;
  }
  function strike(g, attacker, target) {
    var cover = g.terrain[target.y][target.x] === "f" ? 3 : 0;
    var dmg = Math.max(1, attacker.dmg - cover);
    target.hp = Math.max(0, target.hp - dmg);
    if (attacker.side === "hero") g.stats.dealt += dmg; else g.stats.taken += dmg;
    if (target.hp === 0) {
      if (target.side === "foe") g.stats.slain++; else g.stats.fallen++;
    }
    g.floaters.push({ x: target.x, y: target.y, text: "-" + dmg, kind: "dmg" });
    g.log = data.CLASSES[attacker.cls].name + " hits " +
            data.CLASSES[target.cls].name + " for " + dmg + "!";
    attacker.acted = true;
    checkEnd(g);
    return dmg;
  }
  function healAlly(g, healer, target) {
    var amount = Math.min(healer.heal, target.maxHp - target.hp);
    target.hp += amount;
    g.stats.healed += amount;
    g.floaters.push({ x: target.x, y: target.y, text: "+" + amount, kind: "heal" });
    g.log = "Healer restores " + amount + " HP!";
    healer.acted = true;
    return amount;
  }
  // Enemy AI: advance toward the nearest hero, then strike the
  // weakest hero in range. Deterministic — no randomness anywhere.
  function enemyTurn(g) {
    g.phase = "enemy";
    var foes = alive(g, "foe");
    for (var i = 0; i < foes.length; i++) {
      var foe = foes[i];
      if (g.screen !== "play") break;
      var heroes = alive(g, "hero");
      if (!heroes.length) break;
      var nearest = heroes.slice().sort(function (a, b) {
        return dist(foe, a) - dist(foe, b) || a.hp - b.hp;
      })[0];
      if (dist(foe, nearest) > foe.range) {
        var tiles = moveRange(g, foe);
        tiles.sort(function (a, b) {
          return (Math.abs(a.x - nearest.x) + Math.abs(a.y - nearest.y)) -
                 (Math.abs(b.x - nearest.x) + Math.abs(b.y - nearest.y));
        });
        if (tiles.length) { foe.x = tiles[0].x; foe.y = tiles[0].y; }
      }
      var inRange = alive(g, "hero").filter(function (h) { return dist(foe, h) <= foe.range; });
      if (inRange.length) {
        inRange.sort(function (a, b) { return a.hp - b.hp; });
        strike(g, foe, inRange[0]);
      } else foe.acted = true;
    }
    if (g.screen === "play") {
      g.turn++;
      g.phase = "player";
      g.units.forEach(function (u) { u.acted = false; u.moved = false; });
      g.selected = null;
      g.log = "Your move, commander!";
    }
    return g;
  }
  function nextMission(g) {
    if (g.mission >= data.MISSIONS.length - 1) return null;
    var fresh = createGame(g.mission + 1);
    fresh.stats = g.stats;
    return fresh;
  }
  var api = { COLS: COLS, ROWS: ROWS, createGame: createGame, unitAt: unitAt,
              alive: alive, moveRange: moveRange, inMoveRange: inMoveRange,
              attackTiles: attackTiles, strike: strike, healAlly: healAlly,
              enemyTurn: enemyTurn, checkEnd: checkEnd, nextMission: nextMission, dist: dist };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.GG_LOGIC = api;
})(typeof window !== "undefined" ? window : globalThis);

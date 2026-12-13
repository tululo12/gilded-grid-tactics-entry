// GILDED GRID TACTICS — input, turn flow and screenshot presets.
// Presets (?shot=cover|play|victory|defeat) build honest mid-game
// states through the same logic the player uses.
(function () {
  "use strict";
  var logic = window.GG_LOGIC, data = window.GG_DATA, render = window.GG_RENDER;
  var canvas = document.getElementById("game");
  var ctx = canvas.getContext("2d");
  var params = new URLSearchParams(location.search);
  var shot = params.get("shot");
  var g = logic.createGame(0);
  g.screen = "cover";

  function byClass(side, cls, nth) {
    return g.units.filter(function (u) { return u.side === side && u.cls === cls; })[nth || 0];
  }
  function place(u, x, y, hp) { u.x = x; u.y = y; if (hp != null) u.hp = hp; }
  function presetPlay() {
    g = logic.createGame(1); // River Ford, mid-battle
    g.turn = 4;
    place(byClass("hero", "knight", 0), 4, 1, 22);
    place(byClass("hero", "knight", 1), 0, 4, 30);
    place(byClass("hero", "archer"), 4, 4, 20);
    place(byClass("hero", "mage"), 2, 3, 14);
    place(byClass("hero", "healer"), 1, 4, 20);
    place(byClass("foe", "brute"), 5, 3, 21);
    place(byClass("foe", "goblin", 0), 6, 2, 9);
    place(byClass("foe", "goblin", 1), 7, 1, 16);
    place(byClass("foe", "shaman"), 6, 4, 18);
    place(byClass("foe", "goblin", 2), 5, 1, 0); // already slain
    place(byClass("foe", "goblin", 3), 7, 4, 12);
    g.stats = { dealt: 41, taken: 22, healed: 12, fallen: 0, slain: 1 };
    var archer = byClass("hero", "archer"), brute = byClass("foe", "brute");
    g.selected = archer;
    g.cursor = { x: brute.x, y: brute.y };
    g.fx = { from: { x: archer.x, y: archer.y }, to: { x: brute.x, y: brute.y } };
    g.floaters = [{ x: brute.x, y: brute.y, text: "-9", kind: "dmg" },
                  { x: 4, y: 1, text: "+12", kind: "heal" }];
    g.log = "Archer hits Brute for 9!";
  }
  function presetVictory() {
    g = logic.createGame(2);
    g.turn = 7;
    g.units.forEach(function (u) { if (u.side === "foe") u.hp = 0; });
    place(byClass("hero", "knight", 0), 3, 3, 18);
    place(byClass("hero", "knight", 1), 5, 3, 24);
    g.stats = { dealt: 148, taken: 63, healed: 36, fallen: 0, slain: 6 };
    g.screen = "victory";
  }
  function presetDefeat() {
    g = logic.createGame(2);
    g.turn = 6;
    g.units.forEach(function (u) { if (u.side === "hero") u.hp = 0; });
    g.stats = { dealt: 72, taken: 118, healed: 24, fallen: 5, slain: 2 };
    g.screen = "defeat";
  }
  if (shot === "play") presetPlay();
  else if (shot === "victory") presetVictory();
  else if (shot === "defeat") presetDefeat();
  function draw() { render.draw(ctx, g, logic, data); }
  function clearFxSoon() {
    if (shot) return;
    setTimeout(function () { g.fx = null; g.floaters = []; draw(); }, 1100);
  }
  function endPlayerTurn() {
    if (g.screen !== "play" || g.phase !== "player") return;
    g.selected = null; g.fx = null;
    g.phase = "enemy"; g.log = "Goblins advance…";
    draw();
    setTimeout(function () {
      logic.enemyTurn(g);
      draw(); clearFxSoon();
    }, shot ? 0 : 650);
  }
  function tapTile(x, y) {
    if (g.screen === "cover") { g = logic.createGame(0); draw(); return; }
    if (g.screen === "victory") {
      var next = logic.nextMission(g);
      g = next || logic.createGame(0);
      if (!next) g.screen = "cover";
      draw(); return;
    }
    if (g.screen === "defeat") { g = logic.createGame(g.mission); draw(); return; }
    if (g.phase !== "player") return;
    g.cursor = { x: x, y: y };
    var target = logic.unitAt(g, x, y);
    var sel = g.selected;
    if (sel && !sel.acted && target && target !== sel &&
        logic.dist(sel, target) <= sel.range) {
      if (target.side === "foe") {
        g.fx = { from: { x: sel.x, y: sel.y }, to: { x: target.x, y: target.y } };
        logic.strike(g, sel, target);
        g.selected = null; draw(); clearFxSoon(); return;
      }
      if (target.side === "hero" && sel.heal > 0 && target.hp < target.maxHp) {
        logic.healAlly(g, sel, target);
        g.selected = null; draw(); clearFxSoon(); return;
      }
    }
    if (sel && !sel.acted && !sel.moved && !target && logic.inMoveRange(g, sel, x, y)) {
      sel.x = x; sel.y = y; sel.moved = true;
      g.log = data.CLASSES[sel.cls].name + " moves — now strike!";
      draw(); return; // stays selected so it can attack after moving
    }
    if (target && target.side === "hero" && !target.acted) {
      g.selected = target;
      g.log = data.CLASSES[target.cls].name + " ready!";
    } else if (target) {
      g.selected = target;
      g.log = data.CLASSES[target.cls].name + " · HP " + target.hp + "/" + target.maxHp;
    } else g.selected = null;
    draw();
  }
  canvas.addEventListener("pointerdown", function (ev) {
    var rect = canvas.getBoundingClientRect();
    var px = (ev.clientX - rect.left) * 1024 / rect.width;
    var py = (ev.clientY - rect.top) * 640 / rect.height;
    var btn = window.GG_END_RECT;
    if (g.screen === "play" && btn && px >= btn.x && px <= btn.x + btn.w &&
        py >= btn.y && py <= btn.y + btn.h) { endPlayerTurn(); return; }
    var tx = Math.floor((px - render.BX) / render.T);
    var ty = Math.floor((py - render.BY) / render.T);
    if (g.screen !== "play" || (tx >= 0 && tx < 8 && ty >= 0 && ty < 6)) tapTile(tx, ty);
    else if (g.screen === "play") { g.selected = null; draw(); }
  });
  document.addEventListener("keydown", function (ev) {
    var k = ev.key.toLowerCase();
    if (k === "e") { endPlayerTurn(); return; }
    if (k === "enter" || k === " ") { tapTile(g.cursor.x, g.cursor.y); return; }
    var dx = (k === "arrowright" || k === "d") ? 1 : (k === "arrowleft" || k === "a") ? -1 : 0;
    var dy = (k === "arrowdown" || k === "s") ? 1 : (k === "arrowup" || k === "w") ? -1 : 0;
    if (dx || dy) {
      g.cursor.x = Math.max(0, Math.min(7, g.cursor.x + dx));
      g.cursor.y = Math.max(0, Math.min(5, g.cursor.y + dy));
      ev.preventDefault(); draw();
    }
  });
  draw();
})();

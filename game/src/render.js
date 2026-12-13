// GILDED GRID TACTICS — canvas rendering. Bright cream-and-sky palette
// throughout: the board, ranges, HP and turn state must read clearly
// even shrunk to a small contact-sheet cell. No dark overlays.
(function (root) {
  "use strict";
  var BX = 24, BY = 148, T = 76;
  var INK = "#5b3a1e", CREAM = "#fff8e2", PANEL = "#fffdf4";
  var BODY = { knight: "#ffd84d", archer: "#ffb84d", mage: "#7fd4ff", healer: "#9fe8a8",
               goblin: "#c9a7ff", brute: "#b388ff", shaman: "#e1a7ff", king: "#a678ff" };

  function rr(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function text(c, s, x, y, size, color, align, weight) {
    c.fillStyle = color; c.textAlign = align || "center"; c.textBaseline = "middle";
    c.font = (weight || 800) + " " + size + "px Verdana, Geneva, sans-serif";
    c.fillText(s, x, y);
  }
  function chip(c, x, y, w, label, fill) {
    rr(c, x, y, w, 44, 22); c.fillStyle = fill; c.fill();
    c.lineWidth = 3; c.strokeStyle = "#ffffff"; c.stroke();
    text(c, label, x + w / 2, y + 23, 24, "#ffffff");
  }
  function star(c, x, y, r, fill) {
    c.beginPath();
    for (var i = 0; i < 10; i++) {
      var rad = i % 2 ? r * 0.45 : r, a = -Math.PI / 2 + i * Math.PI / 5;
      var px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath(); c.fillStyle = fill; c.fill();
    c.lineWidth = 2; c.strokeStyle = "#ffffff"; c.stroke();
  }
  // One big readable unit: chunky body, head, class weapon, glyph badge.
  function drawUnit(c, u, cx, cy, s, fallen) {
    var hero = u.side === "hero";
    c.save(); c.translate(cx, cy); c.scale(s, s);
    if (fallen) c.rotate(Math.PI / 2.2);
    c.fillStyle = "rgba(120,90,40,0.18)";
    c.beginPath(); c.ellipse(0, 30, 26, 8, 0, 0, 7); c.fill();
    // body
    rr(c, -22, -6, 44, 38, 14); c.fillStyle = BODY[u.cls]; c.fill();
    c.lineWidth = 3.5; c.strokeStyle = hero ? "#b97e10" : "#6d3fc0"; c.stroke();
    rr(c, -22, 18, 44, 9, 4); c.fillStyle = hero ? "#fff3c4" : "#e9ddff"; c.fill();
    // head
    c.beginPath(); c.arc(0, -20, 17, 0, 7);
    c.fillStyle = hero ? "#ffe0b8" : "#d9c2ff"; c.fill();
    c.lineWidth = 3; c.strokeStyle = hero ? "#b97e10" : "#6d3fc0"; c.stroke();
    if (!hero) { // goblin ears
      c.fillStyle = "#c9a7ff";
      c.beginPath(); c.moveTo(-15, -26); c.lineTo(-30, -34); c.lineTo(-14, -14); c.fill();
      c.beginPath(); c.moveTo(15, -26); c.lineTo(30, -34); c.lineTo(14, -14); c.fill();
    }
    // eyes
    c.fillStyle = INK;
    if (fallen) { text(c, "× ×", 0, -20, 15, INK); }
    else {
      c.beginPath(); c.arc(-6, -21, 2.6, 0, 7); c.fill();
      c.beginPath(); c.arc(6, -21, 2.6, 0, 7); c.fill();
      c.beginPath(); c.arc(0, -13, 5, 0.15 * Math.PI, 0.85 * Math.PI);
      c.lineWidth = 2.4; c.strokeStyle = INK; c.stroke();
    }
    drawGear(c, u);
    c.restore();
  }
  function drawGear(c, u) {
    c.lineCap = "round";
    if (u.cls === "knight" || u.cls === "king") {
      c.strokeStyle = "#9fb6c9"; c.lineWidth = 6;
      c.beginPath(); c.moveTo(24, 16); c.lineTo(40, -22); c.stroke();
      c.strokeStyle = "#b97e10"; c.lineWidth = 5;
      c.beginPath(); c.moveTo(18, 6); c.lineTo(32, 12); c.stroke();
      rr(c, -40, -4, 20, 30, 7); c.fillStyle = u.cls === "king" ? "#ffd84d" : "#7fd4ff"; c.fill();
      c.lineWidth = 3; c.strokeStyle = "#5b3a1e"; c.stroke();
      star(c, -30, 10, 7, "#ffffff");
    }
    if (u.cls === "archer") {
      c.strokeStyle = "#b97e10"; c.lineWidth = 5;
      c.beginPath(); c.arc(28, -2, 24, -1.2, 1.2); c.stroke();
      c.strokeStyle = "#ffffff"; c.lineWidth = 2;
      c.beginPath(); c.moveTo(36, -24); c.lineTo(36, 20); c.stroke();
      c.strokeStyle = "#8a5a2b"; c.lineWidth = 4;
      c.beginPath(); c.moveTo(6, -2); c.lineTo(44, -2); c.stroke();
      c.fillStyle = "#ff7d9c"; c.beginPath();
      c.moveTo(44, -2); c.lineTo(34, -8); c.lineTo(34, 4); c.fill();
    }
    if (u.cls === "mage" || u.cls === "shaman") {
      c.strokeStyle = "#8a5a2b"; c.lineWidth = 5;
      c.beginPath(); c.moveTo(28, 26); c.lineTo(34, -34); c.stroke();
      star(c, 35, -40, 13, u.cls === "mage" ? "#ffd84d" : "#ff9de2");
    }
    if (u.cls === "healer") {
      c.strokeStyle = "#8a5a2b"; c.lineWidth = 5;
      c.beginPath(); c.moveTo(28, 26); c.lineTo(32, -30); c.stroke();
      c.fillStyle = "#ff5d73";
      rr(c, 26, -46, 12, 30, 3); c.fill(); rr(c, 17, -37, 30, 12, 3); c.fill();
    }
    if (u.cls === "goblin") {
      c.strokeStyle = "#9fb6c9"; c.lineWidth = 5;
      c.beginPath(); c.moveTo(24, 14); c.lineTo(40, -8); c.stroke();
    }
    if (u.cls === "brute") {
      c.strokeStyle = "#8a5a2b"; c.lineWidth = 9;
      c.beginPath(); c.moveTo(24, 18); c.lineTo(42, -24); c.stroke();
      c.beginPath(); c.arc(43, -27, 10, 0, 7); c.fillStyle = "#c98d54"; c.fill();
    }
    if (u.cls === "king") { // crown
      c.fillStyle = "#ffd84d"; c.strokeStyle = "#b97e10"; c.lineWidth = 2.5;
      c.beginPath();
      c.moveTo(-17, -32); c.lineTo(-17, -48); c.lineTo(-8, -38); c.lineTo(0, -52);
      c.lineTo(8, -38); c.lineTo(17, -48); c.lineTo(17, -32); c.closePath();
      c.fill(); c.stroke();
    }
    if (u.cls === "knight") { // plume
      c.strokeStyle = "#ff5d73"; c.lineWidth = 7;
      c.beginPath(); c.moveTo(0, -36); c.quadraticCurveTo(14, -48, 24, -40); c.stroke();
    }
    if (u.cls === "mage") { // pointed hat
      c.fillStyle = "#7fd4ff"; c.strokeStyle = "#2b7fb8"; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(-19, -30); c.lineTo(4, -58); c.lineTo(19, -30); c.closePath();
      c.fill(); c.stroke();
    }
  }
  function hpBar(c, u, cx, topY, w) {
    var frac = Math.max(0, u.hp / u.maxHp);
    rr(c, cx - w / 2, topY, w, 13, 6); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 2; c.strokeStyle = INK; c.stroke();
    if (frac > 0) {
      rr(c, cx - w / 2 + 2, topY + 2, (w - 4) * frac, 9, 4);
      c.fillStyle = frac > 0.45 ? "#39c95c" : (frac > 0.22 ? "#ffb020" : "#ff5d73");
      c.fill();
    }
    text(c, String(u.hp), cx, topY - 11, 19, INK);
  }
  function tileCenter(x, y) { return { x: BX + x * T + T / 2, y: BY + y * T + T / 2 }; }

  function drawTerrain(c, g) {
    for (var y = 0; y < 6; y++) for (var x = 0; x < 8; x++) {
      var px = BX + x * T, py = BY + y * T, t = g.terrain[y][x];
      var base = (x + y) % 2 ? "#d8f2ae" : "#eef9c8";
      if (t === "r") base = "#aee3ff";
      if (t === "b") base = "#f2d49b";
      if (t === "k") base = "#e8e2f5";
      if (t === "s") base = "#ffe9b8";
      c.fillStyle = base; c.fillRect(px, py, T, T);
      c.strokeStyle = "rgba(255,255,255,0.85)"; c.lineWidth = 2;
      c.strokeRect(px + 1, py + 1, T - 2, T - 2);
      if (t === "f") {
        c.fillStyle = "#8a5a2b"; c.fillRect(px + 34, py + 46, 8, 16);
        c.beginPath(); c.arc(px + 38, py + 34, 20, 0, 7); c.fillStyle = "#7ed491"; c.fill();
        c.beginPath(); c.arc(px + 24, py + 44, 13, 0, 7); c.fillStyle = "#a5e8ae"; c.fill();
        c.beginPath(); c.arc(px + 52, py + 44, 13, 0, 7); c.fill();
      }
      if (t === "r") {
        c.strokeStyle = "#ffffff"; c.lineWidth = 4; c.lineCap = "round";
        c.beginPath(); c.moveTo(px + 12, py + 26); c.quadraticCurveTo(px + 26, py + 16, px + 40, py + 26);
        c.quadraticCurveTo(px + 52, py + 34, px + 64, py + 26); c.stroke();
        c.beginPath(); c.moveTo(px + 12, py + 52); c.quadraticCurveTo(px + 26, py + 42, px + 40, py + 52);
        c.quadraticCurveTo(px + 52, py + 60, px + 64, py + 52); c.stroke();
      }
      if (t === "b") {
        c.fillStyle = "#c98d54";
        for (var i = 0; i < 4; i++) c.fillRect(px + 6, py + 8 + i * 17, T - 12, 10);
      }
      if (t === "k") {
        c.strokeStyle = "#c9bce8"; c.lineWidth = 3;
        c.strokeRect(px + 10, py + 10, T - 20, T - 20);
      }
    }
    rr(c, BX - 4, BY - 4, 8 * T + 8, 6 * T + 8, 14);
    c.lineWidth = 5; c.strokeStyle = "#e8b64c"; c.stroke();
  }
  function drawRanges(c, g, logic) {
    var sel = g.selected;
    if (!sel || sel.hp <= 0) return;
    logic.attackTiles(g, sel).forEach(function (t) {
      c.fillStyle = "rgba(255,125,156,0.45)";
      c.fillRect(BX + t.x * T + 3, BY + t.y * T + 3, T - 6, T - 6);
      c.strokeStyle = "#ff5d73"; c.lineWidth = 3;
      c.strokeRect(BX + t.x * T + 4, BY + t.y * T + 4, T - 8, T - 8);
    });
    logic.moveRange(g, sel).forEach(function (t) {
      c.fillStyle = "rgba(84,178,255,0.55)";
      c.fillRect(BX + t.x * T + 3, BY + t.y * T + 3, T - 6, T - 6);
      c.strokeStyle = "#2b7fb8"; c.lineWidth = 3;
      c.strokeRect(BX + t.x * T + 4, BY + t.y * T + 4, T - 8, T - 8);
    });
    var ctr = tileCenter(sel.x, sel.y);
    c.beginPath(); c.arc(ctr.x, ctr.y + 4, 36, 0, 7);
    c.lineWidth = 5; c.strokeStyle = "#ff9f1a"; c.stroke();
  }

  function drawPlay(c, g, logic, data) {
    c.fillStyle = CREAM; c.fillRect(0, 0, 1024, 640);
    var m = data.MISSIONS[g.mission];
    var heroes = logic.alive(g, "hero").length, foes = logic.alive(g, "foe").length;
    // top HUD
    rr(c, 16, 12, 992, 122, 18); c.fillStyle = PANEL; c.fill();
    c.lineWidth = 3; c.strokeStyle = "#f0cf8a"; c.stroke();
    text(c, m.name, 36, 44, 26, INK, "left");
    text(c, m.goal, 36, 88, 23, "#8a5a2b", "left", 700);
    var banner = g.phase === "player" ? "YOUR TURN" : "ENEMY TURN";
    rr(c, 392, 26, 240, 58, 29);
    c.fillStyle = g.phase === "player" ? "#39c95c" : "#a678ff"; c.fill();
    text(c, banner, 512, 56, 30, "#ffffff");
    text(c, "TURN " + g.turn, 512, 108, 24, INK);
    chip(c, 664, 28, 158, "HEROES " + heroes, "#f5a623");
    chip(c, 836, 28, 156, "GOBLINS " + foes, "#a678ff");
    text(c, "★ GOLD vs VIOLET ★", 828, 108, 22, "#8a5a2b");
    drawTerrain(c, g);
    drawRanges(c, g, logic);
    // cursor
    c.strokeStyle = "#ffffff"; c.lineWidth = 4;
    c.strokeRect(BX + g.cursor.x * T + 6, BY + g.cursor.y * T + 6, T - 12, T - 12);
    // attack effect arrow + burst
    if (g.fx) {
      var a = tileCenter(g.fx.from.x, g.fx.from.y), b = tileCenter(g.fx.to.x, g.fx.to.y);
      c.strokeStyle = "#ff5d73"; c.lineWidth = 7; c.lineCap = "round";
      c.beginPath(); c.moveTo(a.x, a.y - 14);
      c.quadraticCurveTo((a.x + b.x) / 2, Math.min(a.y, b.y) - 70, b.x, b.y - 14); c.stroke();
      star(c, b.x, b.y - 18, 30, "#ffd84d");
      star(c, b.x, b.y - 18, 17, "#ff9f1a");
    }
    var sorted = g.units.filter(function (u) { return u.hp > 0; })
                        .sort(function (p, q) { return p.y - q.y; });
    sorted.forEach(function (u) {
      var ctr = tileCenter(u.x, u.y);
      var s = u.boss ? 1.25 : 0.92;
      if (u.acted && u.side === "hero") c.globalAlpha = 0.55;
      drawUnit(c, u, ctr.x, ctr.y + 6, s, false);
      c.globalAlpha = 1;
      hpBar(c, u, ctr.x, ctr.y - 58, 58);
    });
    g.floaters.forEach(function (f) {
      var ctr = tileCenter(f.x, f.y);
      text(c, f.text, ctr.x + 30, ctr.y - 90, 38, f.kind === "heal" ? "#1d9e4b" : "#e63950");
    });
    drawSidePanel(c, g, data);
    text(c, "Click a hero · blue = move · pink = attack · E = end turn",
         BX + 304, 624, 19, "#8a5a2b");
  }
  function drawSidePanel(c, g, data) {
    var x = 652, w = 356;
    rr(c, x, BY, w, 456, 18); c.fillStyle = PANEL; c.fill();
    c.lineWidth = 3; c.strokeStyle = "#f0cf8a"; c.stroke();
    var sel = g.selected;
    if (sel) {
      var cls = data.CLASSES[sel.cls];
      drawUnit(c, sel, x + 64, BY + 78, 1.15, false);
      text(c, cls.name.toUpperCase(), x + 128, BY + 46, 32, INK, "left");
      text(c, "HP " + sel.hp + "/" + sel.maxHp, x + 128, BY + 86, 26, "#1d9e4b", "left");
      text(c, "MOVE " + sel.move + "   RANGE " + sel.range, x + 30, BY + 146, 25, INK, "left");
      text(c, sel.heal ? "HEAL +" + sel.heal : "DAMAGE " + sel.dmg,
           x + 30, BY + 184, 25, "#e63950", "left");
    } else {
      text(c, "COMMANDER", x + w / 2, BY + 44, 32, INK);
      text(c, "Pick a golden hero!", x + w / 2, BY + 92, 25, "#8a5a2b");
      drawUnit(c, { cls: "knight", side: "hero" }, x + 90, BY + 160, 1.0, false);
      drawUnit(c, { cls: "archer", side: "hero" }, x + 178, BY + 160, 1.0, false);
      drawUnit(c, { cls: "mage", side: "hero" }, x + 266, BY + 160, 1.0, false);
    }
    // legend
    rr(c, x + 28, BY + 224, 34, 34, 8); c.fillStyle = "rgba(84,178,255,0.65)"; c.fill();
    text(c, "= MOVE", x + 74, BY + 242, 24, INK, "left");
    rr(c, x + 196, BY + 224, 34, 34, 8); c.fillStyle = "rgba(255,125,156,0.65)"; c.fill();
    text(c, "= ATTACK", x + 242, BY + 242, 24, INK, "left");
    rr(c, x + 24, BY + 274, w - 48, 62, 14); c.fillStyle = "#fff3c4"; c.fill();
    text(c, g.log, x + w / 2, BY + 305, 21, INK);
    // END TURN button (rect shared with input handling)
    var btn = { x: x + 28, y: BY + 356, w: w - 56, h: 76 };
    root.GG_END_RECT = btn;
    rr(c, btn.x, btn.y, btn.w, btn.h, 20);
    c.fillStyle = g.phase === "player" ? "#39c95c" : "#cfc4ae"; c.fill();
    c.lineWidth = 4; c.strokeStyle = "#ffffff"; c.stroke();
    text(c, "END TURN ▶", btn.x + btn.w / 2, btn.y + 40, 36, "#ffffff");
  }
  function sky(c) {
    var grad = c.createLinearGradient(0, 0, 0, 640);
    grad.addColorStop(0, "#dff3ff"); grad.addColorStop(0.55, "#fff8dc");
    grad.addColorStop(1, "#eaffd8");
    c.fillStyle = grad; c.fillRect(0, 0, 1024, 640);
    c.beginPath(); c.arc(918, 92, 52, 0, 7); c.fillStyle = "#ffe066"; c.fill();
    c.beginPath(); c.arc(918, 92, 68, 0, 7);
    c.strokeStyle = "rgba(255,200,60,0.5)"; c.lineWidth = 10; c.stroke();
    c.fillStyle = "#ffffff";
    [[150, 70], [420, 52], [660, 84]].forEach(function (p) {
      c.beginPath(); c.ellipse(p[0], p[1], 62, 24, 0, 0, 7); c.fill();
      c.beginPath(); c.ellipse(p[0] + 40, p[1] + 8, 44, 19, 0, 0, 7); c.fill();
    });
    c.fillStyle = "#cdeeb0";
    c.beginPath(); c.ellipse(180, 680, 520, 190, 0, Math.PI, 7); c.fill();
    c.fillStyle = "#b8e69a";
    c.beginPath(); c.ellipse(860, 700, 520, 210, 0, Math.PI, 7); c.fill();
  }

  function drawCover(c) {
    sky(c);
    text(c, "GILDED", 56, 118, 104, "#e8930c", "left");
    text(c, "GRID", 56, 222, 104, "#2b7fb8", "left");
    text(c, "TACTICS", 56, 326, 104, "#1d9e4b", "left");
    text(c, "Golden heroes vs goblins!", 60, 398, 30, INK, "left");
    // hero squad vs boss, giant and readable
    drawUnit(c, { cls: "knight", side: "hero" }, 612, 300, 2.5, false);
    drawUnit(c, { cls: "archer", side: "hero" }, 548, 438, 1.7, false);
    drawUnit(c, { cls: "mage", side: "hero" }, 740, 448, 1.7, false);
    drawUnit(c, { cls: "healer", side: "hero" }, 644, 490, 1.5, false);
    drawUnit(c, { cls: "king", side: "foe" }, 892, 330, 2.3, false);
    text(c, "VS", 772, 300, 54, "#e63950");
    star(c, 540, 168, 26, "#ffd84d"); star(c, 836, 150, 20, "#ff9de2");
    star(c, 470, 250, 17, "#7fd4ff");
    chip(c, 56, 452, 168, "▶ MOVE", "#2b9df4");
    chip(c, 240, 452, 196, "⚔ ATTACK", "#ff5d73");
    chip(c, 56, 516, 168, "+ HEAL", "#39c95c");
    chip(c, 240, 516, 196, "★ BOSS", "#a678ff");
    rr(c, 560, 552, 408, 62, 31); c.fillStyle = "#f5a623"; c.fill();
    c.lineWidth = 4; c.strokeStyle = "#ffffff"; c.stroke();
    text(c, "3 MISSIONS · CLICK TO PLAY", 764, 584, 27, "#ffffff");
  }
  function statCards(c, g) {
    var cards = [
      ["TURNS", g.turn, "#2b9df4"], ["DAMAGE", g.stats.dealt, "#ff5d73"],
      ["HEALED", g.stats.healed, "#39c95c"], ["GOBLINS DOWN", g.stats.slain, "#a678ff"]
    ];
    cards.forEach(function (card, i) {
      var x = 92 + i * 218;
      rr(c, x, 470, 196, 116, 18); c.fillStyle = PANEL; c.fill();
      c.lineWidth = 3; c.strokeStyle = "#f0cf8a"; c.stroke();
      text(c, String(card[1]), x + 98, 516, 52, card[2]);
      text(c, card[0], x + 98, 562, 20, INK);
    });
  }

  function drawVictory(c, g, data) {
    sky(c);
    for (var i = 0; i < 14; i++)
      star(c, 60 + (i * 71) % 920, 60 + (i * 53) % 200, 13 + (i % 3) * 5,
           ["#ffd84d", "#ff9de2", "#7fd4ff"][i % 3]);
    text(c, "VICTORY!", 512, 128, 118, "#1d9e4b");
    text(c, data.MISSIONS[g.mission].name + " CLEARED!", 512, 208, 34, INK);
    drawUnit(c, { cls: "king", side: "foe" }, 800, 372, 2.0, true);
    text(c, "THE GOBLIN KING FALLS!", 800, 448, 26, "#6d3fc0");
    var heroes = ["knight", "archer", "mage", "healer"];
    heroes.forEach(function (cls, i) {
      drawUnit(c, { cls: cls, side: "hero" }, 150 + i * 128, 352, 1.55, false);
    });
    text(c, g.mission < 2 ? "Next mission awaits — click!" : "The realm is safe. You win!",
         330, 448, 27, "#8a5a2b");
    statCards(c, g);
  }

  function drawDefeat(c, g, data) {
    sky(c);
    text(c, "DEFEAT", 512, 128, 118, "#e63950");
    text(c, "Every hero has fallen in " + data.MISSIONS[g.mission].name.split("· ")[1] + "…",
         512, 208, 32, INK);
    drawUnit(c, { cls: "king", side: "foe" }, 512, 336, 2.2, false);
    text(c, "THE GOBLIN KING PREVAILS — CLICK TO RETRY!", 512, 448, 28, "#6d3fc0");
    var heroes = ["knight", "archer", "mage", "healer"];
    heroes.forEach(function (cls, i) {
      drawUnit(c, { cls: cls, side: "hero" }, 130 + i * 96, 372, 1.15, true);
      drawUnit(c, { cls: cls, side: "hero" }, 700 + i * 96, 372, 1.15, true);
    });
    statCards(c, g);
  }

  function draw(c, g, logic, data) {
    if (g.screen === "cover") drawCover(c);
    else if (g.screen === "victory") drawVictory(c, g, data);
    else if (g.screen === "defeat") drawDefeat(c, g, data);
    else drawPlay(c, g, logic, data);
  }
  root.GG_RENDER = { draw: draw, BX: BX, BY: BY, T: T };
})(typeof window !== "undefined" ? window : globalThis);

// GILDED GRID TACTICS — canvas rendering, v2 step-change composition.
// Golden-cream dawn palette: near-white sky, pale meadow board, white
// panels with gold trim. Contrast lives in saturated outlines, gems and
// small accents (never dark overlays), so every cell reads bright yet
// crisp even shrunk to a small contact-sheet cell.
(function (root) {
  "use strict";
  var BX = 24, BY = 148, T = 76;
  var INK = "#7a4a21", CREAM = "#fffdf0", PANEL = "#ffffff";
  var GOLD_LINE = "#f2cf8f", HERO_LINE = "#c98a12", FOE_LINE = "#7c4dff";
  var BODY = { knight: "#ffe680", archer: "#ffcf87", mage: "#aee6ff", healer: "#c2f2c9",
               goblin: "#e6d4ff", brute: "#dbc6ff", shaman: "#f2d8ff", king: "#d3baff" };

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
    c.fillStyle = "rgba(160,120,60,0.14)";
    c.beginPath(); c.ellipse(0, 30, 26, 8, 0, 0, 7); c.fill();
    // body: pale fill, saturated outline, one small jewel accent
    rr(c, -22, -6, 44, 38, 14); c.fillStyle = BODY[u.cls]; c.fill();
    c.lineWidth = 3.5; c.strokeStyle = hero ? HERO_LINE : FOE_LINE; c.stroke();
    rr(c, -22, 18, 44, 9, 4); c.fillStyle = "#ffffff"; c.fill();
    c.beginPath(); c.arc(0, 6, 6, 0, 7);
    c.fillStyle = hero ? "#ff9f1a" : "#e040fb"; c.fill();
    c.lineWidth = 2; c.strokeStyle = "#ffffff"; c.stroke();
    // head
    c.beginPath(); c.arc(0, -20, 17, 0, 7);
    c.fillStyle = hero ? "#ffedd0" : "#efe4ff"; c.fill();
    c.lineWidth = 3; c.strokeStyle = hero ? HERO_LINE : FOE_LINE; c.stroke();
    if (!hero) { // goblin ears, pale with violet tips
      c.fillStyle = "#e6d4ff";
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
      c.strokeStyle = "#c3d9e8"; c.lineWidth = 6;
      c.beginPath(); c.moveTo(24, 16); c.lineTo(40, -22); c.stroke();
      c.strokeStyle = "#e8a81c"; c.lineWidth = 5;
      c.beginPath(); c.moveTo(18, 6); c.lineTo(32, 12); c.stroke();
      rr(c, -40, -4, 20, 30, 7); c.fillStyle = u.cls === "king" ? "#ffe680" : "#aee6ff"; c.fill();
      c.lineWidth = 3; c.strokeStyle = u.cls === "king" ? FOE_LINE : HERO_LINE; c.stroke();
      star(c, -30, 10, 7, u.cls === "king" ? "#e040fb" : "#ff9f1a");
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
      c.strokeStyle = "#c3d9e8"; c.lineWidth = 5;
      c.beginPath(); c.moveTo(24, 14); c.lineTo(40, -8); c.stroke();
    }
    if (u.cls === "brute") {
      c.strokeStyle = "#c98d54"; c.lineWidth = 9;
      c.beginPath(); c.moveTo(24, 18); c.lineTo(42, -24); c.stroke();
      c.beginPath(); c.arc(43, -27, 10, 0, 7); c.fillStyle = "#e8b877"; c.fill();
    }
    if (u.cls === "king") { // crown
      c.fillStyle = "#ffe680"; c.strokeStyle = "#e8a81c"; c.lineWidth = 2.5;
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
      var base = (x + y) % 2 ? "#e9f7c4" : "#f7fcd9";
      if (t === "r") base = "#cdefff";
      if (t === "b") base = "#ffe9bb";
      if (t === "k") base = "#f4efff";
      if (t === "s") base = "#fff2c9";
      c.fillStyle = base; c.fillRect(px, py, T, T);
      c.strokeStyle = "rgba(255,255,255,0.95)"; c.lineWidth = 2;
      c.strokeRect(px + 1, py + 1, T - 2, T - 2);
      if (t === ".") { // living meadow: deterministic flowers + sparkles
        var seed = (x * 31 + y * 17) % 5;
        var cols = ["#ffb7d5", "#ffe066", "#ffffff", "#ffc4a3", "#d3baff"];
        for (var fi = 0; fi < 3; fi++) {
          var fx = px + 14 + ((seed * 19 + fi * 23) % 48);
          var fy = py + 16 + ((seed * 13 + fi * 27) % 44);
          c.beginPath(); c.arc(fx, fy, 3.4, 0, 7);
          c.fillStyle = cols[(seed + fi) % 5]; c.fill();
          c.beginPath(); c.arc(fx, fy, 1.4, 0, 7);
          c.fillStyle = "#ffdf6b"; c.fill();
        }
        if (seed === 2) star(c, px + 60, py + 14, 5, "#fff3b0");
      }
      if (t === "f") {
        c.fillStyle = "#c98d54"; c.fillRect(px + 34, py + 46, 8, 16);
        c.beginPath(); c.arc(px + 38, py + 34, 20, 0, 7); c.fillStyle = "#a8e6a1"; c.fill();
        c.beginPath(); c.arc(px + 24, py + 44, 13, 0, 7); c.fillStyle = "#c4f0b8"; c.fill();
        c.beginPath(); c.arc(px + 52, py + 44, 13, 0, 7); c.fill();
        c.beginPath(); c.arc(px + 30, py + 28, 3, 0, 7); c.fillStyle = "#ffb7d5"; c.fill();
        c.beginPath(); c.arc(px + 46, py + 38, 3, 0, 7); c.fillStyle = "#ffe066"; c.fill();
      }
      if (t === "r") {
        c.strokeStyle = "#ffffff"; c.lineWidth = 4; c.lineCap = "round";
        c.beginPath(); c.moveTo(px + 12, py + 26); c.quadraticCurveTo(px + 26, py + 16, px + 40, py + 26);
        c.quadraticCurveTo(px + 52, py + 34, px + 64, py + 26); c.stroke();
        c.beginPath(); c.moveTo(px + 12, py + 52); c.quadraticCurveTo(px + 26, py + 42, px + 40, py + 52);
        c.quadraticCurveTo(px + 52, py + 60, px + 64, py + 52); c.stroke();
      }
      if (t === "b") {
        c.fillStyle = "#eec27f";
        for (var i = 0; i < 4; i++) c.fillRect(px + 6, py + 8 + i * 17, T - 12, 10);
        // pennant flags on the bridge posts
        c.fillStyle = "#ff8fa3";
        c.beginPath(); c.moveTo(px + 8, py + 2); c.lineTo(px + 24, py + 7);
        c.lineTo(px + 8, py + 12); c.fill();
        c.fillStyle = "#57bfff";
        c.beginPath(); c.moveTo(px + T - 8, py + 2); c.lineTo(px + T - 24, py + 7);
        c.lineTo(px + T - 8, py + 12); c.fill();
      }
      if (t === "k") {
        c.strokeStyle = "#ddd0ff"; c.lineWidth = 3;
        c.strokeRect(px + 10, py + 10, T - 20, T - 20);
      }
    }
    rr(c, BX - 4, BY - 4, 8 * T + 8, 6 * T + 8, 14);
    c.lineWidth = 5; c.strokeStyle = "#f2cf8f"; c.stroke();
  }
  function drawRanges(c, g, logic) {
    var sel = g.selected;
    if (!sel || sel.hp <= 0) return;
    logic.attackTiles(g, sel).forEach(function (t) {
      c.fillStyle = "rgba(255,170,190,0.50)";
      c.fillRect(BX + t.x * T + 3, BY + t.y * T + 3, T - 6, T - 6);
      c.strokeStyle = "#ff5d73"; c.lineWidth = 3.5;
      c.strokeRect(BX + t.x * T + 4, BY + t.y * T + 4, T - 8, T - 8);
    });
    logic.moveRange(g, sel).forEach(function (t) {
      c.fillStyle = "rgba(125,215,255,0.50)";
      c.fillRect(BX + t.x * T + 3, BY + t.y * T + 3, T - 6, T - 6);
      c.strokeStyle = "#1e9be0"; c.lineWidth = 3.5;
      c.strokeRect(BX + t.x * T + 4, BY + t.y * T + 4, T - 8, T - 8);
      c.beginPath(); c.arc(BX + t.x * T + T / 2, BY + t.y * T + T / 2, 5, 0, 7);
      c.fillStyle = "#ffffff"; c.fill();
    });
    var ctr = tileCenter(sel.x, sel.y);
    c.beginPath(); c.arc(ctr.x, ctr.y + 4, 36, 0, 7);
    c.lineWidth = 5; c.strokeStyle = "#ff9f1a"; c.stroke();
  }

  function drawPlay(c, g, logic, data) {
    var bg = c.createLinearGradient(0, 0, 0, 640);
    bg.addColorStop(0, "#f4fbff"); bg.addColorStop(0.5, "#fffdf0");
    bg.addColorStop(1, "#f2ffe4");
    c.fillStyle = bg; c.fillRect(0, 0, 1024, 640);
    var m = data.MISSIONS[g.mission];
    var heroes = logic.alive(g, "hero").length, foes = logic.alive(g, "foe").length;
    // top HUD: white panel, gold trim, pennant bunting
    rr(c, 16, 12, 992, 122, 18); c.fillStyle = PANEL; c.fill();
    c.lineWidth = 3; c.strokeStyle = GOLD_LINE; c.stroke();
    var bunt = ["#ffb7d5", "#ffe066", "#aee6ff", "#c2f2c9", "#e6d4ff"];
    for (var bi = 0; bi < 24; bi++) {
      c.fillStyle = bunt[bi % 5];
      var bx0 = 30 + bi * 41;
      c.beginPath(); c.moveTo(bx0, 14); c.lineTo(bx0 + 20, 14);
      c.lineTo(bx0 + 10, 30); c.fill();
    }
    text(c, m.name, 36, 56, 27, INK, "left");
    text(c, m.goal, 36, 96, 21, "#a8742c", "left", 700);
    var banner = g.phase === "player" ? "YOUR TURN" : "ENEMY TURN";
    rr(c, 384, 34, 256, 60, 30);
    c.fillStyle = g.phase === "player" ? "#57d977" : "#c4a6ff"; c.fill();
    c.lineWidth = 3; c.strokeStyle = "#ffffff"; c.stroke();
    text(c, banner, 512, 65, 32, "#ffffff");
    text(c, "TURN " + g.turn, 512, 114, 24, INK);
    chip(c, 664, 36, 158, "HEROES " + heroes, "#ffb84d");
    chip(c, 836, 36, 156, "GOBLINS " + foes, "#c4a6ff");
    text(c, "★ GOLD vs VIOLET ★", 828, 114, 22, "#a8742c");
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
      var s = u.boss ? 1.38 : 1.04;
      if (u.acted && u.side === "hero") c.globalAlpha = 0.6;
      drawUnit(c, u, ctr.x, ctr.y + 8, s, false);
      c.globalAlpha = 1;
      hpBar(c, u, ctr.x, ctr.y - 60, 64);
    });
    g.floaters.forEach(function (f) {
      var ctr = tileCenter(f.x, f.y);
      text(c, f.text, ctr.x + 32, ctr.y - 92, 40, f.kind === "heal" ? "#1d9e4b" : "#e63950");
    });
    drawSidePanel(c, g, data);
    text(c, "Click a hero · blue = move · pink = attack · E = end turn",
         BX + 304, 624, 19, "#a8742c");
  }
  function drawSidePanel(c, g, data) {
    var x = 652, w = 356;
    rr(c, x, BY, w, 456, 18); c.fillStyle = PANEL; c.fill();
    c.lineWidth = 3; c.strokeStyle = GOLD_LINE; c.stroke();
    star(c, x + w - 34, BY + 34, 13, "#ffe066");
    star(c, x + 30, BY + 196, 9, "#ffb7d5");
    var sel = g.selected;
    if (sel) {
      var cls = data.CLASSES[sel.cls];
      c.beginPath(); c.arc(x + 70, BY + 82, 58, 0, 7);
      c.fillStyle = "#fff6d8"; c.fill();
      c.lineWidth = 3; c.strokeStyle = GOLD_LINE; c.stroke();
      drawUnit(c, sel, x + 66, BY + 88, 1.3, false);
      text(c, cls.name.toUpperCase(), x + 148, BY + 50, 34, INK, "left");
      text(c, "HP " + sel.hp + "/" + sel.maxHp, x + 148, BY + 92, 28, "#1d9e4b", "left");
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
    rr(c, x + 28, BY + 224, 34, 34, 8); c.fillStyle = "rgba(125,215,255,0.75)"; c.fill();
    c.lineWidth = 2.5; c.strokeStyle = "#1e9be0"; c.stroke();
    text(c, "= MOVE", x + 74, BY + 242, 24, INK, "left");
    rr(c, x + 196, BY + 224, 34, 34, 8); c.fillStyle = "rgba(255,170,190,0.8)"; c.fill();
    c.strokeStyle = "#ff5d73"; c.stroke();
    text(c, "= ATTACK", x + 242, BY + 242, 24, INK, "left");
    rr(c, x + 24, BY + 274, w - 48, 62, 14); c.fillStyle = "#fff8dc"; c.fill();
    c.lineWidth = 2; c.strokeStyle = GOLD_LINE; c.stroke();
    text(c, g.log, x + w / 2, BY + 305, 21, INK);
    // END TURN button (rect shared with input handling)
    var btn = { x: x + 28, y: BY + 356, w: w - 56, h: 76 };
    root.GG_END_RECT = btn;
    rr(c, btn.x, btn.y, btn.w, btn.h, 20);
    c.fillStyle = g.phase === "player" ? "#57d977" : "#e3dac6"; c.fill();
    c.lineWidth = 4; c.strokeStyle = "#ffffff"; c.stroke();
    text(c, "END TURN ▶", btn.x + btn.w / 2, btn.y + 40, 36, "#ffffff");
  }
  function sky(c, calm) {
    var grad = c.createLinearGradient(0, 0, 0, 640);
    grad.addColorStop(0, "#eefaff"); grad.addColorStop(0.5, "#fffdf0");
    grad.addColorStop(1, "#f4ffe6");
    c.fillStyle = grad; c.fillRect(0, 0, 1024, 640);
    // dawn sun with soft rays, top right
    c.save(); c.translate(918, 92);
    c.fillStyle = "rgba(255,236,160,0.55)";
    for (var ri = 0; ri < 8; ri++) {
      c.rotate(Math.PI / 4);
      c.beginPath(); c.moveTo(58, -13); c.lineTo(112, 0); c.lineTo(58, 13);
      c.closePath(); c.fill();
    }
    c.restore();
    c.beginPath(); c.arc(918, 92, 52, 0, 7); c.fillStyle = "#ffec9e"; c.fill();
    c.beginPath(); c.arc(918, 92, 66, 0, 7);
    c.strokeStyle = "rgba(255,214,90,0.45)"; c.lineWidth = 10; c.stroke();
    c.fillStyle = "#ffffff";
    [[150, 70], [420, 52], [660, 84]].forEach(function (p) {
      c.beginPath(); c.ellipse(p[0], p[1], 62, 24, 0, 0, 7); c.fill();
      c.beginPath(); c.ellipse(p[0] + 40, p[1] + 8, 44, 19, 0, 0, 7); c.fill();
    });
    // distant birds (skipped on end screens, where the title is centred)
    c.strokeStyle = "#a8c8dc"; c.lineWidth = 3; c.lineCap = "round";
    (calm ? [] : [[468, 116], [522, 78], [706, 58], [392, 152]]).forEach(function (p) {
      c.beginPath(); c.arc(p[0] - 9, p[1], 9, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
      c.beginPath(); c.arc(p[0] + 9, p[1], 9, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
    });
    c.fillStyle = "#e2f5c2";
    c.beginPath(); c.ellipse(180, 690, 540, 190, 0, Math.PI, 7); c.fill();
    c.fillStyle = "#d6f0b2";
    c.beginPath(); c.ellipse(860, 710, 540, 210, 0, Math.PI, 7); c.fill();
    // meadow flowers sprinkled on the hills
    var fcols = ["#ffb7d5", "#ffe066", "#ffffff", "#ffc4a3"];
    for (var fi = 0; fi < 26; fi++) {
      var fx = 30 + (fi * 173) % 960, fy = 548 + (fi * 37) % 76;
      c.beginPath(); c.arc(fx, fy, 3.6, 0, 7);
      c.fillStyle = fcols[fi % 4]; c.fill();
    }
  }

  function drawCover(c) {
    sky(c);
    // giant three-line title, bright saturated hues on near-white sky
    text(c, "GILDED", 52, 104, 100, "#ffa51f", "left");
    text(c, "GRID", 52, 204, 100, "#35a7e8", "left");
    text(c, "TACTICS", 52, 304, 100, "#2fbf71", "left");
    text(c, "Golden heroes vs goblins!", 56, 366, 30, INK, "left");
    // giant Knight vs giant Goblin King, squad at the Knight's side
    drawUnit(c, { cls: "knight", side: "hero" }, 606, 282, 2.7, false);
    drawUnit(c, { cls: "king", side: "foe" }, 884, 296, 2.55, false);
    c.beginPath(); c.arc(752, 252, 40, 0, 7); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 4; c.strokeStyle = "#ff8fa3"; c.stroke();
    text(c, "VS", 752, 254, 40, "#e63950");
    drawUnit(c, { cls: "archer", side: "hero" }, 496, 442, 1.6, false);
    drawUnit(c, { cls: "mage", side: "hero" }, 742, 446, 1.6, false);
    drawUnit(c, { cls: "healer", side: "hero" }, 618, 486, 1.35, false);
    star(c, 520, 150, 24, "#ffe066"); star(c, 826, 138, 18, "#ffb7d5");
    star(c, 458, 238, 15, "#aee6ff"); star(c, 966, 452, 16, "#ffe066");
    // big action chips, pale fills with white text kept bold
    chip(c, 52, 404, 176, "▶ MOVE", "#57bfff");
    chip(c, 244, 404, 204, "⚔ ATTACK", "#ff8fa3");
    chip(c, 52, 464, 176, "+ HEAL", "#5fd97e");
    chip(c, 244, 464, 204, "★ BOSS", "#c4a6ff");
    // mission-map strip: three nodes, route arrows, play call to action
    rr(c, 36, 544, 952, 80, 24); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 3.5; c.strokeStyle = GOLD_LINE; c.stroke();
    var stops = [["1", "SUNLIT", "MEADOW", "#5fd97e"],
                 ["2", "RIVER", "FORD", "#57bfff"],
                 ["3", "BOSS", "KEEP ★", "#c4a6ff"]];
    stops.forEach(function (s, i) {
      var nx = 84 + i * 234;
      c.beginPath(); c.arc(nx, 584, 27, 0, 7); c.fillStyle = s[3]; c.fill();
      c.lineWidth = 3; c.strokeStyle = "#ffffff"; c.stroke();
      text(c, s[0], nx, 586, 30, "#ffffff");
      text(c, s[1], nx + 40, 570, 21, INK, "left");
      text(c, s[2], nx + 40, 598, 21, INK, "left");
      if (i < 2) text(c, "➜", nx + 178, 584, 32, "#f0b429");
    });
    rr(c, 764, 558, 208, 52, 26); c.fillStyle = "#fff6d8"; c.fill();
    c.lineWidth = 3.5; c.strokeStyle = "#f0b429"; c.stroke();
    text(c, "CLICK TO PLAY ▶", 868, 585, 24, "#d97c06");
    text(c, "3 MISSIONS", 868, 532, 22, "#a8742c");
  }
  function statCards(c, g) {
    var cards = [
      ["TURNS", g.turn, "#35a7e8"], ["DAMAGE", g.stats.dealt, "#ff728c"],
      ["HEALED", g.stats.healed, "#2fbf71"], ["GOBLINS DOWN", g.stats.slain, "#b18cff"]
    ];
    cards.forEach(function (card, i) {
      var x = 92 + i * 218;
      rr(c, x, 470, 196, 116, 18); c.fillStyle = PANEL; c.fill();
      c.lineWidth = 3; c.strokeStyle = GOLD_LINE; c.stroke();
      text(c, String(card[1]), x + 98, 516, 52, card[2]);
      text(c, card[0], x + 98, 562, 20, INK);
    });
  }

  function drawVictory(c, g, data) {
    sky(c, true);
    // golden confetti rain over the dawn
    var conf = ["#ffe066", "#ffb7d5", "#aee6ff", "#c2f2c9", "#ffd9a3"];
    for (var i = 0; i < 46; i++) {
      var cx0 = 36 + (i * 97) % 950, cy0 = 30 + (i * 61) % 400;
      c.save(); c.translate(cx0, cy0); c.rotate(i * 0.7);
      c.fillStyle = conf[i % 5]; c.fillRect(-7, -3, 14, 6);
      c.restore();
    }
    for (var si = 0; si < 10; si++)
      star(c, 70 + (si * 103) % 900, 56 + (si * 47) % 170, 12 + (si % 3) * 5,
           ["#ffe066", "#ffb7d5", "#aee6ff"][si % 3]);
    text(c, "VICTORY!", 512, 122, 118, "#2fbf71");
    text(c, data.MISSIONS[g.mission].name + " CLEARED!", 512, 202, 34, INK);
    drawUnit(c, { cls: "king", side: "foe" }, 812, 366, 2.2, true);
    text(c, "THE GOBLIN KING FALLS!", 812, 446, 26, "#7c4dff");
    var heroes = ["knight", "archer", "mage", "healer"];
    heroes.forEach(function (cls, i) {
      drawUnit(c, { cls: cls, side: "hero" }, 138 + i * 140, 348, 1.8, false);
      star(c, 138 + i * 140, 248, 13, "#ffe066");
    });
    text(c, g.mission < 2 ? "Next mission awaits — click!" : "The realm is safe. You win!",
         348, 446, 27, "#a8742c");
    statCards(c, g);
  }

  function drawDefeat(c, g, data) {
    sky(c, true); // bright dawn even in defeat — never a dark overlay
    text(c, "DEFEAT", 512, 122, 118, "#ff6b81");
    text(c, "Every hero has fallen in " + data.MISSIONS[g.mission].name.split("· ")[1] + "…",
         512, 200, 32, INK);
    drawUnit(c, { cls: "king", side: "foe" }, 512, 348, 2.3, false);
    star(c, 392, 252, 15, "#e6d4ff"); star(c, 632, 252, 15, "#e6d4ff");
    var heroes = ["knight", "archer", "mage", "healer"];
    heroes.forEach(function (cls, i) {
      drawUnit(c, { cls: cls, side: "hero" }, 104 + i * 88, 372, 1.18, true);
      drawUnit(c, { cls: cls, side: "hero" }, 656 + i * 88, 372, 1.18, true);
    });
    rr(c, 182, 422, 660, 46, 23); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 3.5; c.strokeStyle = "#ff8fa3"; c.stroke();
    text(c, "THE GOBLIN KING PREVAILS — CLICK TO RETRY!", 512, 446, 24, "#d63347");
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

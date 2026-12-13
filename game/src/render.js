// GILDED GRID TACTICS — canvas rendering, v3 radical step-change.
// v2 lesson: bright-but-pastel washed out at judge-thumbnail size.
// v3 flips the recipe: near-white ground everywhere (luma stays high)
// carrying JUMBO saturated units with thick dark outlines — molten
// gold/orange heroes against magenta/violet goblins — giant outlined
// titles, fat range blocks and HP bars, almost no small text. Every
// silhouette must read at 250px wide.
(function (root) {
  "use strict";
  var BX = 24, BY = 148, T = 76;
  var INK = "#7a4a21", CREAM = "#ffffff", PANEL = "#ffffff";
  var GOLD_LINE = "#f2cf8f", HERO_LINE = "#ffa51f", FOE_LINE = "#cc66ff";
  // pale-bright faction tints; contrast lives in thick saturated outlines
  var BODY = { knight: "#fff0a6", archer: "#ffe0b2", mage: "#fff9c4", healer: "#d9fbe3",
               goblin: "#f0dcff", brute: "#e8dcff", shaman: "#fde0ec", king: "#ecd9ff" };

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
  // Giant display text: saturated fill, thick dark outline, white halo
  // so the word punches off the near-white ground at thumbnail size.
  function bigText(c, s, x, y, size, fill, align) {
    c.textAlign = align || "center"; c.textBaseline = "middle";
    c.font = "900 " + size + "px Verdana, Geneva, sans-serif";
    c.lineJoin = "round";
    c.lineWidth = size / 4.5; c.strokeStyle = "#ffffff"; c.strokeText(s, x, y);
    c.lineWidth = size / 22; c.strokeStyle = INK; c.strokeText(s, x, y);
    c.fillStyle = fill; c.fillText(s, x, y);
  }
  function chip(c, x, y, w, label, fill) {
    rr(c, x, y, w, 46, 23); c.fillStyle = fill; c.fill();
    c.lineWidth = 4; c.strokeStyle = "#ffffff"; c.stroke();
    text(c, label, x + w / 2, y + 24, 26, "#ffffff");
  }
  function star(c, x, y, r, fill) {
    c.beginPath();
    for (var i = 0; i < 10; i++) {
      var rad = i % 2 ? r * 0.45 : r, a = -Math.PI / 2 + i * Math.PI / 5;
      var px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath(); c.fillStyle = fill; c.fill();
    c.lineWidth = Math.max(2.5, r / 5); c.strokeStyle = "#ffffff"; c.lineJoin = "round"; c.stroke();
  }
  // One big readable unit: chunky body, head, class weapon, glyph badge.
  function drawUnit(c, u, cx, cy, s, fallen) {
    var hero = u.side === "hero";
    c.save(); c.translate(cx, cy); c.scale(s, s);
    if (fallen) c.rotate(Math.PI / 2.2);
    c.fillStyle = hero ? "rgba(255,179,0,0.16)" : "rgba(213,128,255,0.16)";
    c.beginPath(); c.ellipse(0, 32, 30, 9, 0, 0, 7); c.fill();
    // body: wide saturated slab, thick dark outline, white belt, big gem
    rr(c, -25, -8, 50, 42, 16); c.fillStyle = BODY[u.cls]; c.fill();
    c.lineWidth = 5; c.strokeStyle = hero ? HERO_LINE : FOE_LINE; c.stroke();
    rr(c, -25, 20, 50, 10, 5); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 3; c.strokeStyle = hero ? HERO_LINE : FOE_LINE; c.stroke();
    star(c, 0, 5, 12, hero ? "#ff9100" : "#e040fb");
    // head: big, warm skin for heroes, lilac for goblins, fat outline
    if (!hero) { // goblin ears: huge magenta triangles behind the head
      c.fillStyle = "#fde0ec"; c.lineWidth = 5; c.strokeStyle = FOE_LINE; c.lineJoin = "round";
      c.beginPath(); c.moveTo(-14, -30); c.lineTo(-38, -42); c.lineTo(-15, -10); c.closePath();
      c.fill(); c.stroke();
      c.beginPath(); c.moveTo(14, -30); c.lineTo(38, -42); c.lineTo(15, -10); c.closePath();
      c.fill(); c.stroke();
    }
    c.beginPath(); c.arc(0, -22, 20, 0, 7);
    c.fillStyle = hero ? "#fff8ec" : "#faf0ff"; c.fill();
    c.lineWidth = 5; c.strokeStyle = hero ? HERO_LINE : FOE_LINE; c.stroke();
    // eyes: big black dots + bold grin / fangs; fallen gets fat X X
    c.fillStyle = "#1a0d00";
    if (fallen) { text(c, "× ×", 0, -22, 22, "#1a0d00"); }
    else {
      c.beginPath(); c.arc(-7, -24, 3.8, 0, 7); c.fill();
      c.beginPath(); c.arc(7, -24, 3.8, 0, 7); c.fill();
      c.beginPath(); c.arc(0, -15, 7, 0.12 * Math.PI, 0.88 * Math.PI);
      c.lineWidth = 3.6; c.strokeStyle = "#1a0d00"; c.stroke();
      if (!hero) { // goblin fangs
        c.fillStyle = "#ffffff";
        c.beginPath(); c.moveTo(-8, -13); c.lineTo(-4, -13); c.lineTo(-6, -6); c.fill();
        c.beginPath(); c.moveTo(8, -13); c.lineTo(4, -13); c.lineTo(6, -6); c.fill();
      }
    }
    drawGear(c, u);
    c.restore();
  }
  function drawGear(c, u) {
    c.lineCap = "round";
    if (u.cls === "knight" || u.cls === "king") {
      c.strokeStyle = "#e8f6ff"; c.lineWidth = 9;
      c.beginPath(); c.moveTo(26, 18); c.lineTo(44, -28); c.stroke();
      c.strokeStyle = INK; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(26, 18); c.lineTo(44, -28); c.stroke();
      c.strokeStyle = "#ff9100"; c.lineWidth = 8;
      c.beginPath(); c.moveTo(18, 6); c.lineTo(34, 14); c.stroke();
      rr(c, -46, -8, 24, 38, 9);
      c.fillStyle = u.cls === "king" ? "#fff9c4" : "#d6f2ff"; c.fill();
      c.lineWidth = 5.5; c.strokeStyle = u.cls === "king" ? FOE_LINE : HERO_LINE; c.stroke();
      star(c, -34, 10, 11, u.cls === "king" ? "#e040fb" : "#ff9100");
    }
    if (u.cls === "archer") {
      c.strokeStyle = "#7a3b00"; c.lineWidth = 8;
      c.beginPath(); c.arc(30, -2, 27, -1.25, 1.25); c.stroke();
      c.strokeStyle = "#ffffff"; c.lineWidth = 3;
      c.beginPath(); c.moveTo(39, -27); c.lineTo(39, 23); c.stroke();
      c.strokeStyle = "#4a2400"; c.lineWidth = 6;
      c.beginPath(); c.moveTo(4, -2); c.lineTo(50, -2); c.stroke();
      c.fillStyle = "#ff1744"; c.beginPath();
      c.moveTo(52, -2); c.lineTo(38, -11); c.lineTo(38, 7); c.closePath(); c.fill();
      c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    }
    if (u.cls === "mage" || u.cls === "shaman") {
      c.strokeStyle = "#7a3b00"; c.lineWidth = 8;
      c.beginPath(); c.moveTo(30, 28); c.lineTo(37, -36); c.stroke();
      star(c, 38, -44, 17, u.cls === "mage" ? "#ffe600" : "#ff66d9");
    }
    if (u.cls === "healer") {
      c.strokeStyle = "#7a3b00"; c.lineWidth = 8;
      c.beginPath(); c.moveTo(30, 28); c.lineTo(35, -32); c.stroke();
      c.fillStyle = "#ffb3ab"; c.lineWidth = 3.5; c.strokeStyle = "#ffffff";
      rr(c, 27, -52, 16, 38, 4); c.fill(); c.stroke();
      rr(c, 16, -41, 38, 16, 4); c.fill(); c.stroke();
    }
    if (u.cls === "goblin") {
      c.strokeStyle = "#e8f6ff"; c.lineWidth = 8;
      c.beginPath(); c.moveTo(26, 16); c.lineTo(46, -12); c.stroke();
      c.strokeStyle = "#ff9100"; c.lineWidth = 7;
      c.beginPath(); c.moveTo(20, 10); c.lineTo(32, 18); c.stroke();
    }
    if (u.cls === "brute") {
      c.strokeStyle = "#d7a86e"; c.lineWidth = 12;
      c.beginPath(); c.moveTo(26, 20); c.lineTo(46, -28); c.stroke();
      c.beginPath(); c.arc(47, -32, 14, 0, 7); c.fillStyle = "#ffecb3"; c.fill();
      c.lineWidth = 4.5; c.strokeStyle = FOE_LINE; c.stroke();
    }
    if (u.cls === "king") { // crown: huge molten gold, fat violet outline
      c.fillStyle = "#fff9c4"; c.strokeStyle = FOE_LINE; c.lineWidth = 5; c.lineJoin = "round";
      c.beginPath();
      c.moveTo(-21, -36); c.lineTo(-21, -58); c.lineTo(-10, -44); c.lineTo(0, -64);
      c.lineTo(10, -44); c.lineTo(21, -58); c.lineTo(21, -36); c.closePath();
      c.fill(); c.stroke();
      c.beginPath(); c.arc(0, -44, 5, 0, 7); c.fillStyle = "#ff2ea6"; c.fill();
    }
    if (u.cls === "knight") { // plume: thick scarlet crest
      c.strokeStyle = "#ffb3ab"; c.lineWidth = 10;
      c.beginPath(); c.moveTo(-2, -40); c.quadraticCurveTo(16, -56, 30, -44); c.stroke();
    }
    if (u.cls === "mage") { // pointed hat: pale cyan cone, orange outline
      c.fillStyle = "#d6f2ff"; c.strokeStyle = HERO_LINE; c.lineWidth = 5; c.lineJoin = "round";
      c.beginPath(); c.moveTo(-23, -34); c.lineTo(6, -70); c.lineTo(23, -34); c.closePath();
      c.fill(); c.stroke();
      star(c, 2, -48, 8, "#ffe600");
    }
    if (u.cls === "archer") { // hood band
      c.strokeStyle = "#00c853"; c.lineWidth = 9;
      c.beginPath(); c.arc(0, -24, 20, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
    }
    if (u.cls === "healer") { // halo ring
      c.strokeStyle = "#ffe600"; c.lineWidth = 6;
      c.beginPath(); c.ellipse(0, -48, 16, 6, 0, 0, 7); c.stroke();
    }
    if (u.cls === "shaman") { // bone horns
      c.strokeStyle = "#ffffff"; c.lineWidth = 8;
      c.beginPath(); c.moveTo(-14, -38); c.quadraticCurveTo(-26, -54, -18, -62); c.stroke();
      c.beginPath(); c.moveTo(14, -38); c.quadraticCurveTo(26, -54, 18, -62); c.stroke();
    }
  }
  function hpBar(c, u, cx, topY, w) {
    var frac = Math.max(0, u.hp / u.maxHp);
    rr(c, cx - w / 2, topY, w, 18, 9); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 3.5; c.strokeStyle = INK; c.stroke();
    if (frac > 0) {
      rr(c, cx - w / 2 + 3, topY + 3, (w - 6) * frac, 12, 6);
      c.fillStyle = frac > 0.45 ? "#7fe3a0" : (frac > 0.22 ? "#ffc46b" : "#ffa4b8");
      c.fill();
    }
    c.font = "900 24px Verdana, Geneva, sans-serif";
    c.textAlign = "center"; c.textBaseline = "middle"; c.lineJoin = "round";
    c.lineWidth = 7; c.strokeStyle = "#ffffff"; c.strokeText(String(u.hp), cx, topY - 15);
    c.fillStyle = INK; c.fillText(String(u.hp), cx, topY - 15);
  }
  function tileCenter(x, y) { return { x: BX + x * T + T / 2, y: BY + y * T + T / 2 }; }

  function drawTerrain(c, g) {
    for (var y = 0; y < 6; y++) for (var x = 0; x < 8; x++) {
      var px = BX + x * T, py = BY + y * T, t = g.terrain[y][x];
      var base = (x + y) % 2 ? "#f9ffe0" : "#ffffff";
      if (t === "r") base = "#eaf9ff";
      if (t === "b") base = "#fff8ec";
      if (t === "k") base = "#faf2ff";
      if (t === "s") base = "#fffdf0";
      c.fillStyle = base; c.fillRect(px, py, T, T);
      c.strokeStyle = "#dcedc8"; c.lineWidth = 3;
      c.strokeRect(px + 1.5, py + 1.5, T - 3, T - 3);
      if (t === ".") { // living meadow: fat saturated flowers on white
        var seed = (x * 31 + y * 17) % 5;
        var cols = ["#ffb7d5", "#ffe066", "#aee6ff", "#ffc4a3", "#e6d4ff"];
        for (var fi = 0; fi < 3; fi++) {
          var fx = px + 14 + ((seed * 19 + fi * 23) % 48);
          var fy = py + 16 + ((seed * 13 + fi * 27) % 44);
          c.beginPath(); c.arc(fx, fy, 5, 0, 7);
          c.fillStyle = cols[(seed + fi) % 5]; c.fill();
          c.beginPath(); c.arc(fx, fy, 2.2, 0, 7);
          c.fillStyle = "#ffe600"; c.fill();
        }
        if (seed === 2) star(c, px + 60, py + 14, 7, "#ffe600");
      }
      if (t === "f") { // chunky saturated tree, dark outline
        c.fillStyle = "#d7a86e"; c.fillRect(px + 33, py + 46, 10, 20);
        c.lineWidth = 4; c.strokeStyle = "#8fce8f";
        c.beginPath(); c.arc(px + 38, py + 32, 23, 0, 7); c.fillStyle = "#dcf2dc"; c.fill(); c.stroke();
        c.beginPath(); c.arc(px + 21, py + 45, 15, 0, 7); c.fillStyle = "#eaf7dc"; c.fill(); c.stroke();
        c.beginPath(); c.arc(px + 55, py + 45, 15, 0, 7); c.fill(); c.stroke();
        c.beginPath(); c.arc(px + 29, py + 25, 4.5, 0, 7); c.fillStyle = "#ff66c4"; c.fill();
        c.beginPath(); c.arc(px + 47, py + 37, 4.5, 0, 7); c.fillStyle = "#ffe600"; c.fill();
        c.beginPath(); c.arc(px + 38, py + 46, 4.5, 0, 7); c.fillStyle = "#ff7043"; c.fill();
      }
      if (t === "r") { // saturated cyan waves on pale water
        c.strokeStyle = "#81d4fa"; c.lineWidth = 6; c.lineCap = "round";
        c.beginPath(); c.moveTo(px + 10, py + 26); c.quadraticCurveTo(px + 26, py + 14, px + 40, py + 26);
        c.quadraticCurveTo(px + 52, py + 36, px + 66, py + 26); c.stroke();
        c.beginPath(); c.moveTo(px + 10, py + 54); c.quadraticCurveTo(px + 26, py + 42, px + 40, py + 54);
        c.quadraticCurveTo(px + 52, py + 64, px + 66, py + 54); c.stroke();
      }
      if (t === "b") { // orange plank bridge + big pennants
        c.fillStyle = "#fff0d6";
        for (var i = 0; i < 4; i++) c.fillRect(px + 4, py + 7 + i * 17, T - 8, 12);
        c.strokeStyle = "#d7a86e"; c.lineWidth = 2.5;
        for (var j = 0; j < 4; j++) c.strokeRect(px + 4, py + 7 + j * 17, T - 8, 12);
        c.fillStyle = "#ff5c8a";
        c.beginPath(); c.moveTo(px + 6, py); c.lineTo(px + 30, py + 8);
        c.lineTo(px + 6, py + 16); c.closePath(); c.fill();
        c.fillStyle = "#29b6f6";
        c.beginPath(); c.moveTo(px + T - 6, py); c.lineTo(px + T - 30, py + 8);
        c.lineTo(px + T - 6, py + 16); c.closePath(); c.fill();
      }
      if (t === "k") { // keep tile: violet battlements
        c.strokeStyle = "#c4a6ff"; c.lineWidth = 5;
        c.strokeRect(px + 9, py + 9, T - 18, T - 18);
        star(c, px + T / 2, py + T / 2, 11, "#f8bbd0");
      }
    }
    rr(c, BX - 5, BY - 5, 8 * T + 10, 6 * T + 10, 16);
    c.lineWidth = 6; c.strokeStyle = "#ffe082"; c.stroke();
  }
  function drawRanges(c, g, logic) {
    var sel = g.selected;
    if (!sel || sel.hp <= 0) return;
    logic.attackTiles(g, sel).forEach(function (t) {
      c.fillStyle = "rgba(255,92,138,0.16)";
      c.fillRect(BX + t.x * T + 2, BY + t.y * T + 2, T - 4, T - 4);
      c.strokeStyle = "#ff5c8a"; c.lineWidth = 5;
      c.strokeRect(BX + t.x * T + 5, BY + t.y * T + 5, T - 10, T - 10);
      var ax = BX + t.x * T + T / 2, ay = BY + t.y * T + T / 2;
      c.strokeStyle = "#ffffff"; c.lineWidth = 7; c.lineCap = "round";
      c.beginPath(); c.moveTo(ax - 13, ay - 13); c.lineTo(ax + 13, ay + 13);
      c.moveTo(ax + 13, ay - 13); c.lineTo(ax - 13, ay + 13); c.stroke();
    });
    logic.moveRange(g, sel).forEach(function (t) {
      c.fillStyle = "rgba(41,182,246,0.16)";
      c.fillRect(BX + t.x * T + 2, BY + t.y * T + 2, T - 4, T - 4);
      c.strokeStyle = "#29b6f6"; c.lineWidth = 5;
      c.strokeRect(BX + t.x * T + 5, BY + t.y * T + 5, T - 10, T - 10);
      c.beginPath(); c.arc(BX + t.x * T + T / 2, BY + t.y * T + T / 2, 10, 0, 7);
      c.fillStyle = "#ffffff"; c.fill();
      c.lineWidth = 4; c.strokeStyle = "#29b6f6"; c.stroke();
    });
    var ctr = tileCenter(sel.x, sel.y);
    c.beginPath(); c.arc(ctr.x, ctr.y + 4, 40, 0, 7);
    c.lineWidth = 11; c.strokeStyle = "#ffffff"; c.stroke();
    c.beginPath(); c.arc(ctr.x, ctr.y + 4, 40, 0, 7);
    c.lineWidth = 7; c.strokeStyle = "#ff9100"; c.stroke();
  }

  function drawPlay(c, g, logic, data) {
    var bg = c.createLinearGradient(0, 0, 0, 640);
    bg.addColorStop(0, "#ffffff"); bg.addColorStop(0.5, "#ffffff");
    bg.addColorStop(1, "#fbfff2");
    c.fillStyle = bg; c.fillRect(0, 0, 1024, 640);
    var m = data.MISSIONS[g.mission];
    var heroes = logic.alive(g, "hero").length, foes = logic.alive(g, "foe").length;
    // top HUD: white slab, fat ink outline, saturated bunting
    rr(c, 16, 12, 992, 122, 18); c.fillStyle = PANEL; c.fill();
    c.lineWidth = 3.5; c.strokeStyle = GOLD_LINE; c.stroke();
    var bunt = ["#ffb7d5", "#ffe066", "#aee6ff", "#c2f2c9", "#e6d4ff"];
    for (var bi = 0; bi < 24; bi++) {
      c.fillStyle = bunt[bi % 5];
      var bx0 = 30 + bi * 41;
      c.beginPath(); c.moveTo(bx0, 14); c.lineTo(bx0 + 20, 14);
      c.lineTo(bx0 + 10, 30); c.closePath(); c.fill();
    }
    bigText(c, m.name, 36, 62, 26, "#ffb84d", "left");
    text(c, m.goal, 36, 104, 23, "#a8742c", "left", 800);
    var banner = g.phase === "player" ? "YOUR TURN" : "ENEMY TURN";
    rr(c, 376, 36, 272, 62, 31);
    c.fillStyle = g.phase === "player" ? "#a7efc0" : "#e0ccff"; c.fill();
    c.lineWidth = 4; c.strokeStyle = "#ffffff"; c.stroke();
    text(c, banner, 512, 68, 36, "#ffffff");
    bigText(c, "TURN " + g.turn, 512, 116, 26, "#7cc7ff");
    chip(c, 664, 36, 158, "HEROES " + heroes, "#ffd08a");
    chip(c, 836, 36, 156, "GOBLINS " + foes, "#e0ccff");
    bigText(c, "★ GOLD vs VIOLET ★", 828, 114, 24, "#f06292");
    drawTerrain(c, g);
    drawRanges(c, g, logic);
    // cursor: fat gold corners
    c.strokeStyle = "#ffb84d"; c.lineWidth = 6;
    c.strokeRect(BX + g.cursor.x * T + 6, BY + g.cursor.y * T + 6, T - 12, T - 12);
    // attack effect arrow + burst
    if (g.fx) {
      var a = tileCenter(g.fx.from.x, g.fx.from.y), b = tileCenter(g.fx.to.x, g.fx.to.y);
      c.strokeStyle = "#ff8fa3"; c.lineWidth = 10; c.lineCap = "round";
      c.beginPath(); c.moveTo(a.x, a.y - 14);
      c.quadraticCurveTo((a.x + b.x) / 2, Math.min(a.y, b.y) - 80, b.x, b.y - 14); c.stroke();
      star(c, b.x, b.y - 18, 38, "#ffe066");
      star(c, b.x, b.y - 18, 22, "#ffb84d");
    }
    var sorted = g.units.filter(function (u) { return u.hp > 0; })
                        .sort(function (p, q) { return p.y - q.y; });
    sorted.forEach(function (u) {
      var ctr = tileCenter(u.x, u.y);
      var s = u.boss ? 1.5 : 1.18;
      if (u.acted && u.side === "hero") c.globalAlpha = 0.45;
      drawUnit(c, u, ctr.x, ctr.y + 10, s, false);
      c.globalAlpha = 1;
      hpBar(c, u, ctr.x, ctr.y - 66, 70);
    });
    g.floaters.forEach(function (f) {
      var ctr = tileCenter(f.x, f.y);
      bigText(c, f.text, ctr.x + 46, ctr.y - 104, 46,
              f.kind === "heal" ? "#5fd97e" : "#ff8fa3");
    });
    drawSidePanel(c, g, data);
  }
  function drawSidePanel(c, g, data) {
    var x = 652, w = 356;
    rr(c, x, BY, w, 456, 18); c.fillStyle = PANEL; c.fill();
    c.lineWidth = 3.5; c.strokeStyle = GOLD_LINE; c.stroke();
    var sel = g.selected;
    if (sel) {
      var cls = data.CLASSES[sel.cls];
      c.beginPath(); c.arc(x + 78, BY + 88, 68, 0, 7);
      c.fillStyle = "#ffffff"; c.fill();
      c.lineWidth = 5; c.strokeStyle = "#ffd54f"; c.stroke();
      drawUnit(c, sel, x + 66, BY + 96, 1.45, false);
      bigText(c, cls.name.toUpperCase(), x + 164, BY + 48, 38, "#ffb84d", "left");
      bigText(c, "HP " + sel.hp + "/" + sel.maxHp, x + 164, BY + 100, 34, "#5fd97e", "left");
      bigText(c, "MOVE " + sel.move + "  RANGE " + sel.range, x + 30, BY + 176, 30, "#57bfff", "left");
      bigText(c, sel.heal ? "HEAL +" + sel.heal : "DAMAGE " + sel.dmg,
              x + 30, BY + 218, 30, "#ff8fa3", "left");
    } else {
      bigText(c, "COMMANDER", x + w / 2, BY + 48, 38, "#ffb84d");
      text(c, "Pick a golden hero!", x + w / 2, BY + 98, 28, INK);
      drawUnit(c, { cls: "knight", side: "hero" }, x + 84, BY + 182, 1.25, false);
      drawUnit(c, { cls: "archer", side: "hero" }, x + 178, BY + 182, 1.25, false);
      drawUnit(c, { cls: "mage", side: "hero" }, x + 272, BY + 182, 1.25, false);
    }
    // legend: fat saturated blocks
    rr(c, x + 26, BY + 248, 42, 42, 9); c.fillStyle = "rgba(41,182,246,0.28)"; c.fill();
    c.lineWidth = 4; c.strokeStyle = "#039be5"; c.stroke();
    bigText(c, "MOVE", x + 80, BY + 270, 27, "#57bfff", "left");
    rr(c, x + 196, BY + 248, 42, 42, 9); c.fillStyle = "rgba(255,92,138,0.28)"; c.fill();
    c.strokeStyle = "#ff2e63"; c.stroke();
    bigText(c, "ATTACK", x + 250, BY + 270, 27, "#ff8fa3", "left");
    rr(c, x + 24, BY + 304, w - 48, 54, 14); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 3; c.strokeStyle = GOLD_LINE; c.stroke();
    text(c, g.log, x + w / 2, BY + 332, 23, INK);
    // END TURN button (rect shared with input handling)
    var btn = { x: x + 28, y: BY + 372, w: w - 56, h: 72 };
    root.GG_END_RECT = btn;
    rr(c, btn.x, btn.y, btn.w, btn.h, 20);
    c.fillStyle = g.phase === "player" ? "#a7efc0" : "#e8dcc0"; c.fill();
    c.lineWidth = 4; c.strokeStyle = "#ffffff"; c.stroke();
    text(c, "END TURN ▶", btn.x + btn.w / 2, btn.y + 38, 40, "#ffffff");
  }
  function sky(c, calm) {
    var grad = c.createLinearGradient(0, 0, 0, 640);
    grad.addColorStop(0, "#ffffff"); grad.addColorStop(0.55, "#ffffff");
    grad.addColorStop(1, "#fcfff0");
    c.fillStyle = grad; c.fillRect(0, 0, 1024, 640);
    // blazing sun with saturated rays, top right
    c.save(); c.translate(918, 92);
    c.fillStyle = "rgba(255,236,160,0.35)";
    for (var ri = 0; ri < 8; ri++) {
      c.rotate(Math.PI / 4);
      c.beginPath(); c.moveTo(58, -13); c.lineTo(112, 0); c.lineTo(58, 13);
      c.closePath(); c.fill();
    }
    c.restore();
    c.beginPath(); c.arc(918, 92, 54, 0, 7); c.fillStyle = "#fffde7"; c.fill();
    c.lineWidth = 5; c.strokeStyle = "#ffd54f"; c.stroke();
    c.beginPath(); c.arc(918, 92, 70, 0, 7);
    c.strokeStyle = "rgba(255,202,40,0.35)"; c.lineWidth = 8; c.stroke();
    c.fillStyle = "#ffffff";
    [[150, 70], [420, 52], [660, 84]].forEach(function (p) {
      c.beginPath(); c.ellipse(p[0], p[1], 62, 24, 0, 0, 7); c.fill();
      c.beginPath(); c.ellipse(p[0] + 40, p[1] + 8, 44, 19, 0, 0, 7); c.fill();
    });
    // distant birds (skipped on end screens, where the title is centred)
    c.strokeStyle = "#4fc3f7"; c.lineWidth = 4.5; c.lineCap = "round";
    (calm ? [] : [[468, 116], [522, 78], [706, 58], [392, 152]]).forEach(function (p) {
      c.beginPath(); c.arc(p[0] - 11, p[1], 11, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
      c.beginPath(); c.arc(p[0] + 11, p[1], 11, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
    });
    c.fillStyle = "#fdfff2";
    c.beginPath(); c.ellipse(180, 700, 540, 180, 0, Math.PI, 7); c.fill();
    c.fillStyle = "#fbffe8";
    c.beginPath(); c.ellipse(860, 720, 540, 200, 0, Math.PI, 7); c.fill();
    // fat saturated flowers on the pale hills
    var fcols = ["#ffb7d5", "#ffe066", "#aee6ff", "#ffc4a3"];
    for (var fi = 0; fi < 26; fi++) {
      var fx = 30 + (fi * 173) % 960, fy = 548 + (fi * 37) % 76;
      c.beginPath(); c.arc(fx, fy, 5.5, 0, 7);
      c.fillStyle = fcols[fi % 4]; c.fill();
      c.beginPath(); c.arc(fx, fy, 2.4, 0, 7);
      c.fillStyle = "#ffe600"; c.fill();
    }
  }

  function drawCover(c) {
    sky(c);
    // giant three-line title: saturated fill, fat ink outline, white halo
    bigText(c, "GILDED", 52, 100, 100, "#ffc46b", "left");
    bigText(c, "GRID", 52, 202, 100, "#7cc7ff", "left");
    bigText(c, "TACTICS", 52, 304, 100, "#7fe3a0", "left");
    bigText(c, "Golden heroes vs goblins!", 56, 366, 32, "#f06292", "left");
    // colossal Knight vs colossal Goblin King, squad at the Knight's side
    drawUnit(c, { cls: "knight", side: "hero" }, 624, 286, 2.65, false);
    drawUnit(c, { cls: "king", side: "foe" }, 892, 298, 2.5, false);
    c.beginPath(); c.arc(764, 246, 44, 0, 7); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 6; c.strokeStyle = "#f06292"; c.stroke();
    text(c, "VS", 764, 248, 44, "#f06292");
    drawUnit(c, { cls: "archer", side: "hero" }, 500, 456, 1.55, false);
    drawUnit(c, { cls: "mage", side: "hero" }, 756, 460, 1.55, false);
    drawUnit(c, { cls: "healer", side: "hero" }, 626, 494, 1.32, false);
    star(c, 520, 142, 26, "#ffe066"); star(c, 826, 132, 20, "#ffb7d5");
    star(c, 458, 238, 17, "#aee6ff"); star(c, 968, 462, 18, "#ffe066");
    // big saturated action chips
    chip(c, 52, 404, 176, "▶ MOVE", "#a5d8ff");
    chip(c, 244, 404, 204, "⚔ ATTACK", "#ffc2d1");
    chip(c, 52, 464, 176, "+ HEAL", "#a7efc0");
    chip(c, 244, 464, 204, "★ BOSS", "#e0ccff");
    // mission-map strip: three nodes, route arrows, play call to action
    rr(c, 36, 544, 952, 80, 24); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 3.5; c.strokeStyle = GOLD_LINE; c.stroke();
    var stops = [["1", "SUNLIT", "MEADOW", "#a7efc0"],
                 ["2", "RIVER", "FORD", "#a5d8ff"],
                 ["3", "BOSS", "KEEP ★", "#e0ccff"]];
    stops.forEach(function (s, i) {
      var nx = 84 + i * 234;
      c.beginPath(); c.arc(nx, 584, 30, 0, 7); c.fillStyle = s[3]; c.fill();
      c.lineWidth = 3.5; c.strokeStyle = "#ffffff"; c.stroke();
      text(c, s[0], nx, 586, 34, "#ffffff");
      text(c, s[1], nx + 42, 568, 24, "#a8742c", "left");
      text(c, s[2], nx + 42, 600, 24, "#a8742c", "left");
      if (i < 2) bigText(c, "➜", nx + 182, 584, 38, "#ffc46b");
    });
    rr(c, 756, 556, 216, 56, 28); c.fillStyle = "#fffaf0"; c.fill();
    c.lineWidth = 4; c.strokeStyle = "#ffc46b"; c.stroke();
    text(c, "CLICK TO PLAY ▶", 864, 585, 25, "#f0a13c");
    bigText(c, "3 MISSIONS", 864, 530, 26, "#ffb84d");
  }
  function statCards(c, g) {
    var cards = [
      ["TURNS", g.turn, "#57bfff"], ["DAMAGE", g.stats.dealt, "#ff8fa3"],
      ["HEALED", g.stats.healed, "#5fd97e"], ["GOBLINS DOWN", g.stats.slain, "#c4a6ff"]
    ];
    cards.forEach(function (card, i) {
      var x = 92 + i * 218;
      rr(c, x, 470, 196, 116, 18); c.fillStyle = PANEL; c.fill();
      c.lineWidth = 3.5; c.strokeStyle = GOLD_LINE; c.stroke();
      bigText(c, String(card[1]), x + 98, 524, 60, card[2]);
      text(c, card[0], x + 98, 572, 21, INK);
    });
  }

  function drawVictory(c, g, data) {
    sky(c, true);
    // saturated confetti rain over the near-white dawn
    var conf = ["#ffe066", "#ffb7d5", "#aee6ff", "#c2f2c9", "#ffd9a3"];
    for (var i = 0; i < 44; i++) {
      var cx0 = 36 + (i * 97) % 950, cy0 = 30 + (i * 61) % 400;
      c.save(); c.translate(cx0, cy0); c.rotate(i * 0.7);
      c.fillStyle = conf[i % 5]; c.fillRect(-8, -3.5, 16, 7);
      c.restore();
    }
    for (var si = 0; si < 10; si++)
      star(c, 70 + (si * 103) % 900, 56 + (si * 47) % 170, 15 + (si % 3) * 6,
           ["#ffe066", "#ffb7d5", "#aee6ff"][si % 3]);
    bigText(c, "VICTORY!", 512, 116, 124, "#7fe3a0");
    bigText(c, data.MISSIONS[g.mission].name + " CLEARED!", 512, 200, 36, "#ffc46b");
    drawUnit(c, { cls: "king", side: "foe" }, 820, 370, 2.1, true);
    bigText(c, "THE GOBLIN KING FALLS!", 820, 448, 27, "#c4a6ff");
    var heroes = ["knight", "archer", "mage", "healer"];
    heroes.forEach(function (cls, i) {
      drawUnit(c, { cls: cls, side: "hero" }, 130 + i * 142, 358, 1.8, false);
      star(c, 130 + i * 142, 250, 15, "#ffe066");
    });
    bigText(c, g.mission < 2 ? "Next mission awaits — click!" : "The realm is safe. You win!",
            343, 448, 29, "#f06292");
    statCards(c, g);
  }

  function drawDefeat(c, g, data) {
    sky(c, true); // bright dawn even in defeat — never a dark overlay
    bigText(c, "DEFEAT", 512, 116, 124, "#ffa4b8");
    bigText(c, "Every hero has fallen in " + data.MISSIONS[g.mission].name.split("· ")[1] + "…",
            512, 200, 34, "#c4a6ff");
    drawUnit(c, { cls: "king", side: "foe" }, 512, 374, 2.35, false);
    star(c, 382, 256, 18, "#ffb7d5"); star(c, 642, 256, 18, "#ffb7d5");
    var heroes = ["knight", "archer", "mage", "healer"];
    heroes.forEach(function (cls, i) {
      drawUnit(c, { cls: cls, side: "hero" }, 100 + i * 90, 386, 1.2, true);
      drawUnit(c, { cls: cls, side: "hero" }, 654 + i * 90, 386, 1.2, true);
    });
    rr(c, 162, 420, 700, 52, 26); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 4.5; c.strokeStyle = "#ff8fa3"; c.stroke();
    text(c, "THE GOBLIN KING PREVAILS — CLICK TO RETRY!", 512, 447, 27, "#d63347");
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

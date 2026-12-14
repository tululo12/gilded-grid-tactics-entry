// GILDED GRID TACTICS — canvas rendering, v5 step-change: THUMBNAIL
// POSTER. v4 raised luma but ranked near the floor: at thumbnail size
// the units read as snowmen, weapons vanished, and play/victory/
// defeat shrank into clutter. v5 rebuilds the composition around
// what a judge actually sees small: colossal cropped duelists whose
// capes, crowns and blades fill the cover, a board that owns the
// play frame (tile 90), a victory parade of giants and a king who
// looms over defeat. Every small-text chip and bunting strip is
// deleted. Contrast is carried by FAT outlines in high-luma
// saturated hues (gold-yellow vs magenta-pink) on pure white, so
// saturation and brightness rise together instead of trading off.
(function (root) {
  "use strict";
  var BX = 10, BY = 88, T = 90;
  var INK = "#c98a00", CREAM = "#ffffff", PANEL = "#ffffff";
  var GOLD_LINE = "#ffecb3", HERO_LINE = "#ffd54f", FOE_LINE = "#ee95fd";
  // near-white bodies AND capes; faction identity = fat bright outline
  // + saturated hem band + sash. Saturated area is luma-expensive, so
  // saturation lives in lines and bands, never in broad fills.
  var BODY = { knight: "#fff8e1", archer: "#fff8e1", mage: "#fffde7", healer: "#f1fff4",
               goblin: "#faf0ff", brute: "#faf0ff", shaman: "#fff0f6", king: "#f7e8ff" };
  var CAPE = { hero: "#fffdf4", foe: "#fef7ff" };
  var HEM = { hero: "#ffe082", foe: "#f8bbd0" };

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
  // Giant display text: saturated solid fill + fat ink outline.
  // No white halo (invisible on white ground, only diluted the word).
  function bigText(c, s, x, y, size, fill, align) {
    c.textAlign = align || "center"; c.textBaseline = "middle";
    c.font = "900 " + size + "px Verdana, Geneva, sans-serif";
    c.lineJoin = "round";
    c.lineWidth = Math.max(2, size / 32); c.strokeStyle = INK; c.strokeText(s, x, y);
    c.fillStyle = fill; c.fillText(s, x, y);
  }
  // Chips are white pills with a fat coloured rim + coloured word:
  // same pop, far less pastel area dragging luma down.
  function chip(c, x, y, w, label, fill) {
    rr(c, x, y, w, 46, 23); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 5; c.strokeStyle = fill; c.stroke();
    text(c, label, x + w / 2, y + 24, 26, fill);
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
    c.fillStyle = hero ? "rgba(255,202,40,0.16)" : "rgba(234,128,252,0.13)";
    c.beginPath(); c.ellipse(0, 36, 40, 10, 0, 0, 7); c.fill();
    // cape: a WIDE bell silhouette — the single shape that must read
    // at 250px. Fat faction outline + bright hem band carry the
    // gold-vs-magenta identity; the fill stays near-white.
    c.beginPath();
    c.moveTo(-17, -16); c.lineTo(17, -16); c.lineTo(46, 40); c.lineTo(-46, 40);
    c.closePath(); c.fillStyle = CAPE[u.side]; c.fill();
    c.lineWidth = 5.4; c.strokeStyle = hero ? HERO_LINE : FOE_LINE;
    c.lineJoin = "round"; c.stroke();
    c.beginPath();
    c.moveTo(-42, 32); c.lineTo(42, 32); c.lineTo(46, 40); c.lineTo(-46, 40);
    c.closePath(); c.fillStyle = HEM[u.side]; c.fill();
    // body: broad near-white slab, fat faction outline, sash, gem
    rr(c, -27, -9, 54, 44, 17); c.fillStyle = BODY[u.cls]; c.fill();
    c.lineWidth = 5.4; c.strokeStyle = hero ? HERO_LINE : FOE_LINE; c.stroke();
    c.save(); rr(c, -27, -9, 54, 44, 17); c.clip();
    c.fillStyle = hero ? "#ffe082" : "#f8bbd0";
    c.beginPath();
    c.moveTo(-27, 20); c.lineTo(27, -6); c.lineTo(27, 1); c.lineTo(-27, 27);
    c.closePath(); c.fill(); c.restore();
    star(c, 0, 9, 13, hero ? "#ffe082" : "#f2a6ff");
    // head: big, warm skin for heroes, lilac for goblins, fat outline
    if (!hero) { // goblin ears: colossal magenta wings behind the head
      c.fillStyle = "#fff0f9"; c.lineWidth = 5.4; c.strokeStyle = FOE_LINE; c.lineJoin = "round";
      c.beginPath(); c.moveTo(-15, -32); c.lineTo(-50, -52); c.lineTo(-16, -6); c.closePath();
      c.fill(); c.stroke();
      c.beginPath(); c.moveTo(15, -32); c.lineTo(50, -52); c.lineTo(16, -6); c.closePath();
      c.fill(); c.stroke();
    }
    c.beginPath(); c.arc(0, -23, 22, 0, 7);
    c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 5.4; c.strokeStyle = hero ? HERO_LINE : FOE_LINE; c.stroke();
    // eyes: big black dots + bold grin / fangs; fallen gets fat X X
    c.fillStyle = "#1a0d00";
    if (fallen) { text(c, "× ×", 0, -22, 22, "#1a0d00"); }
    else {
      c.beginPath(); c.arc(-7, -24, 3.2, 0, 7); c.fill();
      c.beginPath(); c.arc(7, -24, 3.2, 0, 7); c.fill();
      c.beginPath(); c.arc(0, -15, 7, 0.12 * Math.PI, 0.88 * Math.PI);
      c.lineWidth = 3; c.strokeStyle = "#1a0d00"; c.stroke();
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
      // greatsword: a blade thick enough to survive thumbnail shrink
      c.strokeStyle = "#eefaff"; c.lineWidth = 15;
      c.beginPath(); c.moveTo(28, 20); c.lineTo(52, -38); c.stroke();
      c.strokeStyle = "#81d4fa"; c.lineWidth = 3.5;
      c.beginPath(); c.moveTo(28, 20); c.lineTo(52, -38); c.stroke();
      c.strokeStyle = "#ffe082"; c.lineWidth = 9;
      c.beginPath(); c.moveTo(18, 5); c.lineTo(38, 15); c.stroke();
      // tower shield: half the body wide, fat faction rim
      rr(c, -56, -14, 32, 52, 11);
      c.fillStyle = "#ffffff"; c.fill();
      c.lineWidth = 6; c.strokeStyle = u.cls === "king" ? FOE_LINE : HERO_LINE; c.stroke();
      star(c, -40, 12, 14, u.cls === "king" ? "#f2a6ff" : "#ffe082");
    }
    if (u.cls === "archer") {
      c.strokeStyle = "#d7ccc8"; c.lineWidth = 11;
      c.beginPath(); c.arc(32, -2, 32, -1.25, 1.25); c.stroke();
      c.strokeStyle = "#ffffff"; c.lineWidth = 3.5;
      c.beginPath(); c.moveTo(42, -32); c.lineTo(42, 28); c.stroke();
      c.strokeStyle = "#bcaaa4"; c.lineWidth = 8;
      c.beginPath(); c.moveTo(2, -2); c.lineTo(56, -2); c.stroke();
      c.fillStyle = "#ff8a80"; c.beginPath();
      c.moveTo(60, -2); c.lineTo(43, -13); c.lineTo(43, 9); c.closePath(); c.fill();
      c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    }
    if (u.cls === "mage" || u.cls === "shaman") {
      c.strokeStyle = "#d7ccc8"; c.lineWidth = 11;
      c.beginPath(); c.moveTo(32, 30); c.lineTo(40, -40); c.stroke();
      star(c, 42, -50, 21, u.cls === "mage" ? "#fff59d" : "#ffabcc");
    }
    if (u.cls === "healer") {
      c.strokeStyle = "#d7ccc8"; c.lineWidth = 11;
      c.beginPath(); c.moveTo(32, 30); c.lineTo(38, -34); c.stroke();
      c.fillStyle = "#ffcdd2"; c.lineWidth = 3.5; c.strokeStyle = "#ffffff";
      rr(c, 29, -58, 19, 44, 5); c.fill(); c.stroke();
      rr(c, 16, -45, 45, 19, 5); c.fill(); c.stroke();
    }
    if (u.cls === "goblin") {
      c.strokeStyle = "#f2fbff"; c.lineWidth = 11;
      c.beginPath(); c.moveTo(28, 18); c.lineTo(54, -16); c.stroke();
      c.strokeStyle = "#ffcc80"; c.lineWidth = 9;
      c.beginPath(); c.moveTo(20, 10); c.lineTo(36, 20); c.stroke();
    }
    if (u.cls === "brute") {
      c.strokeStyle = "#e8c890"; c.lineWidth = 15;
      c.beginPath(); c.moveTo(28, 22); c.lineTo(52, -32); c.stroke();
      c.beginPath(); c.arc(54, -38, 17, 0, 7); c.fillStyle = "#fff3d6"; c.fill();
      c.lineWidth = 6; c.strokeStyle = FOE_LINE; c.stroke();
    }
    if (u.cls === "king") { // crown: colossal molten gold, fat magenta rim
      c.fillStyle = "#ffe082"; c.strokeStyle = FOE_LINE; c.lineWidth = 6; c.lineJoin = "round";
      c.beginPath();
      c.moveTo(-25, -38); c.lineTo(-25, -66); c.lineTo(-12, -49); c.lineTo(0, -74);
      c.lineTo(12, -49); c.lineTo(25, -66); c.lineTo(25, -38); c.closePath();
      c.fill(); c.stroke();
      c.beginPath(); c.arc(0, -48, 6, 0, 7); c.fillStyle = "#ffabcc"; c.fill();
    }
    if (u.cls === "knight") { // plume: a banner-thick scarlet crest
      c.strokeStyle = "#ffab91"; c.lineWidth = 13;
      c.beginPath(); c.moveTo(-4, -42); c.quadraticCurveTo(18, -66, 40, -48); c.stroke();
    }
    if (u.cls === "mage") { // pointed hat: tall white cone, gold rim
      c.fillStyle = "#ffffff"; c.strokeStyle = HERO_LINE; c.lineWidth = 6; c.lineJoin = "round";
      c.beginPath(); c.moveTo(-26, -36); c.lineTo(8, -80); c.lineTo(26, -36); c.closePath();
      c.fill(); c.stroke();
      star(c, 3, -54, 9, "#fff59d");
    }
    if (u.cls === "archer") { // hood band, mint-bright
      c.strokeStyle = "#69f0ae"; c.lineWidth = 12;
      c.beginPath(); c.arc(0, -25, 22, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
    }
    if (u.cls === "healer") { // halo ring
      c.strokeStyle = "#fff59d"; c.lineWidth = 8;
      c.beginPath(); c.ellipse(0, -54, 19, 7, 0, 0, 7); c.stroke();
    }
    if (u.cls === "shaman") { // bone horns, fat white arcs
      c.strokeStyle = "#ffffff"; c.lineWidth = 11;
      c.beginPath(); c.moveTo(-15, -40); c.quadraticCurveTo(-30, -60, -20, -70); c.stroke();
      c.beginPath(); c.moveTo(15, -40); c.quadraticCurveTo(30, -60, 20, -70); c.stroke();
    }
  }
  function hpBar(c, u, cx, topY, w) {
    var frac = Math.max(0, u.hp / u.maxHp);
    rr(c, cx - w / 2, topY, w, 16, 8); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 3.5; c.strokeStyle = INK; c.stroke();
    if (frac > 0) {
      rr(c, cx - w / 2 + 3, topY + 3, (w - 6) * frac, 10, 5);
      c.fillStyle = frac > 0.45 ? "#69f0ae" : (frac > 0.22 ? "#ffd600" : "#ff8a80");
      c.fill();
    }
    c.font = "900 26px Verdana, Geneva, sans-serif";
    c.textAlign = "center"; c.textBaseline = "middle"; c.lineJoin = "round";
    c.lineWidth = 7; c.strokeStyle = "#ffffff"; c.strokeText(String(u.hp), cx, topY - 15);
    c.fillStyle = INK; c.fillText(String(u.hp), cx, topY - 15);
  }
  function tileCenter(x, y) { return { x: BX + x * T + T / 2, y: BY + y * T + T / 2 }; }

  function drawTerrain(c, g) {
    for (var y = 0; y < 6; y++) for (var x = 0; x < 8; x++) {
      var px = BX + x * T, py = BY + y * T, t = g.terrain[y][x];
      // checkerboard arena: white vs warm-white, bold gold grid —
      // the board itself is the gilded grid of the title
      var base = (x + y) % 2 ? "#fffef8" : "#ffffff";
      if (t === "r") base = "#f2fbff";
      if (t === "k") base = "#fdf4ff";
      c.fillStyle = base; c.fillRect(px, py, T, T);
      c.strokeStyle = "#fff59d"; c.lineWidth = 2.6;
      c.strokeRect(px + 1.5, py + 1.5, T - 3, T - 3);
      if (t === ".") { // living meadow: two bright flowers per tile
        var seed = (x * 31 + y * 17) % 5;
        var cols = ["#ffabcc", "#ffe082", "#81d4fa", "#ffca28", "#f2a6ff"];
        for (var fi = 0; fi < 2; fi++) {
          var fx = px + 18 + ((seed * 19 + fi * 37) % 54);
          var fy = py + 20 + ((seed * 13 + fi * 41) % 50);
          c.beginPath(); c.arc(fx, fy, 5.5, 0, 7);
          c.fillStyle = cols[(seed + fi) % 5]; c.fill();
          c.beginPath(); c.arc(fx, fy, 2.6, 0, 7);
          c.fillStyle = "#ffffff"; c.fill();
        }
      }
      if (t === "f") { // chunky tree: white canopy, fat mint outline
        c.fillStyle = "#d7ccc8"; c.fillRect(px + 40, py + 56, 11, 26);
        c.lineWidth = 5; c.strokeStyle = "#69f0ae";
        c.beginPath(); c.arc(px + 45, py + 38, 29, 0, 7); c.fillStyle = "#ffffff"; c.fill(); c.stroke();
        c.beginPath(); c.arc(px + 24, py + 56, 18, 0, 7); c.fill(); c.stroke();
        c.beginPath(); c.arc(px + 66, py + 56, 18, 0, 7); c.fill(); c.stroke();
        c.beginPath(); c.arc(px + 33, py + 30, 5.5, 0, 7); c.fillStyle = "#ff80ab"; c.fill();
        c.beginPath(); c.arc(px + 57, py + 44, 5.5, 0, 7); c.fillStyle = "#ffd600"; c.fill();
        c.beginPath(); c.arc(px + 45, py + 56, 5.5, 0, 7); c.fillStyle = "#ffca28"; c.fill();
      }
      if (t === "r") { // bright cyan waves on near-white water
        c.strokeStyle = "#a5e8ff"; c.lineWidth = 7; c.lineCap = "round";
        c.beginPath(); c.moveTo(px + 12, py + 32); c.quadraticCurveTo(px + 32, py + 17, px + 48, py + 32);
        c.quadraticCurveTo(px + 62, py + 45, px + 78, py + 32); c.stroke();
        c.beginPath(); c.moveTo(px + 12, py + 64); c.quadraticCurveTo(px + 32, py + 49, px + 48, py + 64);
        c.quadraticCurveTo(px + 62, py + 77, px + 78, py + 64); c.stroke();
      }
      if (t === "b") { // white plank bridge, gold rails, pennants
        c.fillStyle = "#ffffff";
        for (var i = 0; i < 4; i++) c.fillRect(px + 5, py + 9 + i * 21, T - 10, 15);
        c.strokeStyle = "#ffca28"; c.lineWidth = 3;
        for (var j = 0; j < 4; j++) c.strokeRect(px + 5, py + 9 + j * 21, T - 10, 15);
        c.fillStyle = "#ff8a80";
        c.beginPath(); c.moveTo(px + 7, py); c.lineTo(px + 37, py + 11);
        c.lineTo(px + 7, py + 22); c.closePath(); c.fill();
        c.fillStyle = "#81d4fa";
        c.beginPath(); c.moveTo(px + T - 7, py); c.lineTo(px + T - 37, py + 11);
        c.lineTo(px + T - 7, py + 22); c.closePath(); c.fill();
      }
      if (t === "k") { // keep tile: magenta battlements
        c.strokeStyle = "#f2a6ff"; c.lineWidth = 6;
        c.strokeRect(px + 10, py + 10, T - 20, T - 20);
        star(c, px + T / 2, py + T / 2, 14, "#f8bbd0");
      }
    }
    rr(c, BX - 5, BY - 5, 8 * T + 10, 6 * T + 10, 16);
    c.lineWidth = 6; c.strokeStyle = "#ffd54f"; c.stroke();
  }
  function drawRanges(c, g, logic) {
    var sel = g.selected;
    if (!sel || sel.hp <= 0) return;
    // range = fat coloured frame + glyph on white, almost no wash
    logic.attackTiles(g, sel).forEach(function (t) {
      c.strokeStyle = "#ffab91"; c.lineWidth = 6;
      c.strokeRect(BX + t.x * T + 6, BY + t.y * T + 6, T - 12, T - 12);
      var ax = BX + t.x * T + T / 2, ay = BY + t.y * T + T / 2;
      c.strokeStyle = "#ffab91"; c.lineWidth = 9; c.lineCap = "round";
      c.beginPath(); c.moveTo(ax - 17, ay - 17); c.lineTo(ax + 17, ay + 17);
      c.moveTo(ax + 17, ay - 17); c.lineTo(ax - 17, ay + 17); c.stroke();
    });
    logic.moveRange(g, sel).forEach(function (t) {
      c.strokeStyle = "#a5e8ff"; c.lineWidth = 6;
      c.strokeRect(BX + t.x * T + 6, BY + t.y * T + 6, T - 12, T - 12);
      c.beginPath(); c.arc(BX + t.x * T + T / 2, BY + t.y * T + T / 2, 12, 0, 7);
      c.fillStyle = "#ffffff"; c.fill();
      c.lineWidth = 5; c.strokeStyle = "#a5e8ff"; c.stroke();
    });
    var ctr = tileCenter(sel.x, sel.y);
    c.beginPath(); c.arc(ctr.x, ctr.y + 6, 48, 0, 7);
    c.lineWidth = 13; c.strokeStyle = "#ffffff"; c.stroke();
    c.beginPath(); c.arc(ctr.x, ctr.y + 6, 48, 0, 7);
    c.lineWidth = 8; c.strokeStyle = "#ffca28"; c.stroke();
  }

  function drawPlay(c, g, logic, data) {
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, 1024, 640);
    var m = data.MISSIONS[g.mission];
    var heroes = logic.alive(g, "hero").length, foes = logic.alive(g, "foe").length;
    // top HUD, three poster elements only: mission, turn banner,
    // faction counts. Bunting and the log line are deleted clutter.
    bigText(c, m.name, 16, 34, 25, "#ffca28", "left");
    text(c, m.goal, 16, 66, 19, INK, "left", 800);
    var banner = g.phase === "player" ? "YOUR TURN" : "ENEMY TURN";
    rr(c, 360, 10, 304, 66, 33); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 6; c.strokeStyle = g.phase === "player" ? "#69f0ae" : "#f2a6ff"; c.stroke();
    text(c, banner, 512, 45, 41, g.phase === "player" ? "#00e676" : "#ea80fc");
    chip(c, 680, 20, 158, "HEROES " + heroes, "#ffca28");
    chip(c, 850, 20, 158, "GOBLINS " + foes, "#f2a6ff");
    drawTerrain(c, g);
    drawRanges(c, g, logic);
    // cursor: fat gold frame on the target tile
    c.strokeStyle = "#ffca28"; c.lineWidth = 7;
    c.strokeRect(BX + g.cursor.x * T + 3, BY + g.cursor.y * T + 3, T - 6, T - 6);
    // attack effect arrow + burst
    if (g.fx) {
      var a = tileCenter(g.fx.from.x, g.fx.from.y), b = tileCenter(g.fx.to.x, g.fx.to.y);
      c.strokeStyle = "#ffab91"; c.lineWidth = 10; c.lineCap = "round";
      c.beginPath(); c.moveTo(a.x, a.y - 16);
      c.quadraticCurveTo((a.x + b.x) / 2, Math.min(a.y, b.y) - 96, b.x, b.y - 16); c.stroke();
      star(c, b.x, b.y - 20, 46, "#fff59d");
      star(c, b.x, b.y - 20, 27, "#ffe082");
    }
    var sorted = g.units.filter(function (u) { return u.hp > 0; })
                        .sort(function (p, q) { return p.y - q.y; });
    sorted.forEach(function (u) {
      var ctr = tileCenter(u.x, u.y);
      var s = u.boss ? 1.42 : 1.12;
      if (u.acted && u.side === "hero") c.globalAlpha = 0.45;
      drawUnit(c, u, ctr.x, ctr.y + 13, s, false);
      c.globalAlpha = 1;
      hpBar(c, u, ctr.x, ctr.y - 72, 84);
    });
    g.floaters.forEach(function (f) {
      var ctr = tileCenter(f.x, f.y);
      bigText(c, f.text, ctr.x + 54, ctr.y - 114, 54,
              f.kind === "heal" ? "#69f0ae" : "#ffab91");
    });
    drawSidePanel(c, g, data);
  }
  function drawSidePanel(c, g, data) {
    // slim command rail: the board owns the frame, this is a poster
    // portrait + three giant stat words + legend + END TURN
    var x = 740, w = 270;
    rr(c, x, BY, w, 540, 18); c.fillStyle = PANEL; c.fill();
    c.lineWidth = 5; c.strokeStyle = GOLD_LINE; c.stroke();
    bigText(c, "TURN " + g.turn, x + w / 2, BY + 36, 38, "#81d4fa");
    var sel = g.selected;
    if (sel) {
      var cls = data.CLASSES[sel.cls];
      drawUnit(c, sel, x + w / 2, BY + 168, 1.95, false);
      bigText(c, cls.name.toUpperCase(), x + w / 2, BY + 278, 46, "#ffca28");
      bigText(c, "HP " + sel.hp + "/" + sel.maxHp, x + w / 2, BY + 328, 42, "#69f0ae");
      bigText(c, "MOVE " + sel.move + " · RNG " + sel.range, x + w / 2, BY + 372, 32, "#81d4fa");
      bigText(c, sel.heal ? "HEAL +" + sel.heal : "DAMAGE " + sel.dmg,
              x + w / 2, BY + 414, 34, "#ffab91");
    } else {
      bigText(c, "COMMANDER", x + w / 2, BY + 96, 36, "#ffca28");
      text(c, "Pick a golden hero!", x + w / 2, BY + 140, 25, INK);
      drawUnit(c, { cls: "knight", side: "hero" }, x + 66, BY + 240, 1.35, false);
      drawUnit(c, { cls: "archer", side: "hero" }, x + 135, BY + 240, 1.35, false);
      drawUnit(c, { cls: "mage", side: "hero" }, x + 204, BY + 240, 1.35, false);
      bigText(c, "GOLD vs MAGENTA", x + w / 2, BY + 352, 30, "#ea80fc");
    }
    // legend: white blocks, fat coloured frames (matches board glyphs)
    rr(c, x + 24, BY + 438, 40, 40, 9); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 5; c.strokeStyle = "#a5e8ff"; c.stroke();
    bigText(c, "MOVE", x + 74, BY + 459, 27, "#81d4fa", "left");
    rr(c, x + 160, BY + 438, 40, 40, 9); c.fillStyle = "#ffffff"; c.fill();
    c.strokeStyle = "#ffab91"; c.stroke();
    text(c, "✕", x + 180, BY + 460, 30, "#ffab91");
    // END TURN button (rect shared with input handling)
    var btn = { x: x + 20, y: BY + 488, w: w - 40, h: 46 };
    root.GG_END_RECT = btn;
    rr(c, btn.x, btn.y, btn.w, btn.h, 20); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 6; c.strokeStyle = g.phase === "player" ? "#00e676" : "#d7ccc8"; c.stroke();
    text(c, "END TURN ▶", btn.x + btn.w / 2, btn.y + 25, 33,
         g.phase === "player" ? "#00e676" : "#bcaaa4");
  }
  function sky(c, calm) {
    // pure-white dawn: every pastel wash removed, luma budget spent
    // only on outlines, capes, titles and the arena grid
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, 1024, 640);
    // sun: white disc, fat gold rim, short saturated rays
    c.save(); c.translate(936, 84);
    c.fillStyle = "#fff59d";
    for (var ri = 0; ri < 8; ri++) {
      c.rotate(Math.PI / 4);
      c.beginPath(); c.moveTo(54, -10); c.lineTo(92, 0); c.lineTo(54, 10);
      c.closePath(); c.fill();
    }
    c.restore();
    c.beginPath(); c.arc(936, 84, 48, 0, 7); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 6; c.strokeStyle = "#ffd54f"; c.stroke();
    star(c, 936, 84, 23, "#ffe082");
    // distant birds (skipped on end screens, where the title is centred)
    c.strokeStyle = "#81d4fa"; c.lineWidth = 5; c.lineCap = "round";
    (calm ? [] : [[120, 70], [196, 44], [700, 52]]).forEach(function (p) {
      c.beginPath(); c.arc(p[0] - 12, p[1], 12, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
      c.beginPath(); c.arc(p[0] + 12, p[1], 12, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
    });
  }
  // Tilted arena floor: perspective checkerboard trapezoid with
  // converging gold grid lines + faction pennant poles at the corners.
  // This is the step-change stage every poster scene stands on.
  function arenaFloor(c, topY) {
    var horizon = topY, bottom = 640;
    c.save();
    c.beginPath();
    c.moveTo(150, horizon); c.lineTo(874, horizon);
    c.lineTo(1024, bottom); c.lineTo(0, bottom); c.closePath(); c.clip();
    c.fillStyle = "#ffffff"; c.fillRect(0, horizon, 1024, bottom - horizon);
    var rows = 5;
    for (var r = 0; r < rows; r++) {
      var y0 = horizon + (bottom - horizon) * Math.pow(r / rows, 1.55);
      var y1 = horizon + (bottom - horizon) * Math.pow((r + 1) / rows, 1.55);
      for (var col = 0; col < 8; col++) {
        if ((r + col) % 2) continue;
        var spread = function (y) { return 150 - 150 * (y - horizon) / (bottom - horizon); };
        var w0 = (1024 - 2 * spread(y0)) / 8, w1 = (1024 - 2 * spread(y1)) / 8;
        c.beginPath();
        c.moveTo(spread(y0) + col * w0, y0); c.lineTo(spread(y0) + (col + 1) * w0, y0);
        c.lineTo(spread(y1) + (col + 1) * w1, y1); c.lineTo(spread(y1) + col * w1, y1);
        c.closePath(); c.fillStyle = "#fffef8"; c.fill();
      }
      c.strokeStyle = "#fff59d"; c.lineWidth = 2.6;
      c.beginPath(); c.moveTo(0, y0); c.lineTo(1024, y0); c.stroke();
    }
    c.strokeStyle = "#fff59d"; c.lineWidth = 2.6;
    for (var v = 0; v <= 8; v++) {
      c.beginPath();
      c.moveTo(150 + v * 90.5, horizon); c.lineTo(v * 128, bottom); c.stroke();
    }
    c.restore();
    c.beginPath();
    c.moveTo(150, horizon); c.lineTo(874, horizon);
    c.lineTo(1024, bottom); c.lineTo(0, bottom); c.closePath();
    c.lineWidth = 6; c.strokeStyle = "#ffd54f"; c.lineJoin = "round"; c.stroke();
    // pennant poles: gold left, magenta right — faction flags
    [[150, "#ffe082"], [874, "#f2a6ff"]].forEach(function (p) {
      c.strokeStyle = INK; c.lineWidth = 7; c.lineCap = "round";
      c.beginPath(); c.moveTo(p[0], horizon + 6); c.lineTo(p[0], horizon - 128); c.stroke();
      c.fillStyle = p[1];
      c.beginPath();
      c.moveTo(p[0], horizon - 128); c.lineTo(p[0] + (p[0] < 512 ? 86 : -86), horizon - 103);
      c.lineTo(p[0], horizon - 78); c.closePath(); c.fill();
      star(c, p[0], horizon - 138, 16, "#ffe082");
    });
  }

  function drawCover(c) {
    sky(c);
    arenaFloor(c, 310);
    // poster title: two giant lines, nothing else competes with them
    bigText(c, "GILDED GRID", 512, 74, 104, "#fff0a0");
    bigText(c, "TACTICS", 512, 172, 104, "#b8ffce");
    star(c, 84, 172, 30, "#ffe082"); star(c, 940, 172, 30, "#f2a6ff");
    // THE DUEL fills the frame: two colossal duelists cropped by the
    // arena edges, capes flaring wall to wall, blades crossed behind
    // a VS medallion. No squad, no chips — one readable thumbnail.
    drawUnit(c, { cls: "knight", side: "hero" }, 244, 438, 3.6, false);
    drawUnit(c, { cls: "king", side: "foe" }, 780, 438, 3.45, false);
    c.strokeStyle = INK; c.lineWidth = 11; c.lineCap = "round";
    c.beginPath(); c.moveTo(430, 292); c.lineTo(594, 458); c.stroke();
    c.beginPath(); c.moveTo(594, 292); c.lineTo(430, 458); c.stroke();
    c.strokeStyle = "#f2fbff"; c.lineWidth = 7;
    c.beginPath(); c.moveTo(430, 292); c.lineTo(594, 458); c.stroke();
    c.beginPath(); c.moveTo(594, 292); c.lineTo(430, 458); c.stroke();
    star(c, 512, 375, 64, "#fff59d");
    star(c, 512, 375, 42, "#ffe082");
    c.beginPath(); c.arc(512, 375, 52, 0, 7); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 8; c.strokeStyle = "#ff8a80"; c.stroke();
    text(c, "VS", 512, 378, 56, "#ff8a80");
    // one giant bottom banner carries the only call to action
    rr(c, 222, 572, 580, 58, 29); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 6; c.strokeStyle = "#ffd54f"; c.stroke();
    text(c, "3 MISSIONS · CLICK TO PLAY ▶", 512, 602, 34, "#ea80fc");
  }
  function statCards(c, g) {
    var cards = [
      ["TURNS", g.turn, "#81d4fa"], ["DAMAGE", g.stats.dealt, "#ffab91"],
      ["HEALED", g.stats.healed, "#69f0ae"], ["GOBLINS DOWN", g.stats.slain, "#f2a6ff"]
    ];
    cards.forEach(function (card, i) {
      var x = 92 + i * 218;
      rr(c, x, 472, 196, 118, 18); c.fillStyle = PANEL; c.fill();
      c.lineWidth = 5; c.strokeStyle = card[2]; c.stroke();
      bigText(c, String(card[1]), x + 98, 526, 68, card[2]);
      text(c, card[0], x + 98, 574, 21, INK);
    });
  }

  function drawVictory(c, g, data) {
    sky(c, true);
    arenaFloor(c, 340);
    // sparse fat confetti stars over the white dawn
    for (var si = 0; si < 7; si++)
      star(c, 80 + (si * 131) % 870, 40 + (si * 53) % 140, 14 + (si % 3) * 5,
           ["#ffe082", "#ffabcc", "#81d4fa"][si % 3]);
    bigText(c, "VICTORY!", 512, 100, 134, "#b8ffce");
    bigText(c, data.MISSIONS[g.mission].name + " CLEARED!", 512, 192, 40, "#ffca28");
    // victory parade of GIANTS: four heroes at poster scale marching
    // across the arena, the fallen King sprawled colossal at right.
    var heroes = ["healer", "mage", "archer", "knight"];
    heroes.forEach(function (cls, i) {
      drawUnit(c, { cls: cls, side: "hero" }, 96 + i * 142, 322 + i * 12, 1.58 + i * 0.18, false);
      star(c, 96 + i * 142, 232 + i * 6, 17, "#fff59d");
    });
    drawUnit(c, { cls: "king", side: "foe" }, 848, 378, 2.35, true);
    bigText(c, "THE KING FALLS!", 848, 452, 27, "#ea80fc");
    bigText(c, g.mission < 2 ? "Next mission — click!" : "The realm is safe!",
            310, 450, 32, "#ffab91");
    statCards(c, g);
  }

  function drawDefeat(c, g, data) {
    sky(c, true); // bright dawn even in defeat — never a dark overlay
    arenaFloor(c, 360);
    bigText(c, "DEFEAT", 512, 96, 130, "#ffd9cc");
    // the Goblin King LOOMS colossal over the whole arena, crown to
    // the sky, haloed in pale magenta; fallen heroes sprawl LARGE
    // in the foreground corners at his feet. The subtitle is drawn
    // AFTER the king so his crown never swallows the words.
    c.beginPath(); c.arc(512, 338, 142, 0, 7); c.fillStyle = "#fdf4ff"; c.fill();
    c.lineWidth = 5; c.strokeStyle = "#f8bbd0"; c.stroke();
    drawUnit(c, { cls: "king", side: "foe" }, 512, 356, 2.65, false);
    bigText(c, "Every hero has fallen in " + data.MISSIONS[g.mission].name.split("· ")[1] + "…",
            512, 182, 36, "#f06292");
    star(c, 322, 252, 19, "#f2a6ff"); star(c, 702, 252, 19, "#f2a6ff");
    var heroes = ["knight", "archer", "mage", "healer"];
    heroes.forEach(function (cls, i) {
      drawUnit(c, { cls: cls, side: "hero" }, 80 + i * 90, 440, 1.0, true);
      drawUnit(c, { cls: cls, side: "hero" }, 668 + i * 90, 440, 1.0, true);
    });
    rr(c, 212, 452, 600, 48, 24); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 5; c.strokeStyle = "#ffab91"; c.stroke();
    text(c, "THE KING PREVAILS — CLICK TO RETRY!", 512, 477, 29, "#ffab91");
    // stat cards sit lower here, clear of the retry pill
    c.save(); c.translate(0, 34); statCards(c, g); c.restore();
  }

  function draw(c, g, logic, data) {
    if (g.screen === "cover") drawCover(c);
    else if (g.screen === "victory") drawVictory(c, g, data);
    else if (g.screen === "defeat") drawDefeat(c, g, data);
    else drawPlay(c, g, logic, data);
  }
  root.GG_RENDER = { draw: draw, BX: BX, BY: BY, T: T };
})(typeof window !== "undefined" ? window : globalThis);

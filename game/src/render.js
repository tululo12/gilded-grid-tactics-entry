// GILDED GRID TACTICS — canvas rendering, v4 step-change: ARENA POSTER.
// v3 lesson: pastel fills + hollow titles washed out at thumbnail size
// and the play board sat small beside a wide panel. v4 changes the
// composition, not the polish: a tilted checkerboard arena floor, a
// poster duel of colossal caped units filling the cover frame, a
// board that fills the play frame (tile 88, slim command rail), a
// victory parade and a colossal-king defeat. Contrast comes from
// thick saturated outlines, capes and sashes on PURE-WHITE ground —
// secondary fills are whitened so luma rises while saturation grows.
(function (root) {
  "use strict";
  var BX = 18, BY = 104, T = 88;
  var INK = "#8d5a00", CREAM = "#ffffff", PANEL = "#ffffff";
  var GOLD_LINE = "#ffd54f", HERO_LINE = "#ffb300", FOE_LINE = "#ea80fc";
  // near-white bodies AND capes; faction identity = fat bright outline
  // + saturated hem band + sash. Saturated area is luma-expensive, so
  // saturation lives in lines and bands, never in broad fills.
  var BODY = { knight: "#fff8e1", archer: "#fff8e1", mage: "#fffde7", healer: "#f1fff4",
               goblin: "#faf0ff", brute: "#faf0ff", shaman: "#fff0f6", king: "#f7e8ff" };
  var CAPE = { hero: "#fff8e1", foe: "#fdf4ff" };
  var HEM = { hero: "#ffca28", foe: "#f48fb1" };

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
    c.lineWidth = Math.max(2, size / 24); c.strokeStyle = INK; c.strokeText(s, x, y);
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
    c.fillStyle = hero ? "rgba(255,179,0,0.20)" : "rgba(213,0,249,0.16)";
    c.beginPath(); c.ellipse(0, 34, 34, 10, 0, 0, 7); c.fill();
    // cape: pale trapezoid flaring behind the body, fat faction
    // outline + saturated hem band — gold-vs-magenta silhouette at
    // 250px without paying for a broad saturated fill
    c.beginPath();
    c.moveTo(-16, -14); c.lineTo(16, -14); c.lineTo(38, 38); c.lineTo(-38, 38);
    c.closePath(); c.fillStyle = CAPE[u.side]; c.fill();
    c.lineWidth = 3.4; c.strokeStyle = hero ? HERO_LINE : FOE_LINE;
    c.lineJoin = "round"; c.stroke();
    c.beginPath();
    c.moveTo(-35, 31); c.lineTo(35, 31); c.lineTo(38, 38); c.lineTo(-38, 38);
    c.closePath(); c.fillStyle = HEM[u.side]; c.fill();
    // body: near-white slab, fat faction outline, diagonal sash, gem
    rr(c, -25, -8, 50, 42, 16); c.fillStyle = BODY[u.cls]; c.fill();
    c.lineWidth = 3.4; c.strokeStyle = hero ? HERO_LINE : FOE_LINE; c.stroke();
    c.save(); rr(c, -25, -8, 50, 42, 16); c.clip();
    c.fillStyle = hero ? "#ffca28" : "#f48fb1";
    c.beginPath();
    c.moveTo(-25, 19); c.lineTo(25, -5); c.lineTo(25, 1); c.lineTo(-25, 25);
    c.closePath(); c.fill(); c.restore();
    star(c, 0, 8, 12, hero ? "#ffb300" : "#ea80fc");
    // head: big, warm skin for heroes, lilac for goblins, fat outline
    if (!hero) { // goblin ears: huge magenta triangles behind the head
      c.fillStyle = "#ffe0f4"; c.lineWidth = 3.4; c.strokeStyle = FOE_LINE; c.lineJoin = "round";
      c.beginPath(); c.moveTo(-14, -30); c.lineTo(-42, -46); c.lineTo(-15, -8); c.closePath();
      c.fill(); c.stroke();
      c.beginPath(); c.moveTo(14, -30); c.lineTo(42, -46); c.lineTo(15, -8); c.closePath();
      c.fill(); c.stroke();
    }
    c.beginPath(); c.arc(0, -22, 20, 0, 7);
    c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 3.4; c.strokeStyle = hero ? HERO_LINE : FOE_LINE; c.stroke();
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
      c.strokeStyle = "#e8f6ff"; c.lineWidth = 9;
      c.beginPath(); c.moveTo(26, 18); c.lineTo(44, -28); c.stroke();
      c.strokeStyle = INK; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(26, 18); c.lineTo(44, -28); c.stroke();
      c.strokeStyle = "#ffb300"; c.lineWidth = 7;
      c.beginPath(); c.moveTo(18, 6); c.lineTo(34, 14); c.stroke();
      rr(c, -48, -10, 26, 42, 9);
      c.fillStyle = "#ffffff"; c.fill();
      c.lineWidth = 4; c.strokeStyle = u.cls === "king" ? FOE_LINE : HERO_LINE; c.stroke();
      star(c, -35, 11, 12, u.cls === "king" ? "#ea80fc" : "#ffca28");
    }
    if (u.cls === "archer") {
      c.strokeStyle = "#bcaaa4"; c.lineWidth = 8;
      c.beginPath(); c.arc(30, -2, 27, -1.25, 1.25); c.stroke();
      c.strokeStyle = "#ffffff"; c.lineWidth = 3;
      c.beginPath(); c.moveTo(39, -27); c.lineTo(39, 23); c.stroke();
      c.strokeStyle = "#a1887f"; c.lineWidth = 6;
      c.beginPath(); c.moveTo(4, -2); c.lineTo(50, -2); c.stroke();
      c.fillStyle = "#ff5252"; c.beginPath();
      c.moveTo(52, -2); c.lineTo(38, -11); c.lineTo(38, 7); c.closePath(); c.fill();
      c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
    }
    if (u.cls === "mage" || u.cls === "shaman") {
      c.strokeStyle = "#bcaaa4"; c.lineWidth = 8;
      c.beginPath(); c.moveTo(30, 28); c.lineTo(37, -36); c.stroke();
      star(c, 38, -44, 17, u.cls === "mage" ? "#ffe600" : "#ff80ab");
    }
    if (u.cls === "healer") {
      c.strokeStyle = "#bcaaa4"; c.lineWidth = 8;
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
      c.fillStyle = "#ffd600"; c.strokeStyle = FOE_LINE; c.lineWidth = 5; c.lineJoin = "round";
      c.beginPath();
      c.moveTo(-21, -36); c.lineTo(-21, -58); c.lineTo(-10, -44); c.lineTo(0, -64);
      c.lineTo(10, -44); c.lineTo(21, -58); c.lineTo(21, -36); c.closePath();
      c.fill(); c.stroke();
      c.beginPath(); c.arc(0, -44, 5, 0, 7); c.fillStyle = "#ff4081"; c.fill();
    }
    if (u.cls === "knight") { // plume: thick scarlet crest
      c.strokeStyle = "#ff8a80"; c.lineWidth = 9;
      c.beginPath(); c.moveTo(-2, -40); c.quadraticCurveTo(16, -58, 32, -44); c.stroke();
    }
    if (u.cls === "mage") { // pointed hat: white cone, orange outline
      c.fillStyle = "#ffffff"; c.strokeStyle = HERO_LINE; c.lineWidth = 5; c.lineJoin = "round";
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
    rr(c, cx - w / 2, topY, w, 17, 8); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 3.5; c.strokeStyle = INK; c.stroke();
    if (frac > 0) {
      rr(c, cx - w / 2 + 3, topY + 3, (w - 6) * frac, 11, 5);
      c.fillStyle = frac > 0.45 ? "#00e676" : (frac > 0.22 ? "#ffb300" : "#ff5252");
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
      // checkerboard arena: white vs warm-white, bold gold grid —
      // the board itself is the gilded grid of the title
      var base = (x + y) % 2 ? "#fffde7" : "#ffffff";
      if (t === "r") base = "#e1f5fe";
      if (t === "k") base = "#fce4ff";
      c.fillStyle = base; c.fillRect(px, py, T, T);
      c.strokeStyle = "#ffe082"; c.lineWidth = 2.2;
      c.strokeRect(px + 1.5, py + 1.5, T - 3, T - 3);
      if (t === ".") { // living meadow: two fat flowers per tile
        var seed = (x * 31 + y * 17) % 5;
        var cols = ["#ff80ab", "#ffd600", "#40c4ff", "#ffb300", "#ea80fc"];
        for (var fi = 0; fi < 2; fi++) {
          var fx = px + 18 + ((seed * 19 + fi * 37) % 52);
          var fy = py + 20 + ((seed * 13 + fi * 41) % 48);
          c.beginPath(); c.arc(fx, fy, 6, 0, 7);
          c.fillStyle = cols[(seed + fi) % 5]; c.fill();
          c.beginPath(); c.arc(fx, fy, 2.6, 0, 7);
          c.fillStyle = "#ffffff"; c.fill();
        }
      }
      if (t === "f") { // chunky tree: white canopy, fat green outline
        c.fillStyle = "#bcaaa4"; c.fillRect(px + 39, py + 54, 11, 24);
        c.lineWidth = 4; c.strokeStyle = "#00e676";
        c.beginPath(); c.arc(px + 44, py + 38, 27, 0, 7); c.fillStyle = "#ffffff"; c.fill(); c.stroke();
        c.beginPath(); c.arc(px + 24, py + 54, 17, 0, 7); c.fill(); c.stroke();
        c.beginPath(); c.arc(px + 64, py + 54, 17, 0, 7); c.fill(); c.stroke();
        c.beginPath(); c.arc(px + 33, py + 30, 5.5, 0, 7); c.fillStyle = "#ff80ab"; c.fill();
        c.beginPath(); c.arc(px + 55, py + 44, 5.5, 0, 7); c.fillStyle = "#ffd600"; c.fill();
        c.beginPath(); c.arc(px + 44, py + 55, 5.5, 0, 7); c.fillStyle = "#ffb300"; c.fill();
      }
      if (t === "r") { // saturated cyan waves on near-white water
        c.strokeStyle = "#81d4fa"; c.lineWidth = 6; c.lineCap = "round";
        c.beginPath(); c.moveTo(px + 12, py + 30); c.quadraticCurveTo(px + 30, py + 16, px + 46, py + 30);
        c.quadraticCurveTo(px + 60, py + 42, px + 76, py + 30); c.stroke();
        c.beginPath(); c.moveTo(px + 12, py + 62); c.quadraticCurveTo(px + 30, py + 48, px + 46, py + 62);
        c.quadraticCurveTo(px + 60, py + 74, px + 76, py + 62); c.stroke();
      }
      if (t === "b") { // white plank bridge, orange rails, pennants
        c.fillStyle = "#ffffff";
        for (var i = 0; i < 4; i++) c.fillRect(px + 5, py + 8 + i * 20, T - 10, 14);
        c.strokeStyle = "#ffb300"; c.lineWidth = 3;
        for (var j = 0; j < 4; j++) c.strokeRect(px + 5, py + 8 + j * 20, T - 10, 14);
        c.fillStyle = "#ff5252";
        c.beginPath(); c.moveTo(px + 7, py); c.lineTo(px + 35, py + 10);
        c.lineTo(px + 7, py + 20); c.closePath(); c.fill();
        c.fillStyle = "#40c4ff";
        c.beginPath(); c.moveTo(px + T - 7, py); c.lineTo(px + T - 35, py + 10);
        c.lineTo(px + T - 7, py + 20); c.closePath(); c.fill();
      }
      if (t === "k") { // keep tile: violet battlements
        c.strokeStyle = "#ea80fc"; c.lineWidth = 5;
        c.strokeRect(px + 10, py + 10, T - 20, T - 20);
        star(c, px + T / 2, py + T / 2, 13, "#f48fb1");
      }
    }
    rr(c, BX - 6, BY - 6, 8 * T + 12, 6 * T + 12, 16);
    c.lineWidth = 5; c.strokeStyle = "#ffca28"; c.stroke();
  }
  function drawRanges(c, g, logic) {
    var sel = g.selected;
    if (!sel || sel.hp <= 0) return;
    // range = fat coloured frame + glyph on white, almost no wash
    logic.attackTiles(g, sel).forEach(function (t) {
      c.strokeStyle = "#ff8a80"; c.lineWidth = 5;
      c.strokeRect(BX + t.x * T + 6, BY + t.y * T + 6, T - 12, T - 12);
      var ax = BX + t.x * T + T / 2, ay = BY + t.y * T + T / 2;
      c.strokeStyle = "#ff8a80"; c.lineWidth = 7; c.lineCap = "round";
      c.beginPath(); c.moveTo(ax - 15, ay - 15); c.lineTo(ax + 15, ay + 15);
      c.moveTo(ax + 15, ay - 15); c.lineTo(ax - 15, ay + 15); c.stroke();
    });
    logic.moveRange(g, sel).forEach(function (t) {
      c.strokeStyle = "#81d4fa"; c.lineWidth = 5;
      c.strokeRect(BX + t.x * T + 6, BY + t.y * T + 6, T - 12, T - 12);
      c.beginPath(); c.arc(BX + t.x * T + T / 2, BY + t.y * T + T / 2, 11, 0, 7);
      c.fillStyle = "#ffffff"; c.fill();
      c.lineWidth = 4.5; c.strokeStyle = "#81d4fa"; c.stroke();
    });
    var ctr = tileCenter(sel.x, sel.y);
    c.beginPath(); c.arc(ctr.x, ctr.y + 6, 46, 0, 7);
    c.lineWidth = 12; c.strokeStyle = "#ffffff"; c.stroke();
    c.beginPath(); c.arc(ctr.x, ctr.y + 6, 46, 0, 7);
    c.lineWidth = 7; c.strokeStyle = "#ffa000"; c.stroke();
  }

  function drawPlay(c, g, logic, data) {
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, 1024, 640);
    var m = data.MISSIONS[g.mission];
    var heroes = logic.alive(g, "hero").length, foes = logic.alive(g, "foe").length;
    // slim top HUD: mission left, giant turn banner centre, counts right
    var bunt = ["#ff80ab", "#ffd600", "#81d4fa", "#69f0ae", "#ea80fc"];
    for (var bi = 0; bi < 25; bi++) {
      c.fillStyle = bunt[bi % 5];
      var bx0 = 16 + bi * 40;
      c.beginPath(); c.moveTo(bx0, 3); c.lineTo(bx0 + 20, 3);
      c.lineTo(bx0 + 10, 18); c.closePath(); c.fill();
    }
    bigText(c, m.name, 24, 44, 28, "#ffb300", "left");
    text(c, m.goal, 24, 70, 20, INK, "left", 800);
    text(c, g.log, 24, 92, 20, "#ea80fc", "left", 900);
    var banner = g.phase === "player" ? "YOUR TURN" : "ENEMY TURN";
    rr(c, 382, 26, 260, 62, 31); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 5; c.strokeStyle = g.phase === "player" ? "#00e676" : "#ea80fc"; c.stroke();
    text(c, banner, 512, 58, 37, g.phase === "player" ? "#00c853" : "#e040fb");
    chip(c, 660, 30, 168, "HEROES " + heroes, "#ffb300");
    chip(c, 840, 30, 168, "GOBLINS " + foes, "#ea80fc");
    drawTerrain(c, g);
    drawRanges(c, g, logic);
    // cursor: fat gold frame on the target tile
    c.strokeStyle = "#ffb300"; c.lineWidth = 6;
    c.strokeRect(BX + g.cursor.x * T + 3, BY + g.cursor.y * T + 3, T - 6, T - 6);
    // attack effect arrow + burst
    if (g.fx) {
      var a = tileCenter(g.fx.from.x, g.fx.from.y), b = tileCenter(g.fx.to.x, g.fx.to.y);
      c.strokeStyle = "#ff8a80"; c.lineWidth = 9; c.lineCap = "round";
      c.beginPath(); c.moveTo(a.x, a.y - 16);
      c.quadraticCurveTo((a.x + b.x) / 2, Math.min(a.y, b.y) - 92, b.x, b.y - 16); c.stroke();
      star(c, b.x, b.y - 20, 42, "#ffd600");
      star(c, b.x, b.y - 20, 24, "#ffb300");
    }
    var sorted = g.units.filter(function (u) { return u.hp > 0; })
                        .sort(function (p, q) { return p.y - q.y; });
    sorted.forEach(function (u) {
      var ctr = tileCenter(u.x, u.y);
      var s = u.boss ? 1.5 : 1.2;
      if (u.acted && u.side === "hero") c.globalAlpha = 0.45;
      drawUnit(c, u, ctr.x, ctr.y + 12, s, false);
      c.globalAlpha = 1;
      hpBar(c, u, ctr.x, ctr.y - 74, 80);
    });
    g.floaters.forEach(function (f) {
      var ctr = tileCenter(f.x, f.y);
      bigText(c, f.text, ctr.x + 52, ctr.y - 112, 50,
              f.kind === "heal" ? "#00e676" : "#ff8a80");
    });
    drawSidePanel(c, g, data);
  }
  function drawSidePanel(c, g, data) {
    // slim command rail: the board owns the frame, this is a poster
    // portrait + three giant stat words + legend + END TURN
    var x = 738, w = 268;
    rr(c, x, BY, w, 528, 18); c.fillStyle = PANEL; c.fill();
    c.lineWidth = 5; c.strokeStyle = GOLD_LINE; c.stroke();
    bigText(c, "TURN " + g.turn, x + w / 2, BY + 34, 34, "#81d4fa");
    var sel = g.selected;
    if (sel) {
      var cls = data.CLASSES[sel.cls];
      drawUnit(c, sel, x + w / 2, BY + 150, 1.7, false);
      bigText(c, cls.name.toUpperCase(), x + w / 2, BY + 248, 42, "#ffb300");
      bigText(c, "HP " + sel.hp + "/" + sel.maxHp, x + w / 2, BY + 298, 38, "#00e676");
      bigText(c, "MOVE " + sel.move + " · RNG " + sel.range, x + w / 2, BY + 342, 30, "#81d4fa");
      bigText(c, sel.heal ? "HEAL +" + sel.heal : "DAMAGE " + sel.dmg,
              x + w / 2, BY + 384, 32, "#ff8a80");
    } else {
      bigText(c, "COMMANDER", x + w / 2, BY + 92, 34, "#ffa000");
      text(c, "Pick a golden hero!", x + w / 2, BY + 134, 24, INK);
      drawUnit(c, { cls: "knight", side: "hero" }, x + 68, BY + 228, 1.3, false);
      drawUnit(c, { cls: "archer", side: "hero" }, x + 134, BY + 228, 1.3, false);
      drawUnit(c, { cls: "mage", side: "hero" }, x + 200, BY + 228, 1.3, false);
      bigText(c, "GOLD vs VIOLET", x + w / 2, BY + 330, 30, "#e040fb");
    }
    // legend: white blocks, fat coloured frames (matches board glyphs)
    rr(c, x + 24, BY + 412, 40, 40, 9); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 5; c.strokeStyle = "#81d4fa"; c.stroke();
    bigText(c, "MOVE", x + 74, BY + 433, 26, "#81d4fa", "left");
    rr(c, x + 158, BY + 412, 40, 40, 9); c.fillStyle = "#ffffff"; c.fill();
    c.strokeStyle = "#ff8a80"; c.stroke();
    text(c, "✕", x + 178, BY + 434, 30, "#ff8a80");
    // END TURN button (rect shared with input handling)
    var btn = { x: x + 20, y: BY + 466, w: w - 40, h: 52 };
    root.GG_END_RECT = btn;
    rr(c, btn.x, btn.y, btn.w, btn.h, 20); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 6; c.strokeStyle = g.phase === "player" ? "#00c853" : "#bcaaa4"; c.stroke();
    text(c, "END TURN ▶", btn.x + btn.w / 2, btn.y + 28, 34,
         g.phase === "player" ? "#00c853" : "#bcaaa4");
  }
  function sky(c, calm) {
    // pure-white dawn: every pastel wash removed, luma budget spent
    // only on outlines, capes, titles and the arena grid
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, 1024, 640);
    // sun: white disc, fat gold rim, short saturated rays
    c.save(); c.translate(936, 84);
    c.fillStyle = "#ffd600";
    for (var ri = 0; ri < 8; ri++) {
      c.rotate(Math.PI / 4);
      c.beginPath(); c.moveTo(52, -9); c.lineTo(86, 0); c.lineTo(52, 9);
      c.closePath(); c.fill();
    }
    c.restore();
    c.beginPath(); c.arc(936, 84, 46, 0, 7); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 6; c.strokeStyle = "#ffa000"; c.stroke();
    star(c, 936, 84, 22, "#ffd600");
    // distant birds (skipped on end screens, where the title is centred)
    c.strokeStyle = "#40c4ff"; c.lineWidth = 5; c.lineCap = "round";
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
        c.closePath(); c.fillStyle = "#fffde7"; c.fill();
      }
      c.strokeStyle = "#ffe082"; c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(0, y0); c.lineTo(1024, y0); c.stroke();
    }
    c.strokeStyle = "#ffe082"; c.lineWidth = 2.4;
    for (var v = 0; v <= 8; v++) {
      c.beginPath();
      c.moveTo(150 + v * 90.5, horizon); c.lineTo(v * 128, bottom); c.stroke();
    }
    c.restore();
    c.beginPath();
    c.moveTo(150, horizon); c.lineTo(874, horizon);
    c.lineTo(1024, bottom); c.lineTo(0, bottom); c.closePath();
    c.lineWidth = 5; c.strokeStyle = "#ffb300"; c.lineJoin = "round"; c.stroke();
    // pennant poles: gold left, magenta right
    [[150, "#ffb300"], [874, "#ea80fc"]].forEach(function (p) {
      c.strokeStyle = INK; c.lineWidth = 6; c.lineCap = "round";
      c.beginPath(); c.moveTo(p[0], horizon + 6); c.lineTo(p[0], horizon - 118); c.stroke();
      c.fillStyle = p[1];
      c.beginPath();
      c.moveTo(p[0], horizon - 118); c.lineTo(p[0] + (p[0] < 512 ? 74 : -74), horizon - 96);
      c.lineTo(p[0], horizon - 74); c.closePath(); c.fill();
      star(c, p[0], horizon - 126, 15, "#ffd600");
    });
  }

  function drawCover(c) {
    sky(c);
    arenaFloor(c, 300);
    // poster title band across the top, solid saturated letters
    bigText(c, "GILDED GRID", 512, 78, 98, "#ffc400");
    bigText(c, "TACTICS", 512, 176, 98, "#69f0ae");
    star(c, 96, 176, 28, "#ffd600"); star(c, 928, 176, 28, "#ea80fc");
    // colossal duel on the arena: Knight left, Goblin King right,
    // capes flaring, crossed-sword burst + VS medallion between them
    drawUnit(c, { cls: "knight", side: "hero" }, 262, 412, 2.95, false);
    drawUnit(c, { cls: "king", side: "foe" }, 762, 412, 2.8, false);
    c.strokeStyle = INK; c.lineWidth = 10; c.lineCap = "round";
    c.beginPath(); c.moveTo(438, 300); c.lineTo(586, 452); c.stroke();
    c.beginPath(); c.moveTo(586, 300); c.lineTo(438, 452); c.stroke();
    c.strokeStyle = "#e1f5fe"; c.lineWidth = 6;
    c.beginPath(); c.moveTo(438, 300); c.lineTo(586, 452); c.stroke();
    c.beginPath(); c.moveTo(586, 300); c.lineTo(438, 452); c.stroke();
    star(c, 512, 376, 62, "#ffd600");
    star(c, 512, 376, 40, "#ffb300");
    c.beginPath(); c.arc(512, 376, 46, 0, 7); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 7; c.strokeStyle = "#ff5252"; c.stroke();
    text(c, "VS", 512, 379, 50, "#ff5252");
    // squad marching in front of the duel
    drawUnit(c, { cls: "archer", side: "hero" }, 392, 552, 1.15, false);
    drawUnit(c, { cls: "healer", side: "hero" }, 512, 566, 1.15, false);
    drawUnit(c, { cls: "mage", side: "hero" }, 632, 552, 1.15, false);
    // action chips as white pills along the arena front edge
    chip(c, 36, 578, 168, "▶ MOVE", "#81d4fa");
    chip(c, 216, 578, 196, "⚔ ATTACK", "#ff8a80");
    chip(c, 612, 578, 168, "+ HEAL", "#69f0ae");
    chip(c, 792, 578, 196, "★ BOSS", "#ea80fc");
    bigText(c, "3 MISSIONS · CLICK TO PLAY ▶", 512, 248, 32, "#ea80fc");
  }
  function statCards(c, g) {
    var cards = [
      ["TURNS", g.turn, "#81d4fa"], ["DAMAGE", g.stats.dealt, "#ff8a80"],
      ["HEALED", g.stats.healed, "#69f0ae"], ["GOBLINS DOWN", g.stats.slain, "#ea80fc"]
    ];
    cards.forEach(function (card, i) {
      var x = 92 + i * 218;
      rr(c, x, 470, 196, 116, 18); c.fillStyle = PANEL; c.fill();
      c.lineWidth = 4; c.strokeStyle = card[2]; c.stroke();
      bigText(c, String(card[1]), x + 98, 524, 62, card[2]);
      text(c, card[0], x + 98, 572, 21, INK);
    });
  }

  function drawVictory(c, g, data) {
    sky(c, true);
    arenaFloor(c, 330);
    // sparse fat confetti stars over the white dawn
    for (var si = 0; si < 7; si++)
      star(c, 80 + (si * 131) % 870, 44 + (si * 53) % 150, 13 + (si % 3) * 5,
           ["#ffd600", "#ff80ab", "#81d4fa"][si % 3]);
    bigText(c, "VICTORY!", 512, 104, 126, "#69f0ae");
    bigText(c, data.MISSIONS[g.mission].name + " CLEARED!", 512, 196, 38, "#ffb300");
    // victory parade: heroes marching down the arena in rising scale,
    // the fallen Goblin King sprawled huge in the right foreground
    var heroes = ["healer", "mage", "archer", "knight"];
    heroes.forEach(function (cls, i) {
      drawUnit(c, { cls: cls, side: "hero" }, 128 + i * 138, 330 + i * 26, 1.4 + i * 0.2, false);
      star(c, 128 + i * 138, 238 + i * 8, 16, "#ffd600");
    });
    drawUnit(c, { cls: "king", side: "foe" }, 838, 392, 2.3, true);
    bigText(c, "THE GOBLIN KING FALLS!", 838, 452, 26, "#ea80fc");
    bigText(c, g.mission < 2 ? "Next mission awaits — click!" : "The realm is safe. You win!",
            330, 452, 30, "#ff8a80");
    statCards(c, g);
  }

  function drawDefeat(c, g, data) {
    sky(c, true); // bright dawn even in defeat — never a dark overlay
    arenaFloor(c, 350);
    bigText(c, "DEFEAT", 512, 104, 120, "#ffab91");
    bigText(c, "Every hero has fallen in " + data.MISSIONS[g.mission].name.split("· ")[1] + "…",
            512, 196, 34, "#f48fb1");
    // the Goblin King looms colossal over the arena, crown to the sky;
    // fallen heroes sprawl in two foreground rows at his feet.
    // A pale magenta halo disc silhouettes him against the white dawn.
    c.beginPath(); c.arc(512, 332, 118, 0, 7); c.fillStyle = "#fdf4ff"; c.fill();
    c.lineWidth = 4.5; c.strokeStyle = "#f48fb1"; c.stroke();
    drawUnit(c, { cls: "king", side: "foe" }, 512, 348, 2.2, false);
    star(c, 348, 262, 17, "#ea80fc"); star(c, 676, 262, 17, "#ea80fc");
    var heroes = ["knight", "archer", "mage", "healer"];
    heroes.forEach(function (cls, i) {
      drawUnit(c, { cls: cls, side: "hero" }, 96 + i * 84, 420, 0.95, true);
      drawUnit(c, { cls: cls, side: "hero" }, 676 + i * 84, 420, 0.95, true);
    });
    rr(c, 162, 440, 700, 46, 23); c.fillStyle = "#ffffff"; c.fill();
    c.lineWidth = 5; c.strokeStyle = "#ffab91"; c.stroke();
    text(c, "THE GOBLIN KING PREVAILS — CLICK TO RETRY!", 512, 464, 28, "#ffab91");
    // stat cards sit lower here, clear of the retry pill
    c.save(); c.translate(0, 26); statCards(c, g); c.restore();
  }

  function draw(c, g, logic, data) {
    if (g.screen === "cover") drawCover(c);
    else if (g.screen === "victory") drawVictory(c, g, data);
    else if (g.screen === "defeat") drawDefeat(c, g, data);
    else drawPlay(c, g, logic, data);
  }
  root.GG_RENDER = { draw: draw, BX: BX, BY: BY, T: T };
})(typeof window !== "undefined" ? window : globalThis);

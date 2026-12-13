// GILDED GRID TACTICS — unit classes and mission layouts.
// The board is 8 columns by 6 rows. Terrain letters: "." meadow,
// "f" forest (cover), "r" river (blocks movement), "b" bridge,
// "k" keep stone, "s" sand.
(function (root) {
  "use strict";
  var CLASSES = {
    knight: { name: "Knight", glyph: "K", hp: 30, move: 3, range: 1, dmg: 11, heal: 0 },
    archer: { name: "Archer", glyph: "A", hp: 20, move: 3, range: 3, dmg: 9, heal: 0 },
    mage:   { name: "Mage",   glyph: "M", hp: 18, move: 2, range: 3, dmg: 13, heal: 0 },
    healer: { name: "Healer", glyph: "H", hp: 20, move: 3, range: 2, dmg: 4, heal: 12 },
    goblin: { name: "Goblin", glyph: "G", hp: 16, move: 3, range: 1, dmg: 7, heal: 0 },
    brute:  { name: "Brute",  glyph: "B", hp: 30, move: 2, range: 1, dmg: 12, heal: 0 },
    shaman: { name: "Shaman", glyph: "S", hp: 18, move: 2, range: 3, dmg: 10, heal: 0 },
    king:   { name: "Goblin King", glyph: "★", hp: 64, move: 2, range: 2, dmg: 15, heal: 0 }
  };
  var MISSIONS = [
    {
      name: "MISSION 1 · SUNLIT MEADOW",
      goal: "Defeat every goblin!",
      terrain: [
        "..f...f.",
        ".f....f.",
        "....f...",
        "..f.....",
        ".f....f.",
        "....f..."
      ],
      heroes: [["knight",0,1],["knight",0,4],["archer",1,2],["mage",1,3],["healer",0,2]],
      foes: [["goblin",6,1],["goblin",7,2],["goblin",6,4],["shaman",7,4],["goblin",5,3]]
    },
    {
      name: "MISSION 2 · RIVER FORD",
      goal: "Cross the bridge, rout the goblins!",
      terrain: [
        "...r.f..",
        ".f.rb...",
        "...r....",
        "..fr..f.",
        "...rb...",
        ".f.r...."
      ],
      heroes: [["knight",1,2],["knight",0,4],["archer",1,1],["mage",0,3],["healer",1,4]],
      foes: [["goblin",6,2],["brute",5,3],["goblin",7,1],["shaman",6,4],["goblin",5,1],["goblin",7,4]]
    },
    {
      name: "MISSION 3 · BOSS KEEP",
      goal: "Bring down the Goblin King!",
      terrain: [
        "kk....kk",
        "k.f..f.k",
        "...kk...",
        ".f.kk.f.",
        "....f...",
        "s......s"
      ],
      heroes: [["knight",1,4],["knight",6,4],["archer",2,5],["mage",5,5],["healer",4,5]],
      foes: [["king",3,1],["brute",2,2],["brute",5,2],["shaman",1,1],["shaman",6,1],["goblin",4,3]]
    }
  ];
  var api = { CLASSES: CLASSES, MISSIONS: MISSIONS };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.GG_DATA = api;
})(typeof window !== "undefined" ? window : globalThis);

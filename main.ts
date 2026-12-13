// GILDED GRID TACTICS — entry runner.
// Copies the playable game and screenshots into the output directory
// and writes a deterministic dossier describing the entry.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const here = import.meta.dirname;
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function listFiles(dir: string, prefix: string): { path: string; bytes: number }[] {
  const rows: { path: string; bytes: number }[] = [];
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    const rel = prefix ? prefix + "/" + name : name;
    if (statSync(full).isDirectory()) rows.push(...listFiles(full, rel));
    else rows.push({ path: rel, bytes: statSync(full).size });
  }
  return rows;
}

mkdirSync(out, { recursive: true });
for (const part of ["game", "screenshots"]) {
  const src = join(here, part);
  if (existsSync(src)) cpSync(src, join(out, part), { recursive: true });
}
const dossier = {
  title: "GILDED GRID TACTICS",
  genre: "turn-based tactics",
  campaign: "best-turn-based-tactics-game-20261213-1600",
  missions: ["Sunlit Meadow", "River Ford", "Boss Keep"],
  systems: ["move range", "attack range", "healing", "enemy AI", "boss", "victory", "defeat"],
  files: [...listFiles(join(here, "game"), "game"), ...listFiles(join(here, "screenshots"), "screenshots")],
};
writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log("gilded-grid-tactics: wrote game, screenshots and dossier.json to " + out);

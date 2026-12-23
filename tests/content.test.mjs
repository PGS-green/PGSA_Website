import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

const root = new URL("../", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");
// data.js uses import.meta.env, which only Vite defines.
const source = read("src/data.js").replaceAll("import.meta.env.VITE_API_BASE", '""');
const { TEAMS, WORKS } = await import(`data:text/javascript,${encodeURIComponent(source)}`);

test("no square-bracket placeholders remain in the copy", () => {
  const files = readdirSync(new URL("src/", root), { recursive: true }).filter((f) => /\.jsx?$/.test(f));
  for (const f of files) assert.doesNotMatch(read(`src/${f}`), /["'`>\s]\[[A-Z][a-z]+[^\]\n]*\](?=["'`<\s])/, f);
});

test("every project image and team portrait exists", () => {
  const has = (p) => assert.ok(existsSync(new URL(`public/assets/${p}`, root)), p);
  for (const w of WORKS) {
    has(`works/${w.id}/cover.jpg`);
    for (let i = 1; i <= w.images; i += 1) has(`works/${w.id}/${i}.jpg`);
  }
  for (const t of TEAMS) for (const m of t.members) has(`team/${m.img}`);
});

test("the team is split by office", () => {
  assert.deepEqual(TEAMS.map((t) => [t.office, t.members.length]), [["Chennai", 7], ["Trichy", 21]]);
});

import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

const root = new URL("../", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");
const { HOME_ROWS, TEAMS, WORKS } = await import("../src/data.js");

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
  for (const row of HOME_ROWS) for (const [file] of row) has(`home/${file}`);
  for (const t of TEAMS) for (const m of t.members) has(`team/${m.img}`);
});

test("the team is split by office", () => {
  assert.deepEqual(TEAMS.map((t) => [t.office, t.members.length]), [["Chennai", 7], ["Trichy", 21]]);
});

test("vacancies are complete, so a typing slip fails the build instead of the page", () => {
  const vacancies = JSON.parse(read("src/content/vacancies.json"));
  assert.ok(Array.isArray(vacancies));
  for (const v of vacancies) {
    for (const key of ["position", "location"]) assert.ok(v[key]?.trim(), `${key} is missing`);
    assert.ok(["open", "closed"].includes(v.status), `${v.position}: status must be "open" or "closed"`);
    assert.ok(Array.isArray(v.eligibility), `${v.position}: eligibility must be a list`);
  }
});

test("published project images stay web-sized", () => {
  const dir = new URL("public/assets/", root);
  for (const f of readdirSync(dir, { recursive: true }).filter((f) => /^(works|home)\/.*\.jpg$/.test(f)))
    assert.ok(readFileSync(new URL(f, dir)).length < 500_000, `${f} is too large to publish`);
});

test("every browser icon the page links to exists", () => {
  const icons = [...read("index.html").matchAll(/<link rel="(?:icon|apple-touch-icon)"[^>]*href="\/([^"]+)"/g)];
  assert.ok(icons.length >= 3);
  for (const [, file] of icons) assert.ok(existsSync(new URL(`public/${file}`, root)), `${file} is missing`);
});

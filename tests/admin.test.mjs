import assert from "node:assert/strict";
import { describe, before, test } from "node:test";
import { move, nextOrder, slugify, uniqueId } from "../src/admin/helpers.js";
import { BUNDLED_PROJECTS, loadProjects, loadVacancies } from "../src/lib/content.js";
import { ADMIN, as, createDatabase, STRANGER } from "./supabase.mjs";

for (const upgrade of [false, true])
  describe(upgrade ? "database upgraded from August" : "new database", () => {
    let db;
    before(async () => {
      db = await createDatabase({ upgrade });
      await db.exec(`
        insert into projects (id, name, visible) values ('hidden', 'Hidden', false);
        insert into vacancies (position, location, status) values ('Open role', 'Trichy', 'open'), ('Closed role', 'Trichy', 'closed');
        insert into storage.objects (bucket_id, name) values ('project-images', 'a.jpg');
      `);
    });

    const count = async (user, from) => (await as(db, user, `select * from ${from}`)).rows.length;

    test("the database starts with the projects already on the website", async () => {
      const { rows } = await as(db, null, "select * from projects order by sort_order");
      assert.deepEqual(rows, BUNDLED_PROJECTS);
    });

    test("only admins see hidden projects and closed vacancies", async () => {
      for (const user of [null, STRANGER]) {
        assert.equal(await count(user, "projects where id = 'hidden'"), 0);
        assert.equal(await count(user, "vacancies"), 1);
      }
      assert.equal(await count(ADMIN, "projects where id = 'hidden'"), 1);
      assert.equal(await count(ADMIN, "vacancies"), 2);
    });

    test("visitors and signed-in strangers cannot change anything", async () => {
      const writes = [
        "insert into projects (id, name) values ('x', 'X') returning id",
        "update projects set name = 'X' returning id",
        "delete from projects returning id",
        "insert into vacancies (position, location) values ('X', 'X') returning id",
        "update vacancies set status = 'open' returning id",
        "delete from vacancies returning id",
        "insert into storage.objects (bucket_id, name) values ('project-images', 'x.jpg') returning id",
        "update storage.objects set name = 'x' returning id",
        "delete from storage.objects returning id",
        `insert into admins values ('${STRANGER}') returning user_id`,
        "select user_id from admins",
      ];
      for (const user of [null, STRANGER])
        for (const sql of writes) {
          const changed = await as(db, user, sql).then((r) => r.rows.length, () => 0);
          assert.equal(changed, 0, `${user ? "stranger" : "visitor"}: ${sql}`);
        }
      assert.equal(await count(ADMIN, "projects"), BUNDLED_PROJECTS.length + 1);
    });

    test("admins can add, edit and delete, but not appoint other admins", async () => {
      for (const sql of [
        "insert into projects (id, name) values ('temp', 'Temp') returning id",
        "update projects set name = 'Renamed' where id = 'temp' returning id",
        "delete from projects where id = 'temp' returning id",
        "insert into storage.objects (bucket_id, name) values ('project-images', 'b.jpg') returning id",
        "delete from storage.objects where name = 'b.jpg' returning id",
      ])
        assert.equal((await as(db, ADMIN, sql)).rows.length, 1, sql);
      await assert.rejects(as(db, ADMIN, `insert into admins values ('${STRANGER}')`), /permission denied/);
      await assert.rejects(
        as(db, ADMIN, "insert into storage.objects (bucket_id, name) values ('other', 'x')"),
        /row-level security/
      );
    });

    test("upgrading keeps the August projects as a private backup", async () => {
      if (!upgrade) return;
      assert.equal((await db.query("select * from projects_old")).rows.length, 4);
      for (const user of [null, STRANGER, ADMIN])
        for (const table of ["projects_old", "admins_old"])
          await assert.rejects(as(db, user, `select * from ${table}`), /permission denied/);
    });
  });

const online = (body, ok = true) => ({ url: "https://db.test", key: "k", get: async () => ({ ok, status: ok ? 200 : 500, json: async () => body }) });

test("projects fall back to the built-in list when the database is unreachable", async () => {
  assert.equal(await loadProjects(online(null, false)), BUNDLED_PROJECTS);
  assert.equal(await loadProjects({ ...online([]), get: async () => { throw new Error("offline"); } }), BUNDLED_PROJECTS);
  const rows = [{ id: "a", images: ["1.jpg"] }, { id: "no-photo", images: [] }];
  assert.deepEqual(await loadProjects(online(rows)), [rows[0]]);
});

test("a failed vacancy check is reported, not shown as no openings", async () => {
  await assert.rejects(loadVacancies(online(null, false)));
  assert.deepEqual(await loadVacancies(online([])), []);
});

test("admin helpers", () => {
  assert.equal(slugify("  Dr. Inbanésan’s Résidence! "), "dr-inbanesan-s-residence");
  assert.equal(uniqueId("Hotel", ["hotel", "hotel-2"]), "hotel-3");
  assert.equal(uniqueId("கோயில்", []), "project");
  assert.deepEqual(move([1, 2, 3], 0, 1), [2, 1, 3]);
  assert.deepEqual(move([1, 2], 1, 1), [1, 2]);
  assert.equal(nextOrder([]), 0);
  assert.equal(nextOrder([{ sort_order: 4 }, { sort_order: 1 }]), 5);
});

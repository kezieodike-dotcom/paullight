import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { allProjects } from "./projects";

test("every project exposes complete portfolio metadata", () => {
  assert.ok(allProjects.length >= 14);

  for (const project of allProjects) {
    assert.match(project.image, /^\/projects\/.+\.(webp|png|jpg)$/);
    assert.ok(project.imageAlt.length >= 12);
    assert.ok(project.description.length >= 40);
    assert.ok(project.role.length > 0);
    assert.ok(project.url || project.visibility !== "public");
    assert.notEqual(project.url, "#");
  }
});

test("featured and archive projects form one unique catalog", () => {
  assert.equal(new Set(allProjects.map(({ slug }) => slug)).size, allProjects.length);
  assert.equal(allProjects.filter(({ featured }) => featured).length, 6);
});

test("public project URLs are valid and every image is local", () => {
  for (const project of allProjects) {
    if (project.url) {
      const parsed = new URL(project.url);
      assert.equal(parsed.protocol, "https:");
    }

    const publicPath = fileURLToPath(
      new URL(`../../public${project.image}`, import.meta.url),
    );
    assert.ok(existsSync(publicPath), `${project.name} is missing ${project.image}`);
  }
});

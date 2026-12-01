import assert from "node:assert/strict";
import { test } from "node:test";

import { getNavigationSections } from "./navigation";

function titles(visibility: Parameters<typeof getNavigationSections>[0]) {
  return getNavigationSections(visibility).map((section) => section.title);
}

test("signed out: no Studio section", () => {
  const sections = titles({ isAuthenticated: false, isOperator: false });
  assert.deepEqual(sections, ["Overview", "Discover"]);
});

test("signed in as a learner: still no Studio section", () => {
  // The bug this fixes: authentication alone used to reveal the Studio.
  const sections = titles({ isAuthenticated: true, isOperator: false });
  assert.deepEqual(sections, ["Overview", "Discover"]);
});

test("operator: Studio appears with an overview entry first", () => {
  const sections = getNavigationSections({ isAuthenticated: true, isOperator: true });
  const studio = sections.find((section) => section.title === "Studio");
  assert.ok(studio, "operator must see the Studio section");
  assert.equal(studio.items[0]?.href, "/studio/overview");
  assert.deepEqual(
    studio.items.map((item) => item.name),
    ["Overview", "Course Studio", "Project Studio"],
  );
});

test("operator flag alone never reveals the Studio without auth", () => {
  const sections = titles({ isAuthenticated: false, isOperator: true });
  assert.deepEqual(sections, ["Overview", "Discover"]);
});

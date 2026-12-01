import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  cohortsForCourse,
  formatCohortSpine,
  formatCohortStart,
  getNextCohort,
  type Cohort,
} from "./cohorts";

const NOW = Date.parse("2026-03-01T00:00:00Z");

const soon: Cohort = {
  id: "c-usability-mar",
  courseId: "policy-a",
  startsAt: "2026-03-12",
  endsAt: "2026-04-20",
  capacity: 8,
  language: "English",
};

const later: Cohort = {
  id: "c-usability-jun",
  courseId: "policy-a",
  startsAt: "2026-06-01",
  capacity: 12,
};

const finished: Cohort = {
  id: "c-usability-jan",
  courseId: "policy-a",
  startsAt: "2026-01-10",
  endsAt: "2026-02-20",
};

describe("cohortsForCourse", () => {
  it("returns only that course's cohorts, earliest first", () => {
    const all = [later, soon, { ...soon, id: "other", courseId: "policy-b" }];
    assert.deepEqual(
      cohortsForCourse("policy-a", all).map((c) => c.id),
      [soon.id, later.id],
    );
  });

  it("returns nothing for a course without cohorts", () => {
    assert.deepEqual(cohortsForCourse("policy-z", [soon]), []);
  });
});

describe("getNextCohort", () => {
  it("skips cohorts that have already ended", () => {
    assert.equal(getNextCohort("policy-a", [finished, soon, later], NOW)?.id, soon.id);
  });

  it("ignores cohorts for other courses", () => {
    assert.equal(getNextCohort("policy-a", [{ ...soon, courseId: "policy-b" }], NOW), null);
  });

  it("keeps a cohort that is running right now", () => {
    const running = { id: "running", courseId: "policy-a", startsAt: "2026-02-25", endsAt: "2026-04-01" };
    assert.equal(getNextCohort("policy-a", [running], NOW)?.id, "running");
  });

  it("returns null when there is nothing upcoming", () => {
    assert.equal(getNextCohort("policy-a", [finished], NOW), null);
  });
});

describe("formatCohortStart", () => {
  it("omits the year when it is this year", () => {
    assert.equal(formatCohortStart(soon, NOW), "12 Mar");
  });

  it("includes the year when it is not", () => {
    assert.equal(formatCohortStart({ ...soon, startsAt: "2027-03-12" }, NOW), "12 Mar 2027");
  });

  it("returns empty for an unparseable date rather than printing Invalid Date", () => {
    assert.equal(formatCohortStart({ ...soon, startsAt: "not a date" }, NOW), "");
  });
});

describe("formatCohortSpine", () => {
  it("names the cohort, its places and its language", () => {
    assert.equal(formatCohortSpine(soon, NOW), "Cohort 12 Mar · 8 places · English");
  });

  it("says 'places', never 'left': capacity is configured, not computed", () => {
    assert.match(formatCohortSpine(soon, NOW), /8 places/);
    assert.doesNotMatch(formatCohortSpine(soon, NOW), /left|remaining/);
  });

  it("drops the parts a cohort does not have", () => {
    assert.equal(formatCohortSpine({ ...later }, NOW), "Cohort 1 Jun · 12 places");
    assert.equal(
      formatCohortSpine({ id: "x", courseId: "y", startsAt: "2026-03-12" }, NOW),
      "Cohort 12 Mar",
    );
  });
});

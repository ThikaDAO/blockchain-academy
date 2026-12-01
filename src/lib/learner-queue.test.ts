import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { getLearnerQueueEntries } from "./learner-queue";

const modules = [
  { sltHash: "hash-a", moduleCode: "101", title: "Foundations" },
  { sltHash: "hash-b", moduleCode: "102", title: "Applied" },
];

describe("getLearnerQueueEntries", () => {
  it("surfaces a revision as an action, linked to the assignment", () => {
    const [entry] = getLearnerQueueEntries(
      "policy",
      [{ sltHash: "hash-a", status: "REFUSED" }],
      modules,
    );
    assert.equal(entry?.tone, "action");
    assert.match(entry?.title ?? "", /revisions requested/);
    assert.equal(entry?.href, "/course/policy/101/assignment");
  });

  it("surfaces a claimable credential as an action", () => {
    const [entry] = getLearnerQueueEntries(
      "policy",
      [{ sltHash: "hash-b", status: "ACCEPTED" }],
      modules,
    );
    assert.equal(entry?.tone, "action");
    assert.match(entry?.title ?? "", /credential ready/);
  });

  it("surfaces a submission as waiting, not as work for the learner", () => {
    const [entry] = getLearnerQueueEntries(
      "policy",
      [{ sltHash: "hash-a", status: "SUBMITTED" }],
      modules,
    );
    assert.equal(entry?.tone, "waiting");
    assert.equal(entry?.href, "/course/policy/101");
  });

  it("ignores modules with nothing started and unknown statuses", () => {
    const entries = getLearnerQueueEntries(
      "policy",
      [
        { sltHash: "hash-a", status: "DRAFT" },
        { sltHash: "hash-b", status: "SOMETHING_ELSE" },
      ],
      modules,
    );
    assert.deepEqual(entries, []);
  });

  it("falls back to the course page when the module is unknown", () => {
    const [entry] = getLearnerQueueEntries(
      "policy",
      [{ sltHash: "missing", status: "ACCEPTED" }],
      modules,
    );
    assert.equal(entry?.href, "/course/policy/assignment");
  });

  it("keeps one entry per commitment", () => {
    const entries = getLearnerQueueEntries(
      "policy",
      [
        { sltHash: "hash-a", status: "REFUSED" },
        { sltHash: "hash-b", status: "ACCEPTED" },
      ],
      modules,
    );
    assert.equal(entries.length, 2);
  });
});

import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { computeScrollProgress } from "./scroll-progress";

describe("computeScrollProgress", () => {
  it("is 0 at the top and 1 at the bottom", () => {
    assert.equal(computeScrollProgress(0, 3000, 800), 0);
    assert.equal(computeScrollProgress(2200, 3000, 800), 1);
  });

  it("is proportional in between", () => {
    assert.equal(computeScrollProgress(1100, 3000, 800), 0.5);
  });

  it("treats an unscrollable page as fully read, not as a divide by zero", () => {
    assert.equal(computeScrollProgress(0, 800, 800), 1);
    assert.equal(computeScrollProgress(0, 500, 800), 1);
  });

  it("clamps overscroll and nonsense instead of returning out-of-range values", () => {
    assert.equal(computeScrollProgress(5000, 3000, 800), 1);
    assert.equal(computeScrollProgress(-50, 3000, 800), 0);
    assert.equal(computeScrollProgress(Number.NaN, 3000, 800), 0);
  });
});

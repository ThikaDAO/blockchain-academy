import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  computeScreenPosition,
  computeScrollProgress,
} from "./scroll-progress";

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

describe("computeScreenPosition", () => {
  it("starts at 1 of n, never 0 of n", () => {
    assert.deepEqual(computeScreenPosition(0, 3000, 800), {
      screen: 1,
      screens: 4,
    });
  });

  it("advances one screen per viewport of scrolling", () => {
    assert.equal(computeScreenPosition(800, 3000, 800).screen, 2);
    assert.equal(computeScreenPosition(1600, 3000, 800).screen, 3);
  });

  it("reports the last screen at the bottom, not the second to last", () => {
    assert.deepEqual(computeScreenPosition(2200, 3000, 800), {
      screen: 4,
      screens: 4,
    });
    assert.deepEqual(computeScreenPosition(99999, 3000, 800), {
      screen: 4,
      screens: 4,
    });
  });

  it("is 1 of 1 when the page does not scroll", () => {
    assert.deepEqual(computeScreenPosition(0, 700, 800), {
      screen: 1,
      screens: 1,
    });
    assert.deepEqual(computeScreenPosition(0, 800, 0), {
      screen: 1,
      screens: 1,
    });
  });
});

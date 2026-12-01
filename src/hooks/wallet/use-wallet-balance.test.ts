import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { formatAda, formatQuantity } from "./use-wallet-balance";

describe("formatAda", () => {
  it("splits lovelace into ADA without floating point", () => {
    assert.equal(formatAda(BigInt(1_000_000)), "1.00");
    assert.equal(formatAda(BigInt(1_234_560_000)), "1,234.56");
  });

  it("keeps the fraction, including trailing zeroes", () => {
    assert.equal(formatAda(BigInt(1_000_001)), "1.00");
    assert.equal(formatAda(BigInt(1_500_000)), "1.50");
    assert.equal(formatAda(BigInt(1_999_999)), "1.99");
  });

  it("ignores sub-decimal dust rather than rounding it up", () => {
    assert.equal(formatAda(BigInt(999_999)), "0.99");
    assert.equal(formatAda(BigInt(1)), "0.00");
    assert.equal(formatAda(BigInt(0)), "0.00");
  });

  it("can drop the fraction entirely", () => {
    assert.equal(formatAda(BigInt(1_500_000), 0), "1");
    assert.equal(formatAda(BigInt(2_000_000), 0), "2");
  });

  it("handles a balance large enough to matter for a treasury", () => {
    assert.equal(formatAda(BigInt(45_000_000_000_000)), "45,000,000.00");
  });
});

describe("formatQuantity", () => {
  it("leaves short quantities alone", () => {
    assert.equal(formatQuantity(BigInt(1)), "1");
    assert.equal(formatQuantity(BigInt(250)), "250");
    assert.equal(formatQuantity(BigInt(12_345)), "12,345");
  });

  it("shortens long quantities instead of widening the row", () => {
    assert.equal(formatQuantity(BigInt("1000000")), "1000…000");
  });
});

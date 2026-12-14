import { test } from "node:test";
import assert from "node:assert/strict";
import { validateItem } from "../src/utils/validation.js";
import { dateInDays } from "../src/utils/dateUtils.js";

const good = { name: "Milk", quantity: 2, expiry: dateInDays(5) };

test("a valid item has no errors", () => {
  assert.deepEqual(validateItem(good), {});
});

test("empty or too long name is rejected", () => {
  assert.ok(validateItem({ ...good, name: "   " }).name);
  assert.ok(validateItem({ ...good, name: "x".repeat(41) }).name);
});

test("quantity must be a whole number from 1 to 999", () => {
  for (const q of [0, -1, 1.5, 1000, "abc", ""]) {
    assert.ok(validateItem({ ...good, quantity: q }).quantity, `quantity ${q} should be rejected`);
  }
  assert.equal(validateItem({ ...good, quantity: "12" }).quantity, undefined);
});

test("missing or unrealistic dates are rejected", () => {
  assert.ok(validateItem({ ...good, expiry: "" }).expiry);
  assert.ok(validateItem({ ...good, expiry: "1999-01-01" }).expiry);
  assert.ok(validateItem({ ...good, expiry: "2999-01-01" }).expiry);
  assert.ok(validateItem({ ...good, expiry: "not-a-date" }).expiry);
});

test("an already expired recent date is allowed (user may log expired food)", () => {
  assert.deepEqual(validateItem({ ...good, expiry: dateInDays(-2) }), {});
});

test("duplicates are rejected, but editing the same item is fine", () => {
  const existing = [{ id: 1, name: "milk", quantity: 1, expiry: good.expiry }];
  assert.ok(validateItem(good, existing).name);
  assert.deepEqual(validateItem(good, existing, 1), {});
});

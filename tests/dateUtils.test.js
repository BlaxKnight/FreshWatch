import { test } from "node:test";
import assert from "node:assert/strict";
import { daysUntil, getStatus, describeDays, dateInDays } from "../src/utils/dateUtils.js";

test("daysUntil: today is 0, tomorrow is 1, yesterday is -1", () => {
  assert.equal(daysUntil(dateInDays(0)), 0);
  assert.equal(daysUntil(dateInDays(1)), 1);
  assert.equal(daysUntil(dateInDays(-1)), -1);
});

test("getStatus: expired / soon / fresh with the default 3-day window", () => {
  assert.equal(getStatus(dateInDays(-1)), "expired");
  assert.equal(getStatus(dateInDays(0)), "soon");
  assert.equal(getStatus(dateInDays(3)), "soon");
  assert.equal(getStatus(dateInDays(4)), "fresh");
});

test("getStatus: respects a custom warning window", () => {
  assert.equal(getStatus(dateInDays(5), 7), "soon");
  assert.equal(getStatus(dateInDays(5), 3), "fresh");
  assert.equal(getStatus(dateInDays(1), 1), "soon");
});

test("describeDays: readable text", () => {
  assert.equal(describeDays(dateInDays(0)), "Expires today");
  assert.equal(describeDays(dateInDays(1)), "Expires tomorrow");
  assert.equal(describeDays(dateInDays(6)), "6 days left");
  assert.equal(describeDays(dateInDays(-1)), "Expired 1 day ago");
  assert.equal(describeDays(dateInDays(-4)), "Expired 4 days ago");
});

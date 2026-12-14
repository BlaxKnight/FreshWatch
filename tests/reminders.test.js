import { test } from "node:test";
import assert from "node:assert/strict";
import { buildReminder } from "../src/utils/reminders.js";
import { dateInDays } from "../src/utils/dateUtils.js";

const item = (name, days) => ({ id: name, name, quantity: 1, expiry: dateInDays(days), category: "Other" });

test("no reminder when everything is fresh or the list is empty", () => {
  assert.equal(buildReminder([]), null);
  assert.equal(buildReminder([item("Rice", 30)]), null);
});

test("counts expired and expiring items and lists the most urgent first", () => {
  const r = buildReminder([item("Cheese", 10), item("Milk", 1), item("Chicken", -2), item("Yogurt", 3), item("Eggs", 2)]);
  assert.equal(r.expired, 1);
  assert.equal(r.soon, 3);
  assert.deepEqual(r.names, ["Chicken", "Milk", "Eggs"]);
});

test("respects the warning period", () => {
  assert.equal(buildReminder([item("Cheese", 6)], 3), null);
  assert.equal(buildReminder([item("Cheese", 6)], 7).soon, 1);
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { createBackup, parseBackup } from "../src/utils/backup.js";

const items = [{ id: 1, name: "Milk", quantity: 2, expiry: "2030-01-05", category: "Dairy" }];
const history = [{ id: 2, name: "Eggs", outcome: "used", date: "2030-01-02" }];

test("export then import returns the same data", () => {
  const result = parseBackup(createBackup(items, history, { warnDays: 5 }));
  assert.deepEqual(result.items, items);
  assert.deepEqual(result.history, history);
  assert.equal(result.settings.warnDays, 5);
});

test("invalid JSON is rejected with a clear message", () => {
  assert.throws(() => parseBackup("{ not json"), /not valid JSON/);
});

test("a file from another app is rejected", () => {
  assert.throws(() => parseBackup(JSON.stringify({ hello: "world" })), /not a FreshWatch backup/);
});

test("a broken item is rejected and its position is reported", () => {
  const bad = JSON.stringify({ app: "FreshWatch", items: [{ name: "", quantity: 1, expiry: "2030-01-01" }], history: [] });
  assert.throws(() => parseBackup(bad), /Item number 1/);
});

test("unknown category becomes Other; bad warnDays falls back to 3", () => {
  const data = JSON.stringify({
    app: "FreshWatch",
    items: [{ id: 1, name: "Tea", quantity: 1, expiry: "2030-01-01", category: "Weird" }],
    history: [],
    settings: { warnDays: 99 },
  });
  const result = parseBackup(data);
  assert.equal(result.items[0].category, "Other");
  assert.equal(result.settings.warnDays, 3);
});

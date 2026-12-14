import { CATEGORIES } from "./categories.js";

const DATE = /^\d{4}-\d{2}-\d{2}$/;

function fail(code, message, n) {
  const error = new Error(message);
  error.code = code; // e.g. "notBackup"; the UI shows t("imp." + code)
  error.n = n;
  throw error;
}

export function createBackup(items, history, settings) {
  return JSON.stringify(
    { app: "FreshWatch", version: 1, exportedAt: new Date().toISOString(), items, history, settings },
    null,
    2
  );
}

// Reads and checks a backup file. Throws an Error with a readable message if anything is wrong.
export function parseBackup(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    fail("json", "The file is not valid JSON.");
  }
  if (!data || data.app !== "FreshWatch") fail("notBackup", "This is not a FreshWatch backup file.");
  if (!Array.isArray(data.items) || !Array.isArray(data.history)) {
    fail("missingLists", "The backup is missing its items or history list.");
  }

  const items = data.items.map((it, n) => {
    const ok =
      it && typeof it.name === "string" && it.name.trim() &&
      Number.isInteger(it.quantity) && it.quantity >= 1 &&
      typeof it.expiry === "string" && DATE.test(it.expiry);
    if (!ok) fail("badItem", `Item number ${n + 1} in the backup is invalid.`, n + 1);
    return {
      id: typeof it.id === "number" ? it.id : Date.now() + n,
      name: it.name.trim(),
      quantity: it.quantity,
      expiry: it.expiry,
      category: CATEGORIES.includes(it.category) ? it.category : "Other",
    };
  });

  const history = data.history.map((h, n) => {
    const ok = h && typeof h.name === "string" && (h.outcome === "used" || h.outcome === "thrown") &&
      typeof h.date === "string" && DATE.test(h.date);
    if (!ok) fail("badHistory", `History entry number ${n + 1} in the backup is invalid.`, n + 1);
    return { id: typeof h.id === "number" ? h.id : Date.now() + 1000 + n, name: h.name, outcome: h.outcome, date: h.date };
  });

  const w = data.settings && data.settings.warnDays;
  const warnDays = Number.isInteger(w) && w >= 1 && w <= 14 ? w : 3;
  return { items, history, settings: { warnDays } };
}

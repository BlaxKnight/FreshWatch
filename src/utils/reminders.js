import { getStatus, daysUntil } from "./dateUtils.js";

// Works out what a reminder should say. Returns null when nothing needs attention.
export function buildReminder(items, warnDays = 3) {
  const urgent = items
    .filter((i) => getStatus(i.expiry, warnDays) !== "fresh")
    .sort((a, b) => daysUntil(a.expiry) - daysUntil(b.expiry));
  if (urgent.length === 0) return null;
  return {
    expired: urgent.filter((i) => getStatus(i.expiry, warnDays) === "expired").length,
    soon: urgent.filter((i) => getStatus(i.expiry, warnDays) === "soon").length,
    names: urgent.slice(0, 3).map((i) => i.name),
  };
}

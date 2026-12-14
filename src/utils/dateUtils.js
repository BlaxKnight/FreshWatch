import en from "../i18n/en.js";
import { makeT } from "../i18n/translate.js";

const DAY = 24 * 60 * 60 * 1000;
const defaultT = makeT(en);

// Days from today until the given date (YYYY-MM-DD). Negative = already expired.
export function daysUntil(dateString) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateString + "T00:00:00");
  return Math.round((target - today) / DAY);
}

// "fresh" | "soon" | "expired". warnDays = how many days before expiry an item counts as "soon".
export function getStatus(dateString, warnDays = 3) {
  const days = daysUntil(dateString);
  if (days < 0) return "expired";
  if (days <= warnDays) return "soon";
  return "fresh";
}

// Human-readable time left. Pass a translate function t to get another language.
export function describeDays(dateString, t = defaultT) {
  const days = daysUntil(dateString);
  if (days === -1) return t("date.expired1");
  if (days < -1) return t("date.expiredN", { n: Math.abs(days) });
  if (days === 0) return t("date.today");
  if (days === 1) return t("date.tomorrow");
  return t("date.left", { n: days });
}

// Today + n days as YYYY-MM-DD (local time)
export function dateInDays(n) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  const pad = (x) => String(x).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

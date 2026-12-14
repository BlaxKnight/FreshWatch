import { dateInDays } from "./dateUtils.js";

export function getSampleItems() {
  const base = Date.now();
  return [
    { id: base + 1, name: "Milk", quantity: 1, expiry: dateInDays(1), category: "Dairy" },
    { id: base + 2, name: "Yogurt", quantity: 4, expiry: dateInDays(2), category: "Dairy" },
    { id: base + 3, name: "Chicken", quantity: 1, expiry: dateInDays(-1), category: "Meat & fish" },
    { id: base + 4, name: "Cheese", quantity: 1, expiry: dateInDays(12), category: "Dairy" },
    { id: base + 5, name: "Eggs", quantity: 10, expiry: dateInDays(9), category: "Other" },
  ];
}

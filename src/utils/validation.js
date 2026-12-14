// Validates the add/edit form. Returns an object of error message keys (empty = valid).
// The form translates each key with t(key).
export function validateItem({ name, quantity, expiry }, existing = [], editingId = null) {
  const errors = {};
  const trimmed = (name || "").trim();

  if (!trimmed) errors.name = "err.nameRequired";
  else if (trimmed.length > 40) errors.name = "err.nameLong";

  const q = Number(quantity);
  if (!Number.isInteger(q) || q < 1 || q > 999) {
    errors.quantity = "err.quantity";
  }

  if (!expiry) {
    errors.expiry = "err.dateRequired";
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(expiry) || Number.isNaN(Date.parse(expiry + "T00:00:00"))) {
    errors.expiry = "err.dateInvalid";
  } else {
    const year = Number(expiry.slice(0, 4));
    const now = new Date().getFullYear();
    if (year < now - 1 || year > now + 10) errors.expiry = "err.dateRealistic";
  }

  if (!errors.name && !errors.expiry) {
    const duplicate = existing.some(
      (i) => i.id !== editingId && i.name.toLowerCase() === trimmed.toLowerCase() && i.expiry === expiry
    );
    if (duplicate) errors.name = "err.duplicate";
  }
  return errors;
}

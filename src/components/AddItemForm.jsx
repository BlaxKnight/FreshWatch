import { useState } from "react";
import { CATEGORIES } from "../utils/categories.js";
import { PRESETS } from "../utils/presets.js";
import { validateItem } from "../utils/validation.js";
import { dateInDays } from "../utils/dateUtils.js";
import { useT } from "../i18n/index.jsx";

const QUICK_DATES = [["form.d3", 3], ["form.w1", 7], ["form.w2", 14], ["form.m1", 30]];

export default function AddItemForm({ initial, existingItems, onSubmit, onCancel, onDelete }) {
  const t = useT();
  const editing = Boolean(initial);
  const [name, setName] = useState(initial?.name ?? "");
  const [quantity, setQuantity] = useState(initial?.quantity ?? 1);
  const [expiry, setExpiry] = useState(initial?.expiry ?? "");
  const [category, setCategory] = useState(initial?.category ?? "Other");
  const [errors, setErrors] = useState({});

  const applyPreset = (preset) => {
    setName(t(`preset.${preset.key}`));
    setCategory(preset.category);
    setExpiry(dateInDays(preset.days));
    setErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validateItem({ name, quantity, expiry }, existingItems, initial?.id ?? null);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    onSubmit({ name: name.trim(), quantity: Number(quantity), expiry, category });
  };

  return (
    <form className="add-form" onSubmit={handleSubmit} noValidate>
      {!editing && (
        <div className="presets">
          <span className="presets-title">{t("form.common")}</span>
          <div className="chips">
            {PRESETS.map((p) => (
              <button type="button" key={p.key} className="chip" onClick={() => applyPreset(p)}>{t(`preset.${p.key}`)}</button>
            ))}
          </div>
        </div>
      )}
      <label>
        {t("form.name")}
        <input type="text" value={name} placeholder={t("form.namePh")} aria-invalid={Boolean(errors.name)}
          onChange={(e) => setName(e.target.value)} />
        {errors.name && <span className="field-error" role="alert">{t(errors.name)}</span>}
      </label>
      <label>
        {t("form.category")}
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES.map((c) => <option key={c} value={c}>{t(`cat.${c}`)}</option>)}
        </select>
      </label>
      <label>
        {t("form.quantity")}
        <input type="number" value={quantity} aria-invalid={Boolean(errors.quantity)}
          onChange={(e) => setQuantity(e.target.value)} />
        {errors.quantity && <span className="field-error" role="alert">{t(errors.quantity)}</span>}
      </label>
      <label>
        {t("form.expiry")}
        <input type="date" value={expiry} aria-invalid={Boolean(errors.expiry)}
          onChange={(e) => setExpiry(e.target.value)} />
        {errors.expiry && <span className="field-error" role="alert">{t(errors.expiry)}</span>}
      </label>
      <div className="quick-dates">
        <span>{t("form.quick")}</span>
        {QUICK_DATES.map(([label, days]) => (
          <button type="button" key={days} className="chip" onClick={() => setExpiry(dateInDays(days))}>{t(label)}</button>
        ))}
      </div>
      <div className="form-actions">
        <button type="submit" className="primary">{editing ? t("form.save") : t("form.add")}</button>
        {editing && <button type="button" className="secondary" onClick={onCancel}>{t("common.cancel")}</button>}
        {editing && <button type="button" className="link-danger" onClick={onDelete}>{t("form.delete")}</button>}
      </div>
    </form>
  );
}

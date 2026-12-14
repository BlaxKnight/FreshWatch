import { getStatus, describeDays } from "../utils/dateUtils.js";
import { CATEGORY_ICONS } from "../utils/categories.js";
import { useT } from "../i18n/index.jsx";

export default function ItemCard({ item, warnDays, onRemove, onEdit }) {
  const t = useT();
  const status = getStatus(item.expiry, warnDays);
  const outcome = status === "expired" ? "thrown" : "used";

  return (
    <li className={`item ${status}`}>
      <span className="item-icon" aria-hidden="true">{CATEGORY_ICONS[item.category] || "🧺"}</span>
      <div className="item-info">
        <strong>{item.name}</strong>
        <span>{t(`cat.${item.category}`)} · {t("card.qty", { n: item.quantity })} · <bdi>{item.expiry}</bdi></span>
      </div>
      <span className="item-status">{describeDays(item.expiry, t)}</span>
      <div className="item-actions">
        <button className="remove" onClick={() => onEdit(item)}>{t("card.edit")}</button>
        <button className="remove" onClick={() => onRemove(item, outcome)}>
          {outcome === "thrown" ? t("card.thrown") : t("card.used")}
        </button>
      </div>
    </li>
  );
}

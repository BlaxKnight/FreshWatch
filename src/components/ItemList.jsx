import ItemCard from "./ItemCard.jsx";
import { useT } from "../i18n/index.jsx";

export default function ItemList({ items, warnDays, onRemove, onEdit }) {
  const t = useT();
  if (items.length === 0) return <p className="empty">{t("fridge.none")}</p>;
  return (
    <ul className="item-list">
      {items.map((item) => (
        <ItemCard key={item.id} item={item} warnDays={warnDays} onRemove={onRemove} onEdit={onEdit} />
      ))}
    </ul>
  );
}

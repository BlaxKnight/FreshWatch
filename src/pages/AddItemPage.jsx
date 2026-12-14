import AddItemForm from "../components/AddItemForm.jsx";
import { useT } from "../i18n/index.jsx";

export default function AddItemPage({ editingItem, items, onSubmit, onCancel, onDelete }) {
  const t = useT();
  return (
    <section>
      <h2>{editingItem ? t("form.editTitle") : t("form.addTitle")}</h2>
      <p className="subtitle">{t("form.sub")}</p>
      <AddItemForm key={editingItem ? editingItem.id : "new"} initial={editingItem} existingItems={items}
        onSubmit={onSubmit} onCancel={onCancel} onDelete={onDelete} />
    </section>
  );
}

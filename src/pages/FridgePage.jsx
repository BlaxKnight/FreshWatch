import { useState } from "react";
import FilterBar from "../components/FilterBar.jsx";
import ItemList from "../components/ItemList.jsx";
import { getStatus } from "../utils/dateUtils.js";
import { useT } from "../i18n/index.jsx";

export default function FridgePage({ items, warnDays, onRemove, onEdit }) {
  const t = useT();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const statusOf = (i) => getStatus(i.expiry, warnDays);
  const counts = {
    all: items.length,
    fresh: items.filter((i) => statusOf(i) === "fresh").length,
    soon: items.filter((i) => statusOf(i) === "soon").length,
    expired: items.filter((i) => statusOf(i) === "expired").length,
  };

  const visibleItems = items
    .filter((i) => filter === "all" || statusOf(i) === filter)
    .filter((i) => category === "all" || i.category === category)
    .filter((i) => i.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => a.expiry.localeCompare(b.expiry));

  return (
    <section>
      <h2>{t("fridge.title")}</h2>
      <FilterBar filter={filter} onFilterChange={setFilter} search={search} onSearchChange={setSearch}
        category={category} onCategoryChange={setCategory} counts={counts} />
      <ItemList items={visibleItems} warnDays={warnDays} onRemove={onRemove} onEdit={onEdit} />
    </section>
  );
}

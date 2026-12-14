import { CATEGORIES } from "../utils/categories.js";
import { useT } from "../i18n/index.jsx";

const FILTERS = [["all", "fridge.all"], ["fresh", "fridge.fresh"], ["soon", "fridge.soon"], ["expired", "fridge.expired"]];

export default function FilterBar({ filter, onFilterChange, search, onSearchChange, category, onCategoryChange, counts }) {
  const t = useT();
  return (
    <div className="filter-bar">
      <div className="filters">
        {FILTERS.map(([key, label]) => (
          <button key={key} className={filter === key ? "chip active" : "chip"} onClick={() => onFilterChange(key)}>
            {t(label)} ({counts[key]})
          </button>
        ))}
      </div>
      <div className="filter-inputs">
        <select value={category} onChange={(e) => onCategoryChange(e.target.value)} aria-label={t("fridge.category")}>
          <option value="all">{t("fridge.allCats")}</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{t(`cat.${c}`)}</option>)}
        </select>
        <input type="search" placeholder={t("fridge.search")} value={search}
          onChange={(e) => onSearchChange(e.target.value)} aria-label={t("fridge.search")} />
      </div>
    </div>
  );
}

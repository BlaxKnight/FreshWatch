import { icons } from "./Icons.jsx";
import { useT } from "../i18n/index.jsx";

const PAGES = ["dashboard", "fridge", "add", "history", "settings"];

export default function Navbar({ page, onNavigate }) {
  const t = useT();
  return (
    <>
      <nav className="navbar">
        <span className="logo">FreshWatch</span>
        <div className="nav-links">
          {PAGES.map((key) => (
            <button key={key} className={page === key ? "nav-link active" : "nav-link"}
              aria-current={page === key ? "page" : undefined} onClick={() => onNavigate(key)}>
              {t(`nav.${key}`)}
            </button>
          ))}
        </div>
      </nav>
      {/* On phones the same pages appear as a bottom tab bar */}
      <nav className="tabbar" aria-label="Main">
        {PAGES.map((key) => (
          <button key={key} className={`tab${page === key ? " active" : ""}${key === "add" ? " tab-add" : ""}`}
            aria-current={page === key ? "page" : undefined} onClick={() => onNavigate(key)}>
            {icons[key]}
            <span>{t(`nav.${key}`)}</span>
          </button>
        ))}
      </nav>
    </>
  );
}

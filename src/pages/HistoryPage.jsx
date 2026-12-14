import { useT } from "../i18n/index.jsx";

export default function HistoryPage({ history, onClear }) {
  const t = useT();
  const used = history.filter((h) => h.outcome === "used").length;
  const thrown = history.length - used;
  const savedPercent = history.length ? Math.round((used / history.length) * 100) : 0;

  return (
    <section>
      <h2>{t("hist.title")}</h2>
      <p className="subtitle">{history.length ? t("hist.pct", { n: savedPercent }) : t("hist.empty")}</p>

      <div className="stats">
        <div className="stat fresh"><strong>{used}</strong><span>{t("hist.used")}</span></div>
        <div className="stat expired"><strong>{thrown}</strong><span>{t("hist.thrown")}</span></div>
      </div>

      <ul className="item-list">
        {history.map((h) => (
          <li key={h.id} className={`item simple ${h.outcome === "used" ? "fresh" : "expired"}`}>
            <div className="item-info">
              <strong>{h.name}</strong>
              <span><bdi>{h.date}</bdi></span>
            </div>
            <span className="item-status">{h.outcome === "used" ? t("hist.usedWord") : t("hist.thrownWord")}</span>
          </li>
        ))}
      </ul>

      {history.length > 0 && <button className="secondary clear-btn" onClick={onClear}>{t("hist.clear")}</button>}
    </section>
  );
}

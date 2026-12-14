import ItemList from "../components/ItemList.jsx";
import { getStatus } from "../utils/dateUtils.js";
import { useT } from "../i18n/index.jsx";

export default function DashboardPage({ items, warnDays, onRemove, onEdit, onNavigate, onLoadSample }) {
  const t = useT();
  const count = (status) => items.filter((i) => getStatus(i.expiry, warnDays) === status).length;
  const needAttention = items.filter((i) => getStatus(i.expiry, warnDays) !== "fresh");

  let message = t("dash.fresh");
  if (items.length === 0) message = t("dash.empty");
  else if (count("expired") > 0) message = t("dash.expired");
  else if (count("soon") > 0) message = t("dash.soon", { n: warnDays });

  return (
    <section>
      <h2>{t("dash.title")}</h2>
      <p className="subtitle">{message}</p>

      {items.length === 0 ? (
        <div className="onboarding">
          <h3>{t("start.title")}</h3>
          <ol>
            <li>{t("start.1")}</li>
            <li>{t("start.2")}</li>
            <li>{t("start.3")}</li>
          </ol>
        </div>
      ) : (
        <div className="stats">
          <div className="stat fresh"><strong>{count("fresh")}</strong><span>{t("dash.freshLbl")}</span></div>
          <div className="stat soon"><strong>{count("soon")}</strong><span>{t("dash.soonLbl")}</span></div>
          <div className="stat expired"><strong>{count("expired")}</strong><span>{t("dash.expiredLbl")}</span></div>
        </div>
      )}

      <div className="actions">
        <button className="primary" onClick={() => onNavigate("add")}>{t("common.addItem")}</button>
        {items.length === 0 && <button className="secondary" onClick={onLoadSample}>{t("common.loadSample")}</button>}
      </div>

      {needAttention.length > 0 && (
        <>
          <h3>{t("dash.attention")}</h3>
          <ItemList items={[...needAttention].sort((a, b) => a.expiry.localeCompare(b.expiry))}
            warnDays={warnDays} onRemove={onRemove} onEdit={onEdit} />
        </>
      )}
    </section>
  );
}

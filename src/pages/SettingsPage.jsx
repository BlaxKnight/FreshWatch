import { useState } from "react";
import { createBackup, parseBackup } from "../utils/backup.js";
import { askPermission, notificationsSupported } from "../utils/notifications.js";
import { useT } from "../i18n/index.jsx";

export default function SettingsPage({ items, history, settings, onSettingsChange, onImport, onReset, canInstall, onInstall }) {
  const t = useT();
  const [message, setMessage] = useState(null); // { type: "ok" | "error", text }
  const [confirmReset, setConfirmReset] = useState(false);
  const set = (patch) => onSettingsChange({ ...settings, ...patch });

  const handleExport = () => {
    const blob = new Blob([createBackup(items, history, settings)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `freshwatch-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMessage({ type: "ok", text: t("set.exported") });
  };

  const handleImport = async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    try {
      const data = parseBackup(await file.text());
      onImport(data);
      setMessage({ type: "ok", text: t("set.imported", { n: data.items.length, m: data.history.length }) });
    } catch (err) {
      setMessage({ type: "error", text: err.code ? t(`imp.${err.code}`, { n: err.n }) : err.message });
    }
  };

  const handleReset = () => {
    if (!confirmReset) return setConfirmReset(true);
    onReset();
    setConfirmReset(false);
    setMessage({ type: "ok", text: t("set.deleted") });
  };

  const toggleReminders = async () => {
    if (settings.notify) return set({ notify: false });
    const result = await askPermission();
    if (result === "granted") { set({ notify: true }); setMessage({ type: "ok", text: t("set.remEnabled") }); }
    else setMessage({ type: "error", text: result === "unsupported" ? t("set.remUnsupported") : t("set.remDenied") });
  };

  return (
    <section>
      <h2>{t("set.title")}</h2>

      <h3>{t("set.warnTitle")}</h3>
      <label className="inline-field">
        {t("set.warnLabel")}
        <select value={settings.warnDays} onChange={(e) => set({ warnDays: Number(e.target.value) })}>
          {[1, 2, 3, 4, 5, 7, 10, 14].map((n) => <option key={n} value={n}>{t(n > 1 ? "set.days" : "set.day", { n })}</option>)}
        </select>
      </label>

      <h3>{t("set.remTitle")}</h3>
      <p className="subtitle">{t("set.remText")}</p>
      {notificationsSupported() ? (
        <div className="actions">
          <button className={settings.notify ? "secondary" : "primary"} onClick={toggleReminders}>
            {settings.notify ? t("set.remOff") : t("set.remOn")}
          </button>
          {settings.notify && <span className="muted">{t("set.remEnabled")}</span>}
        </div>
      ) : <p className="muted">{t("set.remUnsupported")}</p>}

      <h3>{t("set.appearance")}</h3>
      <div className="setting-rows">
        <label className="setting-row">{t("set.language")}
          <select value={settings.lang} onChange={(e) => set({ lang: e.target.value })} aria-label={t("set.language")}>
            <option value="en">English</option>
            <option value="fa">فارسی</option>
          </select>
        </label>
        <label className="setting-row">{t("set.theme")}
          <select value={settings.theme} onChange={(e) => set({ theme: e.target.value })} aria-label={t("set.theme")}>
            <option value="auto">{t("set.themeAuto")}</option>
            <option value="light">{t("set.themeLight")}</option>
            <option value="dark">{t("set.themeDark")}</option>
          </select>
        </label>
      </div>

      {canInstall && (
        <>
          <h3>{t("set.installTitle")}</h3>
          <p className="subtitle">{t("set.installText")}</p>
          <div className="actions"><button className="primary" onClick={onInstall}>{t("set.install")}</button></div>
        </>
      )}

      <h3>{t("set.backupTitle")}</h3>
      <p className="subtitle">{t("set.backupText")}</p>
      <div className="actions">
        <button className="primary" onClick={handleExport}>{t("set.export")}</button>
        <label className="secondary file-button">
          {t("set.import")}
          <input type="file" accept="application/json,.json" onChange={handleImport} hidden />
        </label>
      </div>

      <h3>{t("set.deleteTitle")}</h3>
      <div className="actions">
        <button className={confirmReset ? "danger" : "secondary"} onClick={handleReset}>
          {confirmReset ? t("set.deleteConfirm") : t("set.deleteBtn")}
        </button>
        {confirmReset && <button className="secondary" onClick={() => setConfirmReset(false)}>{t("common.cancel")}</button>}
      </div>

      {message && <p className={`notice ${message.type}`} role="status">{message.text}</p>}
    </section>
  );
}

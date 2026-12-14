import { useState, useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Toast from "./components/Toast.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import FridgePage from "./pages/FridgePage.jsx";
import AddItemPage from "./pages/AddItemPage.jsx";
import HistoryPage from "./pages/HistoryPage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import useLocalStorage from "./hooks/useLocalStorage.js";
import { I18nProvider, useT, detectLang } from "./i18n/index.jsx";
import { getSampleItems } from "./utils/sampleData.js";
import { buildReminder } from "./utils/reminders.js";
import { notificationsSupported, alreadyNotifiedToday, markNotified, showNotification } from "./utils/notifications.js";

const DEFAULT_SETTINGS = { warnDays: 3, lang: detectLang(), theme: "auto", notify: false };

export default function App() {
  const [stored, setSettings] = useLocalStorage("freshwatch-settings", DEFAULT_SETTINGS);
  const settings = { ...DEFAULT_SETTINGS, ...stored };

  // Language, text direction and theme are applied to the whole page
  useEffect(() => {
    const root = document.documentElement;
    root.lang = settings.lang;
    root.dir = settings.lang === "fa" ? "rtl" : "ltr";
    if (settings.theme === "auto") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", settings.theme);
  }, [settings.lang, settings.theme]);

  return (
    <I18nProvider lang={settings.lang}>
      <FreshWatch settings={settings} setSettings={setSettings} />
    </I18nProvider>
  );
}

function FreshWatch({ settings, setSettings }) {
  const t = useT();
  const [page, setPage] = useState("dashboard");
  const [editingId, setEditingId] = useState(null);
  const [items, setItems] = useLocalStorage("freshwatch-items", []);
  const [history, setHistory] = useLocalStorage("freshwatch-history", []);
  const [toast, setToast] = useState(null);
  const [installEvent, setInstallEvent] = useState(null);
  const warnDays = settings.warnDays;

  // Hide the message after a few seconds
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 6000);
    return () => clearTimeout(id);
  }, [toast]);

  // "Install app" button (shown only when the browser offers installation)
  useEffect(() => {
    const onPrompt = (e) => { e.preventDefault(); setInstallEvent(e); };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  // Daily reminder: shown when the app is opened or comes back to the foreground
  useEffect(() => {
    const run = () => {
      if (!settings.notify || !notificationsSupported() || Notification.permission !== "granted") return;
      if (document.visibilityState === "hidden" || alreadyNotifiedToday()) return;
      const r = buildReminder(items, warnDays);
      if (!r) return;
      markNotified();
      showNotification(t("notif.title"), `${t("notif.body", { e: r.expired, s: r.soon })}. ${t("notif.first", { names: r.names.join(", ") })}`);
    };
    run();
    document.addEventListener("visibilitychange", run);
    return () => document.removeEventListener("visibilitychange", run);
  }, [items, settings.notify, warnDays, t]);

  const navigate = (target) => { setEditingId(null); setPage(target); };
  const startEdit = (item) => { setEditingId(item.id); setPage("add"); };

  const saveItem = (data) => {
    if (editingId) {
      setItems(items.map((i) => (i.id === editingId ? { ...i, ...data } : i)));
      setToast({ text: t("toast.saved") });
    } else {
      setItems([...items, { ...data, id: Date.now() }]);
      setToast({ text: t("toast.added", { name: data.name }) });
    }
    navigate("fridge");
  };

  // outcome is "used" or "thrown"; the item moves from the fridge to history (with Undo)
  const removeItem = (item, outcome) => {
    const entry = { id: Date.now(), name: item.name, outcome, date: new Date().toISOString().slice(0, 10) };
    setItems((cur) => cur.filter((i) => i.id !== item.id));
    setHistory((cur) => [entry, ...cur]);
    setToast({
      text: t(outcome === "used" ? "toast.used" : "toast.thrown", { name: item.name }),
      undo: () => { setItems((cur) => [...cur, item]); setHistory((cur) => cur.filter((h) => h.id !== entry.id)); },
    });
  };

  // Delete without adding to history (for items entered by mistake)
  const deleteItem = () => {
    const item = items.find((i) => i.id === editingId);
    if (!item) return;
    setItems((cur) => cur.filter((i) => i.id !== item.id));
    setToast({ text: t("toast.deleted", { name: item.name }), undo: () => setItems((cur) => [...cur, item]) });
    navigate("fridge");
  };

  const importData = (data) => {
    setItems(data.items);
    setHistory(data.history);
    setSettings({ ...settings, warnDays: data.settings.warnDays });
  };

  const resetAll = () => {
    setItems([]);
    setHistory([]);
    setSettings({ ...settings, warnDays: 3, notify: false });
  };

  const install = async () => {
    if (!installEvent) return;
    installEvent.prompt();
    await installEvent.userChoice;
    setInstallEvent(null);
  };

  const editingItem = items.find((i) => i.id === editingId) || null;
  const pages = {
    dashboard: <DashboardPage items={items} warnDays={warnDays} onRemove={removeItem} onEdit={startEdit}
      onNavigate={navigate} onLoadSample={() => setItems(getSampleItems())} />,
    fridge: <FridgePage items={items} warnDays={warnDays} onRemove={removeItem} onEdit={startEdit} />,
    add: <AddItemPage editingItem={editingItem} items={items} onSubmit={saveItem}
      onCancel={() => navigate("fridge")} onDelete={deleteItem} />,
    history: <HistoryPage history={history} onClear={() => setHistory([])} />,
    settings: <SettingsPage items={items} history={history} settings={settings} onSettingsChange={setSettings}
      onImport={importData} onReset={resetAll} canInstall={Boolean(installEvent)} onInstall={install} />,
  };

  return (
    <div className="app">
      <Navbar page={page} onNavigate={navigate} />
      <main>{pages[page]}</main>
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}

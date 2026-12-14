// Browser notifications (side effects). The text itself comes from buildReminder().
const KEY = "freshwatch-last-notified";

export const notificationsSupported = () => typeof window !== "undefined" && "Notification" in window;

export async function askPermission() {
  if (!notificationsSupported()) return "unsupported";
  return Notification.requestPermission();
}

function today() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

export function alreadyNotifiedToday() {
  try { return localStorage.getItem(KEY) === today(); } catch { return true; }
}

export function markNotified() {
  try { localStorage.setItem(KEY, today()); } catch { /* ignore */ }
}

export async function showNotification(title, body) {
  // Preferred: through the service worker (works on phones and when installed)
  try {
    const reg = "serviceWorker" in navigator ? await navigator.serviceWorker.getRegistration() : null;
    if (reg) {
      await reg.showNotification(title, { body, icon: "./icons/icon-192.png", tag: "freshwatch-daily" });
      return;
    }
  } catch { /* fall back to a normal notification below */ }
  try { new Notification(title, { body }); } catch { /* notifications are optional */ }
}

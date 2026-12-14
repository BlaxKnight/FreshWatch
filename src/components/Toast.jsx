import { useT } from "../i18n/index.jsx";

export default function Toast({ toast, onClose }) {
  const t = useT();
  if (!toast) return null;
  return (
    <div className="toast" role="status">
      <span>{toast.text}</span>
      {toast.undo && (
        <button onClick={() => { toast.undo(); onClose(); }}>{t("toast.undo")}</button>
      )}
    </div>
  );
}

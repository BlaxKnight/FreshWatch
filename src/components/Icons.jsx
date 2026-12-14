const base = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };

export const icons = {
  dashboard: <svg {...base}><path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" /></svg>,
  fridge: <svg {...base}><rect x="5" y="2.5" width="14" height="19" rx="2" /><path d="M5 10h14M9 6v1.5M9 13v3" /></svg>,
  add: <svg {...base}><path d="M12 5v14M5 12h14" /></svg>,
  history: <svg {...base}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>,
  settings: <svg {...base}><path d="M4 6h8m4 0h4M4 12h2m4 0h10M4 18h10m4 0h2" /><circle cx="14" cy="6" r="2" /><circle cx="8" cy="12" r="2" /><circle cx="16" cy="18" r="2" /></svg>,
};

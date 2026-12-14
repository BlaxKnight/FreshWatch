# Demo video script (target: 7–8 minutes, screen recording with voice-over)

Record the real app (`npm run dev`), not slides. Dates in `sample-backup.json` are relative to the day the file was created; if everything looks expired, use "Load sample data" on an empty fridge instead.

| Time | What you show | What you say |
|------|---------------|--------------|
| 0:00–0:45 | Title, then the empty Dashboard | Introduce yourself, the problem (food forgotten and wasted) and why it matters (household food waste is about 60% of the global total, UNEP 2024). |
| 0:45–1:30 | Dashboard | Who the users are (families, students, busy people) and the idea: see in 10 seconds what to use first. |
| 1:30–4:30 | **Full scenario** (below) | Narrate each step as you click. |
| 4:30–5:30 | Code editor: folder structure, `utils/`, `tests/`; run `npm test` | Technologies (React, Vite, localStorage), architecture (pages, components, pure logic, storage), 15 passing tests. |
| 5:30–6:30 | Comparison table from the proposal | Competitors (NoWaste, Fridgely); your advantage: no install or account, simple, waste-feedback, privacy. Innovation: zero friction + feedback loop. |
| 6:30–7:30 | Limitations and roadmap slide or README | No notifications or scanning yet; roadmap: PWA + notifications, accounts, scanning, Persian UI. |

## Full scenario (1:30–4:30)
1. Dashboard (empty) → **Load sample data** (or import `demo/sample-backup.json` in Settings).
2. Point out counters and "Needs attention".
3. **Add Item**: tap the **Milk** chip (it fills name, category and date). Then try an empty name and quantity 0 → show the error messages. Add "Butter", Dairy, quantity 2, and use the **1 month** quick-date button.
4. **My Fridge**: show sorting; use the "Expiring soon" chip, the category list and search.
5. **Edit** the butter (change quantity and date) → Save.
6. Click **Used it** on Milk, show the message and tap **Undo**. Then **Throw away** the expired Chicken.
7. **History**: explain the percentage.
8. **Settings**: change the warning period to 7 days and show the Dashboard change; turn on **reminders**; switch the language to **فارسی** (the layout flips right-to-left) and the theme to **Dark**; **Export data**; mention **Import data**.
9. Show the phone layout (narrow the browser window): bottom tab bar. If deployed, show **Install app**.
10. Refresh the browser to show the data is saved.

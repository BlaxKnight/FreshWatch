# FreshWatch – Requirements (MVP 1.1)

## Problem
Food is forgotten in the fridge until it spoils. People waste money and food, and sometimes eat spoiled products.

## Users
Families, students and roommates sharing a fridge, busy people who shop once a week.

## Functional requirements (all implemented in the MVP)
| ID | Requirement |
|----|-------------|
| F1 | Add an item: name, category, quantity, expiry date |
| F2 | Edit an item |
| F3 | Validate input and show clear error messages (empty name, bad quantity, bad date, duplicates) |
| F4 | Show status for every item: fresh, expiring soon, expired |
| F5 | Dashboard with counters and a "Needs attention" list |
| F6 | Filter by status and category; search by name |
| F7 | Mark an item "Used it" or "Throw away"; keep it in History |
| F8 | History page with percentage of items used in time |
| F9 | Configurable warning period (1 to 14 days) |
| F10 | Export and import data as a JSON backup; delete all data with confirmation |
| F11 | Keep data in the browser between visits; survive corrupted saved data |
| F12 | Quick add: tap a common food to fill in name, category and expiry; quick-date buttons |
| F13 | Undo after "Used it", "Throw away" and delete |
| F14 | Installable app (PWA) that also opens offline |
| F15 | Daily reminder notification when items are expiring or expired |
| F16 | English and Persian interface (right-to-left) |
| F17 | Light, dark or automatic theme |
| F18 | Phone layout with a bottom tab bar |

## Non-functional requirements
- Works in modern browsers on desktop and phone (responsive).
- No account, no server: data stays on the user's device.
- Core logic covered by automated tests (`npm test`).

## Out of scope for the MVP (future)
Background push notifications (need a server), accounts and cloud sync, shared fridge, barcode/receipt scanning, recipe suggestions, Jalali (Persian) dates.

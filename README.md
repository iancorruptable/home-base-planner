# Home Base (Jeliza Work Planner)

A soft pastel, desktop-only digital work planner built for daily organization. All data is stored locally in the browser — no accounts, no servers, no cloud.

## Features

- **Monthly Layout** — Full calendar with drag-and-drop entries, category color coding (Case Conference, Meeting, Note, Orientation), event side panels, seasonal decorations, and rich text notes per entry
- **Weekly Layout** — Mon-Fri day panels with rich text notes, per-day task lists with drag-and-drop between days, and a weekly to-do section. Toolbar and tasks stay pinned while notes scroll.
- **Policy & Procedure** — Department-organized handbook with expandable sidebar, rich text sections, and file attachments
- **Case Conference** — Spreadsheet-style tracking table with editable columns/rows, inline cell editing, column color highlighting, and row detail modals with file attachments
- **Meeting Notes** — Expandable meeting note cards with title, date, attendees, rich text content, and file attachments
- **Saved Emails** — Labeled email cards with sender, date, notes, and file/image attachments

### Additional Features

- Rich text editing everywhere (bold, italic, underline, highlight, text color, 12 font choices, bullet/numbered lists, headings)
- 25-color pastel palette organized by color family
- File and image uploads stored locally in IndexedDB
- Tab renaming and adding new tabs
- Data backup/export and restore/import (JSON)
- Automatic backup reminders
- All data persists across browser refreshes (IndexedDB via Dexie.js)

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- Dexie.js (IndexedDB) + dexie-react-hooks
- TipTap rich text editor
- @dnd-kit drag-and-drop
- date-fns, lucide-react

## Running Locally

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or newer

### Development

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`

### Production Build (for running without a server)

```bash
npm install
npm run build
npm run preview
```

Opens at `http://localhost:4173`

## Deploying to Another Machine

The app is hosted on Vercel at **https://jeliza-work-planner.vercel.app**. If Vercel ever goes down, you can run it locally:

1. Copy the project folder (or just the `dist/` folder) to the target machine
2. Install [Node.js](https://nodejs.org/) (v18+)
3. Open a terminal in the `dist/` folder and run:
   ```bash
   npx serve .
   ```
4. Open `http://localhost:3000` in your browser

**Important:** Browser data (IndexedDB) is per-origin, so data from the Vercel site won't appear on localhost. Use the **Backup/Export** button (top-right of the app) to save a JSON file, then **Restore/Import** it on the local version to transfer your data.

---

Made by my loving husband.

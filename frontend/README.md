# AI Code Fixer — Frontend

React + Vite + Tailwind CSS + Monaco Editor frontend for **AI Code Fixer** (frontend-only minor project using mock data in `src/services/mockApi.js`).

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Structure

```text
src/
├── assets/
├── components/
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   ├── CodeEditor.jsx
│   ├── ResultPanel.jsx
│   ├── IssueCard.jsx
│   ├── HistoryPanel.jsx
│   └── ThemeToggle.jsx
├── pages/
│   ├── Home.jsx
│   └── Editor.jsx
├── services/
│   └── mockApi.js
├── hooks/
│   ├── useTheme.js
│   └── useHistory.js
├── App.jsx
├── main.jsx
└── index.css
```

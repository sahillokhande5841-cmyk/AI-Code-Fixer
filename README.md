# AI Code Fixer

A clean, modern, responsive **frontend-only** developer tool built with React, Vite, Tailwind CSS, and Monaco Editor. **AI Code Fixer** lets you paste or load buggy code snippets in Python, Java, C++, JavaScript, or C, run simulated static analysis via a local mock service, inspect detected issues with clear explanations, and compare original vs. fixed code side-by-side.

---

## 1. Project Overview

**AI Code Fixer** is designed as a focused college minor project demonstrating a modern developer debugging interface without requiring a backend, database, authentication, or external AI API keys. All code analysis and fixes are simulated locally in [`frontend/src/services/mockApi.js`](frontend/src/services/mockApi.js), and session history and theme preferences are persisted in `localStorage`.

---

## 2. Project Features

- **Landing Page**: Clean navigation bar, hero section, supported language badges, feature cards, and **Try It** CTA.
- **Monaco Code Editor**: Syntax-highlighted editor supporting **Python**, **Java**, **C++**, **JavaScript**, and **C**, with **Sample Code**, **Clear**, and **Fix Code** actions.
- **Mock Code Fixing Service (`mockApi.js`)**: Simulates realistic analysis latency and returns detected issues, line numbers, severity tags, explanations, and corrected code.
- **Results & Diff View**:
  - Side-by-side comparison on desktop and stacked/inline layout on mobile.
  - Toggle between **Monaco Diff** view and **Side-by-Side** line-highlighted diff view.
  - Issue cards with severity badges and detailed explanations.
  - **Copy Fixed Code** and **Download** source file buttons.
- **Local History Panel**: Automatically saves fixing sessions in `localStorage` with language, date/time, and issue count; supports reopening sessions, deleting individual entries, and clearing all history.
- **Dark & Light Theme**: Toggle between dark charcoal and crisp light mode with `localStorage` persistence.
- **Complete UI States**: Empty editor state, loading animation, success state, error validation state, and empty history state.

---

## 3. Technologies Used

- **React 19** (JavaScript)
- **Vite 8**
- **Tailwind CSS 3.4**
- **Monaco Editor** (`@monaco-editor/react`)
- **React Router DOM**
- **Lucide React** (Icons)

---

## 4. Screenshots

> *Screenshots placeholder — add captures of the running application here:*

- `Landing Page (Dark & Light Mode)`: *Screenshot placeholder*
- `Code Editor Workspace & Language Selector`: *Screenshot placeholder*
- `Results Panel with Side-by-Side Diff & Issue Cards`: *Screenshot placeholder*
- `History Sidebar & Mobile Drawer`: *Screenshot placeholder*

---

## 5. Installation Instructions

### Prerequisites
- Node.js (v18+ or v20+)
- npm

### Setup
```bash
git clone https://github.com/sahillokhande5841-cmyk/AI-Code-Fixer.git
cd AI-Code-Fixer/frontend
npm install
```

---

## 6. How to Run the Project

```bash
cd frontend
npm install
npm run dev
```

Open **[http://localhost:5173](http://localhost:5173)** in your browser.

To create a production build:

```bash
npm run build
```

---

## GitHub Pages Static Deployment

This project is configured for static deployment to **GitHub Pages** via [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml):

1. Open your repository on GitHub: **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Every push to `main` automatically builds `frontend/dist` with `base: '/AI-Code-Fixer/'` and deploys to:
   `https://sahillokhande5841-cmyk.github.io/AI-Code-Fixer/`

---

## 7. Folder Structure

```text
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── CodeEditor.jsx
│   │   ├── ResultPanel.jsx
│   │   ├── IssueCard.jsx
│   │   ├── HistoryPanel.jsx
│   │   └── ThemeToggle.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── Editor.jsx
│   ├── services/
│   │   └── mockApi.js
│   ├── hooks/
│   │   ├── useTheme.js
│   │   └── useHistory.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.ts
```

---

## 8. Future Scope

- Connect [`src/services/mockApi.js`](frontend/src/services/mockApi.js) to a real backend REST API and AST/LLM debugging engine.
- Add sandboxed code execution and unit test validation.
- Support user authentication and cloud-synced debugging history.
- Add a Chrome Extension for debugging directly from browser DevTools and GitHub pull requests.

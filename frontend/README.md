# AI Code Fixer – Frontend Application (Phase 1)

> **Development Status**: **Phase 1 COMPLETED**  
> Professional SaaS Developer Dashboard, Monaco Editor Workspace, and Diff Comparison Engine.

---

## 🚀 Overview

The frontend of **AI Code Fixer** is a responsive single-page application built with React 19, TypeScript, Vite, Tailwind CSS, Monaco Editor, and Recharts. It delivers an enterprise-grade developer experience with both Dark and Light theme options.

---

## 🛠️ Technology Stack

- **Framework**: React 19 + TypeScript
- **Bundler & Tooling**: Vite 8
- **Styling**: Tailwind CSS 3.4 (with custom deep navy/charcoal tokens)
- **Editor Engine**: Monaco Editor (`@monaco-editor/react`)
- **Visualizations**: Recharts
- **Icons**: Lucide React
- **Routing**: React Router v7

---

## 📁 Frontend Directory Layout

```
frontend/
├── public/                     # Static assets (favicons, SVG icons)
├── src/
│   ├── components/
│   │   ├── common/             # Reusable Buttons, Cards, Badges, Modals, Dropdowns, Toast, Tabs
│   │   ├── dashboard/          # ActivityChart, LanguageChart, RecentProjects, RecentActivity, QuickActions
│   │   ├── debugger/           # ErrorSummaryCard, RootCauseCard, SolutionCard, AIExplanation, CorrectedCodePanel
│   │   ├── editor/             # CodeEditor (Monaco), DiffViewer (Monaco Diff Editor)
│   │   └── landing/            # Navbar, Hero, Features, Languages, HowItWorks, CTA, Footer
│   ├── context/
│   │   ├── ThemeContext.tsx    # Dark/Light theme manager with localStorage persistence
│   │   ├── NotificationContext.tsx # Global toast notification system
│   │   └── DebuggingContext.tsx    # State management for workspace, diagnosis, and diffs
│   ├── data/                   # Separately stored mock data
│   │   ├── mockLanguages.ts    # Polyglot configurations with runnable buggy samples
│   │   ├── mockSessions.ts     # Detailed AST debugging sessions with verified fixes
│   │   ├── mockProjects.ts     # Repository records
│   │   ├── mockAnalytics.ts    # Telemetry and quality benchmarks
│   │   └── mockUser.ts         # User profile and default editor preferences
│   ├── layouts/
│   │   ├── DashboardLayout.tsx # Collapsible sidebar, header, toast portal, create modal
│   │   ├── Sidebar.tsx         # Left sidebar with logo, navigation links, and system status
│   │   └── Header.tsx          # Top navigation bar with search, theme toggle, and profile
│   ├── pages/
│   │   ├── LandingPage.tsx     # Public product landing page
│   │   ├── LoginPage.tsx       # Authentication login with password reset modal
│   │   ├── SignupPage.tsx      # Registration with developer agreement
│   │   ├── DashboardOverviewPage.tsx # Main dashboard with 4 KPI cards and charts
│   │   ├── CodeWorkspacePage.tsx     # Monaco Editor sandbox with terminal output
│   │   ├── AIDebuggerPage.tsx        # Compiler diagnosis and root cause breakdown
│   │   ├── CodeComparisonPage.tsx    # Monaco Diff comparison with modification cards
│   │   ├── ProjectsPage.tsx          # Repository management with search & filter
│   │   ├── DebuggingHistoryPage.tsx  # Audit trail table with category/status filters
│   │   ├── AnalyticsPage.tsx         # CWE distribution and zero-regression index
│   │   ├── SettingsPage.tsx          # Tabbed preferences (profile, theme, editor, alerts)
│   │   └── NotFoundPage.tsx          # Custom 404 page
│   ├── routes/
│   │   └── AppRoutes.tsx       # React Router route tree
│   ├── types/
│   │   └── index.ts            # TypeScript interfaces & types
│   ├── App.tsx                 # Root application wrapper
│   ├── index.css               # Tailwind directives & design system variables
│   └── main.tsx                # Application DOM entry point
├── package.json
├── tailwind.config.js
└── vite.config.ts
```

---

## 💻 Available Scripts

In the `frontend/` directory, you can run:

```bash
# Install dependencies
npm install

# Start development server at http://localhost:5173
npm run dev

# Compile TypeScript and build production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## 🎨 Design System

- **Primary Dark Background**: Deep charcoal / navy (`#0a0e17`)
- **Secondary Dark Surface**: Slightly lighter charcoal (`#131b2e`, `#0e1424`)
- **Primary Light Background**: Clean slate (`#f8fafc`)
- **Secondary Light Surface**: Crisp card white (`#ffffff`)
- **Accent Colors**: Electric Blue (`#2563eb` / `#317cf3`) & Subtle Violet (`#8b5cf6` / `#7c3aed`)
- **Success / Warning / Error**: Emerald (`#10b981`), Amber (`#f59e0b`), Rose (`#f43f5e`)
- **Typography**: Inter (UI font) & JetBrains Mono (code font)

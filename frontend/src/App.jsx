import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Sidebar from './components/Sidebar.jsx';
import HistoryPanel from './components/HistoryPanel.jsx';
import Home from './pages/Home.jsx';
import Editor from './pages/Editor.jsx';
import { useTheme } from './hooks/useTheme.js';
import { useHistory } from './hooks/useHistory.js';

function AppShell() {
  const { theme, toggleTheme } = useTheme();
  const { history, addEntry, deleteEntry, clearHistory } = useHistory();
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);
  const navigate = useNavigate();

  const handleSelectHistory = (session) => {
    setSelectedSession(session);
    setIsHistoryOpen(false);
    navigate('/editor');
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0f1115] text-zinc-900 dark:text-zinc-100">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        historyCount={history.length}
        onOpenHistory={() => setIsHistoryOpen(true)}
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/editor"
          element={
            <Editor
              key={selectedSession?.id || 'workspace'}
              theme={theme}
              addEntry={addEntry}
              initialSession={selectedSession}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Sidebar isOpen={isHistoryOpen} onClose={() => setIsHistoryOpen(false)}>
        <HistoryPanel
          history={history}
          activeId={selectedSession?.id}
          onSelect={handleSelectHistory}
          onDelete={deleteEntry}
          onClearAll={clearHistory}
        />
      </Sidebar>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

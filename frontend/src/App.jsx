import { useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Sidebar from './components/Sidebar.jsx';
import HistoryPanel from './components/HistoryPanel.jsx';
import Home from './pages/Home.jsx';
import Editor from './pages/Editor.jsx';
import Login from './pages/Login.jsx';
import { useTheme } from './hooks/useTheme.js';
import { useAuth } from './hooks/useAuth.js';
import { useHistory } from './hooks/useHistory.js';

function ProtectedRoute({ isAuthenticated, children }) {
  const location = useLocation();
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  return children;
}

function AuthenticatedShell({ auth, theme, toggleTheme }) {
  const { history, addEntry, deleteEntry, clearHistory } = useHistory(
    auth.user?.email
  );
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);
  const navigate = useNavigate();

  const handleSelectHistory = (session) => {
    setSelectedSession(session);
    setIsHistoryOpen(false);
    navigate('/editor');
  };

  const handleLogout = () => {
    setIsHistoryOpen(false);
    setSelectedSession(null);
    auth.logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0f1115] text-zinc-900 dark:text-zinc-100">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        historyCount={history.length}
        onOpenHistory={() => setIsHistoryOpen(true)}
        user={auth.user}
        isAuthenticated={auth.isAuthenticated}
        onLogout={handleLogout}
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/login"
          element={
            <Login
              isAuthenticated={auth.isAuthenticated}
              isLoading={auth.isLoading}
              error={auth.error}
              onClearError={auth.clearError}
              onLogin={auth.login}
              onRegister={auth.register}
            />
          }
        />
        <Route
          path="/editor"
          element={
            <ProtectedRoute isAuthenticated={auth.isAuthenticated}>
              <Editor
                key={selectedSession?.id || 'workspace'}
                theme={theme}
                addEntry={addEntry}
                initialSession={selectedSession}
              />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {auth.isAuthenticated && (
        <Sidebar isOpen={isHistoryOpen} onClose={() => setIsHistoryOpen(false)}>
          <HistoryPanel
            history={history}
            activeId={selectedSession?.id}
            onSelect={handleSelectHistory}
            onDelete={deleteEntry}
            onClearAll={clearHistory}
          />
        </Sidebar>
      )}
    </div>
  );
}

function AppRoot() {
  const { theme, toggleTheme } = useTheme();
  const auth = useAuth();

  return (
    <AuthenticatedShell
      key={auth.user?.email || 'guest'}
      auth={auth}
      theme={theme}
      toggleTheme={toggleTheme}
    />
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoot />
    </BrowserRouter>
  );
}

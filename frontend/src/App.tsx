import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { NotificationProvider } from './context/NotificationContext';
import { DebuggingProvider } from './context/DebuggingContext';
import { AppRoutes } from './routes/AppRoutes';
import './index.css';

export function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <NotificationProvider>
          <DebuggingProvider>
            <AppRoutes />
          </DebuggingProvider>
        </NotificationProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;

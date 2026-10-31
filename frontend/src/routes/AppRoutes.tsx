import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from '../pages/LandingPage';
import { LoginPage } from '../pages/LoginPage';
import { SignupPage } from '../pages/SignupPage';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { DashboardOverviewPage } from '../pages/DashboardOverviewPage';
import { CodeWorkspacePage } from '../pages/CodeWorkspacePage';
import { AIDebuggerPage } from '../pages/AIDebuggerPage';
import { CodeComparisonPage } from '../pages/CodeComparisonPage';
import { ProjectsPage } from '../pages/ProjectsPage';
import { DebuggingHistoryPage } from '../pages/DebuggingHistoryPage';
import { AnalyticsPage } from '../pages/AnalyticsPage';
import { SettingsPage } from '../pages/SettingsPage';
import { NotFoundPage } from '../pages/NotFoundPage';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      {/* Authenticated Dashboard Shell */}
      <Route path="/app" element={<DashboardLayout />}>
        <Route index element={<Navigate to="/app/overview" replace />} />
        <Route path="overview" element={<DashboardOverviewPage />} />
        <Route path="workspace" element={<CodeWorkspacePage />} />
        <Route path="debugger" element={<AIDebuggerPage />} />
        <Route path="comparison" element={<CodeComparisonPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="history" element={<DebuggingHistoryPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

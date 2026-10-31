import { UserProfile, EditorPreferences, NotificationPreferences } from '../types';

export const INITIAL_USER_PROFILE: UserProfile = {
  id: 'usr-10492',
  fullName: 'Alex Vance',
  email: 'alex.vance@devstack.io',
  role: 'Staff Software Engineer',
  company: 'CloudScale Technologies',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
  bio: 'Full-stack systems architect passionate about distributed systems, type theory, and developer tooling efficiency.',
  timezone: 'America/San_Francisco (UTC-7)',
  githubUsername: 'alexvance-dev'
};

export const INITIAL_EDITOR_PREFERENCES: EditorPreferences = {
  fontSize: 14,
  tabSize: 2,
  minimap: true,
  wordWrap: 'on',
  lineNumbers: 'on',
  bracketPairColorization: true,
  autoClosingBrackets: 'always',
};

export const INITIAL_NOTIFICATION_PREFERENCES: NotificationPreferences = {
  emailAlerts: true,
  sessionSummaries: false,
  securityVulnerabilities: true,
  productUpdates: true,
  browserNotifications: false,
};

const USERS_STORAGE_KEY = 'ai-code-fixer-users';
const SESSION_STORAGE_KEY = 'ai-code-fixer-session';

export const DEMO_CREDENTIALS = {
  name: 'Demo Developer',
  email: 'demo@aicodefixer.dev',
  password: 'demo123',
};

function readRegisteredUsers() {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function sanitizeUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    loggedInAt: user.loggedInAt || new Date().toISOString(),
  };
}

function saveSession(user) {
  const safeUser = sanitizeUser({ ...user, loggedInAt: new Date().toISOString() });
  try {
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(safeUser));
  } catch {
    throw new Error('Unable to save session in browser storage.');
  }
  return safeUser;
}

/**
 * Simulates user login using browser localStorage (no backend/auth server).
 */
export async function loginUser({ email, password }) {
  const normalizedEmail = (email || '').trim().toLowerCase();
  const rawPassword = password || '';

  if (!normalizedEmail || !rawPassword) {
    throw new Error('Please enter both email and password.');
  }

  await new Promise((resolve) => setTimeout(resolve, 450));

  // Built-in demo account
  if (
    normalizedEmail === DEMO_CREDENTIALS.email &&
    rawPassword === DEMO_CREDENTIALS.password
  ) {
    return saveSession({
      id: 'demo-user-1',
      name: DEMO_CREDENTIALS.name,
      email: DEMO_CREDENTIALS.email,
    });
  }

  const users = readRegisteredUsers();
  const matched = users.find(
    (u) => u.email.toLowerCase() === normalizedEmail && u.password === rawPassword
  );

  if (!matched) {
    throw new Error('Invalid email or password.');
  }

  return saveSession(matched);
}

/**
 * Simulates user registration in browser localStorage.
 */
export async function registerUser({ name, email, password }) {
  const trimmedName = (name || '').trim();
  const normalizedEmail = (email || '').trim().toLowerCase();
  const rawPassword = password || '';

  if (trimmedName.length < 2) {
    throw new Error('Please enter your full name (at least 2 characters).');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    throw new Error('Please enter a valid email address.');
  }
  if (rawPassword.length < 6) {
    throw new Error('Password must be at least 6 characters long.');
  }

  await new Promise((resolve) => setTimeout(resolve, 450));

  const users = readRegisteredUsers();
  const exists =
    normalizedEmail === DEMO_CREDENTIALS.email ||
    users.some((u) => u.email.toLowerCase() === normalizedEmail);

  if (exists) {
    throw new Error('An account with this email already exists.');
  }

  const newUser = {
    id: `user-${Date.now()}`,
    name: trimmedName,
    email: normalizedEmail,
    password: rawPassword,
  };

  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify([...users, newUser]));
  } catch {
    throw new Error('Unable to save account in browser storage.');
  }
  return saveSession(newUser);
}

/**
 * Clears the active user session from localStorage.
 */
export function logoutUser() {
  localStorage.removeItem(SESSION_STORAGE_KEY);
}

/**
 * Returns the currently logged-in user without exposing password.
 */
export function getCurrentUser() {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.email) return null;
    return sanitizeUser(parsed);
  } catch {
    return null;
  }
}

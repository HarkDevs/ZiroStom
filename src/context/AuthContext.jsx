import { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';

/* ============================================================
   Admin hisob ma'lumotlari
   Diqqat: bu frontend-only demo. Haqiqiy loyihada autentifikatsiya
   backend orqali (JWT + hash) amalga oshirilishi SHART.
   ============================================================ */
const ADMIN_CREDENTIALS = {
  username: 'onlyadmin',
  password: '0067',
};

const SESSION_KEY = 'zirostom_admin_session';
const SESSION_TTL_MS = 1000 * 60 * 60 * 4; // 4 soat

const AuthContext = createContext(null);

/* ---------- Session helpers ---------- */
function readSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    if (!parsed?.expiresAt || Date.now() > parsed.expiresAt) {
      sessionStorage.removeItem(SESSION_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeSession(user) {
  const payload = {
    username: user.username,
    expiresAt: Date.now() + SESSION_TTL_MS,
  };
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(payload));
  } catch {
    /* private mode — jim o'tamiz */
  }
  return payload;
}

function clearSession() {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    /* ignore */
  }
}

/* ============================================================
   Provider
   ============================================================ */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readSession());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const isAuthenticated = !!user;

  /* ---------- Session muddati tugashini kuzatish ---------- */
  useEffect(() => {
    if (!user?.expiresAt) return;

    const timeout = setTimeout(() => {
      clearSession();
      setUser(null);
    }, Math.max(0, user.expiresAt - Date.now()));

    return () => clearTimeout(timeout);
  }, [user]);

  /* ---------- Login ---------- */
  const login = useCallback(async (username, password) => {
    setLoading(true);
    setError(null);

    // Sun'iy kechikish — UX uchun (loading holat ko'rinadi)
    await new Promise((resolve) => setTimeout(resolve, 500));

    const ok =
      username?.trim() === ADMIN_CREDENTIALS.username &&
      password === ADMIN_CREDENTIALS.password;

    if (!ok) {
      setError('invalid_credentials');
      setLoading(false);
      return { success: false, error: 'invalid_credentials' };
    }

    const session = writeSession({ username: ADMIN_CREDENTIALS.username });
    setUser(session);
    setLoading(false);
    return { success: true };
  }, []);

  /* ---------- Logout ---------- */
  const logout = useCallback(() => {
    clearSession();
    setUser(null);
    setError(null);
  }, []);

  /* ---------- Xatoni tozalash ---------- */
  const clearError = useCallback(() => setError(null), []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated,
      loading,
      error,
      login,
      logout,
      clearError,
    }),
    [user, isAuthenticated, loading, error, login, logout, clearError]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/* ============================================================
   Hook
   ============================================================ */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside <AuthProvider>');
  }
  return ctx;
}

export default AuthContext;
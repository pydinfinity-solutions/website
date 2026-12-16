import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api, TOKEN_KEY } from '../api/client';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const [googleId, setGoogleId] = useState('');

  useEffect(() => {
    api
      .getAuthConfig()
      .then((c) => setGoogleId(c.googleClientId || ''))
      .catch(() => {});

    if (!localStorage.getItem(TOKEN_KEY)) {
      setReady(true);
      return;
    }

    api
      .getMe()
      .then((d) => setUser(d.user))
      .catch(() => localStorage.removeItem(TOKEN_KEY))
      .finally(() => setReady(true));
  }, []);

  const acceptAuth = useCallback((data) => {
    if (data?.token) {
      localStorage.setItem(TOKEN_KEY, data.token);
    }
    setUser(data?.user || null);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, ready, googleId, acceptAuth, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

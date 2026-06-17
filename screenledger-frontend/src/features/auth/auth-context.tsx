import { createContext, useCallback, useContext, useState } from "react";
import type { ReactNode } from "react";
import { logout as logoutRequest, type AuthResponse } from "./api";
import {
  clearStoredSession,
  getStoredSession,
  persistSession,
  type AuthSession,
} from "./auth-storage";
import type { UserProfile } from "../../types/user";

interface AuthContextValue {
  session: AuthSession | null;
  isAuthenticated: boolean;
  user: UserProfile | null;
  setSession: (response: AuthResponse) => void;
  updateUser: (user: UserProfile) => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSessionState] = useState<AuthSession | null>(() => getStoredSession());

  const setSession = useCallback((response: AuthResponse) => {
    const nextSession: AuthSession = {
      accessToken: response.accessToken,
      tokenType: response.tokenType,
      expiresInSeconds: response.expiresInSeconds,
      user: response.user,
    };

    persistSession(nextSession);
    setSessionState(nextSession);
  }, []);

  const updateUser = useCallback((user: UserProfile) => {
    setSessionState((currentSession) => {
      if (!currentSession) {
        return currentSession;
      }

      const nextSession = { ...currentSession, user };
      persistSession(nextSession);
      return nextSession;
    });
  }, []);

  const logout = useCallback(async () => {
    try {
      if (session?.accessToken) {
        await logoutRequest();
      }
    } finally {
      clearStoredSession();
      setSessionState(null);
      window.location.assign("/login");
    }
  }, [session?.accessToken]);

  const value: AuthContextValue = {
    session,
    isAuthenticated: Boolean(session?.accessToken),
    user: session?.user ?? null,
    setSession,
    updateUser,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}

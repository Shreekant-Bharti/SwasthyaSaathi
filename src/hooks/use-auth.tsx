import React, { createContext, useContext, useEffect, useMemo, useCallback, useState } from "react";
import { authenticate, clearAllAuthData, createUser, readAuth, type UserPublic } from "@/lib/user-store";

type AuthContextValue = {
  user: UserPublic | null;
  isAuthenticated: boolean;
  login: (payload: { email: string; password: string }) => Promise<{ ok: boolean; error?: string }>;
  signup: (payload: { name: string; email: string; password: string }) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserPublic | null>(null);

  useEffect(() => {
    const auth = readAuth();
    setUser(auth.isLoggedIn ? auth.user : null);
  }, []);

  const login = useCallback(async (payload: { email: string; password: string }) => {
    const res = await authenticate(payload);
    if (res.ok) setUser(res.user);
    return res.ok ? { ok: true as const } : { ok: false as const, error: res.error };
  }, []);

  const signup = useCallback(async (payload: { name: string; email: string; password: string }) => {
    const res = await createUser(payload);
    if (res.ok) setUser(res.user);
    return res.ok ? { ok: true as const } : { ok: false as const, error: res.error };
  }, []);

  const logout = useCallback(() => {
    clearAllAuthData();
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: !!user,
      login,
      signup,
      logout,
    }),
    [user, login, signup, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider />");
  return ctx;
}

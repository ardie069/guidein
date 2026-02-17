"use client";

import { useEffect, useState, useCallback } from "react";
import { AuthContext, AuthUser } from "./auth.context";
import { loginService } from "@/lib/services/auth.service";
import { setUnauthorizedHandler } from "./auth.store";

const STORAGE_KEY = "guidein_access_token";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem(STORAGE_KEY);

    if (token) {
      // sementara: placeholder admin
      setUser({
        id: "admin",
        name: "Administrator",
        role: "admin",
      });
    }

    setIsInitializing(false);

    // register global 401 handler
    setUnauthorizedHandler(logout);

    // cleanup (penting)
    return () => {
      setUnauthorizedHandler(() => {});
    };
  }, [logout]);

  const login = async (email: string, password: string) => {
    const res = await loginService({ email, password });

    localStorage.setItem(STORAGE_KEY, res.data.access_token);

    setUser({
      id: "admin",
      name: "Administrator",
      role: "admin",
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isInitializing,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

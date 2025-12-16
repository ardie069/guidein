import { createContext, useContext, useEffect, useState } from "react";
import { removeToken, saveToken } from "@/lib/auth-storage";
import { api } from "@/lib/api";

type Role = "PARTNER" | "CUSTOMER" | "DRIVER";

type AuthUser = {
  id: string;
  role_active: Role;
};

type AuthContextType = {
  user: AuthUser | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
};

const AuthContext = createContext<AuthContextType>({} as any);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const login = async (email: string, password: string) => {
    const res = await api.post("/auth/login", { email, password });
    const { accessToken, user } = res.data;

    await saveToken(accessToken);
    setUser(user);
  };

  const logout = async () => {
    await removeToken();
    setUser(null);
  };

  useEffect(() => {
    setLoading(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        loading,
      }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

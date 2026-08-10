import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { onAdminSession, logoutAdmin } from "@/services/auth";
import { firebaseConfigured } from "@/services/firebase";
import type { User } from "firebase/auth";

interface AuthContextValue {
  admin: User | null;
  loading: boolean;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  admin: null,
  loading: true,
  logout: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!firebaseConfigured) {
      setLoading(false);
      return;
    }
    const unsub = onAdminSession((user) => {
      setAdmin(user);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const logout = async () => {
    await logoutAdmin();
    setAdmin(null);
  };

  return <AuthContext.Provider value={{ admin, loading, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}

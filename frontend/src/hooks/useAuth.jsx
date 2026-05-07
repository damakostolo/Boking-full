import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { authApi } from "../services/api";
import { clearStoredTokens, getStoredTokens } from "../utils/storage";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const { accessToken } = getStoredTokens();

    async function bootstrap() {
      if (!accessToken) {
        setLoading(false);
        return;
      }

      try {
        const session = await authApi.sessionCheck();
        if (session?.active) {
          const profile = await authApi.getCurrentUser();
          setUser(profile);
        }
      } catch {
        clearStoredTokens();
      } finally {
        setLoading(false);
      }
    }

    bootstrap();
  }, []);

  const value = useMemo(() => {
    return {
      user,
      isAuthenticated: Boolean(user),
      loading,
      async signIn(payload) {
        const result = await authApi.signIn(payload);
        setUser(result.user);
        return result;
      },
      async signUp(payload) {
        return authApi.signUp(payload);
      },
      async verifyEmail(payload) {
        return authApi.verifyEmail(payload);
      },
      async signOut() {
        try {
          await authApi.signOut();
        } finally {
          setUser(null);
          clearStoredTokens();
        }
      },
      async refreshProfile() {
        const profile = await authApi.getCurrentUser();
        setUser(profile);
        return profile;
      },
      async updateProfile(payload) {
        const result = await authApi.updateProfile(payload);
        setUser(result.profile);
        return result;
      },
      async requestPasswordReset(payload) {
        return authApi.requestPasswordReset(payload);
      },
      async confirmPasswordReset(payload) {
        return authApi.confirmPasswordReset(payload);
      }
    };
  }, [loading, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
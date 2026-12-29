import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { api } from "@/lib/api";
import type { AuthResponse, AuthUser } from "@/features/auth/types/auth.types";
import { setAccessToken } from "@/features/auth/auth-token";
import axios from "axios";

type AuthContextValue = {
  accessToken: string | null;
  user: AuthUser | null;
  isInitializing: boolean;
  setAuth: (auth: AuthResponse) => void;
  clearAuth: () => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

type AuthProviderProps = {
  children: ReactNode;
};

// let refreshPromise: Promise<AuthResponse> | null = null;

export function AuthProvider({ children }: AuthProviderProps) {
  const [accessToken, setAccessTokenState] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);

  const setAuth = useCallback((auth: AuthResponse) => {
    setAccessTokenState(auth.accessToken);
    setAccessToken(auth.accessToken);
    setUser(auth.user);
  }, []);

  const clearAuth = useCallback(() => {
    setAccessToken(null);
    setAccessTokenState(null);
    setUser(null);
  }, []);

  // add retry for 401 errors :
  useEffect(() => {
    const interceptorId = api.interceptors.response.use(
      (response) => response,
      async (error: unknown) => {
        if (!axios.isAxiosError(error)) {
          return Promise.reject(error);
        }

        const originalRequest = error.config;

        if (
          error.response?.status !== 401 ||
          !originalRequest ||
          originalRequest._retry ||
          originalRequest.url?.includes("/auth/")
        ) {
          return Promise.reject(error);
        }

        originalRequest._retry = true;

        try {
          // refreshPromise ??= api
          const authResult = await api
            .post<AuthResponse>("/auth/refresh")
            .then((response) => response.data);
          // .finally(() => {
          //   refreshPromise = null;
          // });

          // const auth = await refreshPromise;

          // setAuth(auth);
          setAuth(authResult);

          // originalRequest.headers.Authorization = `Bearer ${auth.accessToken}`;
          originalRequest.headers.Authorization = `Bearer ${authResult.accessToken}`;

          return api(originalRequest);
        } catch (refreshError) {
          clearAuth();
          return Promise.reject(refreshError);
        }
      },
    );

    return () => {
      api.interceptors.response.eject(interceptorId);
    };
  }, [setAuth, clearAuth]);

  useEffect(() => {
    let isMounted = true;

    async function initializeAuth() {
      try {
        const response = await api.post<AuthResponse>("/auth/refresh");

        if (isMounted) {
          setAuth(response.data);
        }
      } catch {
        if (isMounted) {
          clearAuth();
        }
      } finally {
        if (isMounted) {
          setIsInitializing(false);
        }
      }
    }

    initializeAuth();

    return () => {
      isMounted = false;
    };
  }, [setAuth, clearAuth]);

  return (
    <AuthContext.Provider
      value={{
        accessToken,
        user,
        isInitializing,
        setAuth,
        clearAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
}

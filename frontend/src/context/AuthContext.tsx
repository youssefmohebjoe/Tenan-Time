import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import type { PropsWithChildren } from 'react';

type RoleType = 'admin' | 'user';

export interface AuthUser {
  id: string;
  email: string;
  role: RoleType;
  tenantId?: string;
  firstName?: string;
  lastName?: string;
}

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  tokenType: 'Bearer' | 'System' | null;
  user: AuthUser | null;
}

interface AuthContextValue extends AuthState {
  isAuthenticated: boolean;
  isAdmin: boolean;
  authorizationHeader: string | null;
  login: (payload: AuthState) => void;
  logout: () => void;
  updateUser: (user: AuthUser | null) => void;
}

const STORAGE_KEY = 'tenan-time-auth';

const loadInitialState = (): AuthState => {
  if (typeof window === 'undefined') {
    return {
      accessToken: null,
      refreshToken: null,
      tokenType: null,
      user: null,
    };
  }
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return {
      accessToken: null,
      refreshToken: null,
      tokenType: null,
      user: null,
    };
  }
  try {
    const parsed = JSON.parse(raw) as AuthState;
    return {
      accessToken: parsed.accessToken ?? null,
      refreshToken: parsed.refreshToken ?? null,
      tokenType: parsed.tokenType ?? null,
      user: parsed.user ?? null,
    };
  } catch {
    return {
      accessToken: null,
      refreshToken: null,
      tokenType: null,
      user: null,
    };
  }
};

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [state, setState] = useState<AuthState>(() => loadInitialState());

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [state]);

  const login = useCallback((payload: AuthState) => {
    setState({
      accessToken: payload.accessToken,
      refreshToken: payload.refreshToken,
      tokenType: payload.tokenType,
      user: payload.user,
    });
  }, []);

  const logout = useCallback(() => {
    setState({
      accessToken: null,
      refreshToken: null,
      tokenType: null,
      user: null,
    });
  }, []);

  const updateUser = useCallback((user: AuthUser | null) => {
    setState((prev) => ({
      ...prev,
      user,
    }));
  }, []);

  const authorizationHeader =
    state.accessToken && (state.tokenType === 'System' || state.tokenType === 'Bearer')
      ? `${state.tokenType} ${state.accessToken}`
      : state.accessToken
      ? `Bearer ${state.accessToken}`
      : null;

  const value = useMemo<AuthContextValue>(
    () => ({
      ...state,
      isAuthenticated: Boolean(state.accessToken),
      isAdmin: state.tokenType === 'System',
      authorizationHeader,
      login,
      logout,
      updateUser,
    }),
    [authorizationHeader, login, logout, state, updateUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};


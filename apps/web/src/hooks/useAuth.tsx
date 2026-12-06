import { createContext, useContext, type ReactNode } from "react";
import type { DepartmentSlug, SignUpInput } from "@/lib/validation";

export interface StudentProfile {
  full_name: string;
  matric_number: string;
  department_slug: string;
  level: string;
}

export interface StudentUser {
  email: string | null;
}

interface AuthContextValue {
  user: StudentUser | null;
  profile: StudentProfile | null;
  loading: boolean;
  accountsAvailable: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (input: SignUpInput) => Promise<{ needsConfirmation: boolean }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const FRONTEND_ONLY_MESSAGE = "Student accounts are disabled in this frontend-only build.";

const frontendOnlyAuth: AuthContextValue = {
  user: null,
  profile: null,
  loading: false,
  accountsAvailable: false,
  async signIn() {
    throw new Error(FRONTEND_ONLY_MESSAGE);
  },
  async signUp() {
    throw new Error(FRONTEND_ONLY_MESSAGE);
  },
  async signOut() {},
};

export function AuthProvider({ children }: { children: ReactNode }) {
  return <AuthContext.Provider value={frontendOnlyAuth}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

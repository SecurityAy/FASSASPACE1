import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Session, User } from "@supabase/supabase-js";
import type { DepartmentSlug } from "@fassa/shared";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";
import { signInWithApi, signUpWithApi } from "@/lib/api";

export interface StudentProfile {
  full_name: string;
  matric_number: string;
  department_slug: string;
  level: string;
}

export interface SignUpInput extends Omit<StudentProfile, "level" | "matric_number" | "department_slug"> {
  email: string;
  password: string;
  department_slug: DepartmentSlug;
  level: "100" | "200" | "300" | "400";
}

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  profile: StudentProfile | null;
  loading: boolean;
  configured: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (input: SignUpInput) => Promise<{ needsConfirmation: boolean }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const NOT_CONFIGURED =
  "Student accounts are not available yet. The site administrator needs to connect Supabase.";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(isSupabaseConfigured);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const value = useMemo<AuthContextValue>(() => {
    const user = session?.user ?? null;
    const meta = (user?.user_metadata ?? {}) as Partial<StudentProfile>;
    const profile: StudentProfile | null = user
      ? {
          full_name: meta.full_name ?? user.email ?? "Student",
          matric_number: meta.matric_number ?? "",
          department_slug: meta.department_slug ?? "",
          level: meta.level ?? "",
        }
      : null;

    return {
      user,
      session,
      profile,
      loading,
      configured: isSupabaseConfigured,
      async signIn(email, password) {
        if (!supabase) throw new Error(NOT_CONFIGURED);
        const result = await signInWithApi({ email, password });
        if (!result.session) throw new Error("Sign in did not return a session.");
        const { error } = await supabase.auth.setSession({
          access_token: result.session.access_token,
          refresh_token: result.session.refresh_token,
        });
        if (error) throw error;
      },
      async signUp({ email, password, ...profileData }) {
        if (!supabase) throw new Error(NOT_CONFIGURED);
        const result = await signUpWithApi({ email, password, ...profileData });
        if (result.session) {
          const { error } = await supabase.auth.setSession({
            access_token: result.session.access_token,
            refresh_token: result.session.refresh_token,
          });
          if (error) throw error;
        }
        return { needsConfirmation: result.needsConfirmation };
      },
      async signOut() {
        if (!supabase) return;
        await supabase.auth.signOut();
      },
    };
  }, [session, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

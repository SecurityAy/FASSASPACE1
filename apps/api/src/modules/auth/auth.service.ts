import { createClient, type Session, type SupabaseClient, type User } from "@supabase/supabase-js";
import type { AuthResult, CurrentUser, SessionTokens, SignInInput, SignUpInput } from "@fassa/shared";
import type { ApiConfig } from "../../config/env.js";

export class AuthOperationError extends Error {
  constructor(
    readonly statusCode: number,
    message: string,
  ) {
    super(message);
    this.name = "AuthOperationError";
  }
}

export interface AuthService {
  signIn(input: SignInInput): Promise<AuthResult>;
  signUp(input: SignUpInput): Promise<AuthResult>;
  getCurrentUser(accessToken: string): Promise<CurrentUser["user"]>;
}

function sessionTokens(session: Session | null): SessionTokens | null {
  if (!session) return null;
  return {
    access_token: session.access_token,
    refresh_token: session.refresh_token,
    expires_in: session.expires_in,
    expires_at: session.expires_at ?? null,
    token_type: session.token_type,
  };
}

function upstreamFailure(status: number | undefined, fallback: string): AuthOperationError {
  if (status === 429) return new AuthOperationError(429, "Too many attempts. Please wait and try again.");
  if (status && status >= 500) return new AuthOperationError(502, "Authentication is temporarily unavailable.");
  return new AuthOperationError(401, fallback);
}

function userSummary(user: User): CurrentUser["user"] {
  return {
    id: user.id,
    email: user.email ?? null,
    email_confirmed_at: user.email_confirmed_at ?? null,
  };
}

export function createSupabaseAuthService(config: ApiConfig): AuthService {
  const client: SupabaseClient = createClient(config.SUPABASE_URL, config.SUPABASE_ANON_KEY, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  });

  return {
    async signIn(input) {
      const { email, password } = input;
      if (!email) {
        throw new AuthOperationError(400, "Enter a valid email address and password.");
      }
      const { data, error } = await client.auth.signInWithPassword({ email, password });
      if (error) {
        throw upstreamFailure(error.status, "Invalid email or password.");
      }
      if (!data.session) {
        throw new AuthOperationError(502, "Authentication did not return a session.");
      }
      return { session: sessionTokens(data.session), needsConfirmation: false };
    },

    async signUp(input) {
      const { email, password, ...profile } = input;
      const { data, error } = await client.auth.signUp({
        email,
        password,
        options: {
          data: profile,
          emailRedirectTo: new URL("/account", config.WEB_ORIGIN).toString(),
        },
      });
      if (error) {
        if (error.status === 429 || (error.status && error.status >= 500)) {
          throw upstreamFailure(error.status, "Unable to create your account.");
        }
        throw new AuthOperationError(400, "Unable to create your account. Check your details or sign in.");
      }
      return {
        session: sessionTokens(data.session),
        needsConfirmation: !data.session,
      };
    },

    async getCurrentUser(accessToken) {
      const { data, error } = await client.auth.getUser(accessToken);
      if (error || !data.user) {
        throw new AuthOperationError(401, "Your session is invalid or has expired.");
      }
      return userSummary(data.user);
    },
  };
}

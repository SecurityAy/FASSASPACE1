import {
  apiErrorSchema,
  authResultSchema,
  contactMailResponseSchema,
  currentUserSchema,
  type ContactMessageInput,
  type AuthResult,
  type CurrentUser,
  type SignInInput,
  type SignUpInput,
} from "@fassa/shared";
import { z } from "zod";

async function request<T>(
  path: string,
  schema: z.ZodType<T>,
  options: { method: "GET"; headers?: HeadersInit } | { method: "POST"; body: unknown },
): Promise<T> {
  const response = await fetch(`/api${path}`, {
    method: options.method,
    headers:
      options.method === "POST"
        ? { "Content-Type": "application/json" }
        : options.headers,
    body: options.method === "POST" ? JSON.stringify(options.body) : undefined,
  });
  const payload: unknown = await response.json();

  if (!response.ok) {
    const parsedError = apiErrorSchema.safeParse(payload);
    throw new Error(
      parsedError.success ? parsedError.data.error.message : "The request could not be completed.",
    );
  }

  const parsed = schema.safeParse(payload);
  if (!parsed.success) throw new Error("The server returned an invalid response.");
  return parsed.data;
}

export function signInWithApi(input: SignInInput): Promise<AuthResult> {
  return request("/auth/sign-in", authResultSchema, { method: "POST", body: input });
}

export function signUpWithApi(input: SignUpInput): Promise<AuthResult> {
  return request("/auth/sign-up", authResultSchema, { method: "POST", body: input });
}

export function sendContactNotification(input: ContactMessageInput) {
  return request("/contact", contactMailResponseSchema, { method: "POST", body: input });
}

export function getCurrentUser(accessToken: string): Promise<CurrentUser> {
  return request("/auth/me", currentUserSchema, {
    method: "GET",
    headers: { Authorization: `Bearer ${accessToken}` },
  });
}

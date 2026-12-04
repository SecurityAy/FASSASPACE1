import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import type { ContactMessageInput, CurrentUser, SignInInput, SignUpInput } from "@fassa/shared";
import { buildApp } from "../src/app.js";
import { loadConfig, type ApiConfig } from "../src/config/env.js";
import type { AuthService } from "../src/modules/auth/auth.service.js";
import type { ContactEmailService } from "../src/modules/contact/contact.service.js";

const config: ApiConfig = {
  NODE_ENV: "test",
  PORT: 3001,
  WEB_ORIGIN: "http://localhost:5173",
  SUPABASE_URL: "https://example.supabase.co",
  SUPABASE_ANON_KEY: "test-anon-key",
  CONTACT_EMAIL_TO: "fassauihelp@gmail.com",
};

const session = {
  access_token: "access-token",
  refresh_token: "refresh-token",
  expires_in: 3600,
  expires_at: 1_800_000_000,
  token_type: "bearer",
};

const currentUser: CurrentUser["user"] = {
  id: "00000000-0000-4000-8000-000000000001",
  email: "student@example.com",
  email_confirmed_at: null,
};

const servers: Awaited<ReturnType<typeof buildApp>>[] = [];

describe("API configuration", () => {
  it("uses the Vercel deployment URL for CORS when WEB_ORIGIN is not set", () => {
    const vercelConfig = loadConfig({
      NODE_ENV: "production",
      SUPABASE_URL: "https://example.supabase.co",
      SUPABASE_ANON_KEY: "test-anon-key",
      VERCEL_URL: "fassa-space.vercel.app",
    });

    assert.equal(vercelConfig.WEB_ORIGIN, "https://fassa-space.vercel.app");
  });
});

async function makeServer(
  authService: AuthService,
  contactEmailService?: ContactEmailService,
  serverConfig: ApiConfig = config,
) {
  const app = await buildApp(serverConfig, authService, false, contactEmailService);
  servers.push(app);
  return app;
}

afterEach(async () => {
  await Promise.all(servers.splice(0).map((app) => app.close()));
});

describe("API health", () => {
  it("serves health checks for local and Vercel API paths", async () => {
    const app = await makeServer({
      signIn: async () => ({ session, needsConfirmation: false }),
      signUp: async () => ({ session, needsConfirmation: false }),
      getCurrentUser: async () => currentUser,
    });

    for (const url of ["/health", "/api/health"]) {
      const response = await app.inject({ method: "GET", url });
      assert.equal(response.statusCode, 200);
      assert.deepEqual(response.json(), { status: "ok" });
    }
  });
});

describe("auth API", () => {
  it("validates sign-up input before calling the auth provider", async () => {
    let called = false;
    const app = await makeServer({
      signIn: async () => ({ session, needsConfirmation: false }),
      signUp: async (_input: SignUpInput) => {
        called = true;
        return { session, needsConfirmation: false };
      },
      getCurrentUser: async () => currentUser,
    });

    const response = await app.inject({
      method: "POST",
      url: "/api/auth/sign-up",
      payload: {
        email: "not-an-email",
        password: "short",
        full_name: "Student User",
        department_slug: "botany",
        level: "100",
      },
    });

    assert.equal(response.statusCode, 400);
    assert.equal(called, false);
  });

  it("rejects department slugs outside the current faculty list", async () => {
    let called = false;
    const app = await makeServer({
      signIn: async () => ({ session, needsConfirmation: false }),
      signUp: async () => {
        called = true;
        return { session, needsConfirmation: true };
      },
      getCurrentUser: async () => currentUser,
    });

    const response = await app.inject({
      method: "POST",
      url: "/api/auth/sign-up",
      payload: {
        email: "student@example.com",
        password: "long-password",
        full_name: "Student User",
        department_slug: "former-department",
        level: "300",
      },
    });

    assert.equal(response.statusCode, 400);
    assert.equal(called, false);
  });

  it("returns a Supabase session for a valid sign-up", async () => {
    let receivedInput: SignUpInput | undefined;
    const app = await makeServer({
      signIn: async () => ({ session, needsConfirmation: false }),
      signUp: async (input) => {
        receivedInput = input;
        return { session: null, needsConfirmation: true };
      },
      getCurrentUser: async () => currentUser,
    });

    const response = await app.inject({
      method: "POST",
      url: "/api/auth/sign-up",
      payload: {
        email: "  STUDENT@example.com ",
        password: "long-password",
        full_name: "Student User",
        department_slug: "botany",
        level: "300",
      },
    });

    assert.equal(response.statusCode, 201);
    assert.equal(receivedInput?.email, "student@example.com");
    assert.deepEqual(response.json(), { session: null, needsConfirmation: true });
  });

  it("returns a session for valid sign-in", async () => {
    let receivedInput: SignInInput | undefined;
    const app = await makeServer({
      signIn: async (input) => {
        receivedInput = input;
        return { session, needsConfirmation: false };
      },
      signUp: async () => ({ session, needsConfirmation: false }),
      getCurrentUser: async () => currentUser,
    });

    const response = await app.inject({
      method: "POST",
      url: "/api/auth/sign-in",
      payload: { email: "student@example.com", password: "long-password" },
    });

    assert.equal(response.statusCode, 200);
    assert.equal(receivedInput?.email, "student@example.com");
    assert.deepEqual(response.json(), { session, needsConfirmation: false });
  });

  it("requires and verifies a bearer token for the current-user endpoint", async () => {
    let receivedToken: string | undefined;
    const app = await makeServer({
      signIn: async () => ({ session, needsConfirmation: false }),
      signUp: async () => ({ session, needsConfirmation: false }),
      getCurrentUser: async (token) => {
        receivedToken = token;
        return currentUser;
      },
    });

    const unauthenticated = await app.inject({ method: "GET", url: "/api/auth/me" });
    assert.equal(unauthenticated.statusCode, 401);

    const authenticated = await app.inject({
      method: "GET",
      url: "/api/auth/me",
      headers: { authorization: "Bearer verified-token" },
    });
    assert.equal(authenticated.statusCode, 200);
    assert.equal(receivedToken, "verified-token");
    assert.deepEqual(authenticated.json(), { user: currentUser });
  });

  it("rate-limits repeated sign-in requests", async () => {
    const app = await makeServer({
      signIn: async () => ({ session, needsConfirmation: false }),
      signUp: async () => ({ session, needsConfirmation: false }),
      getCurrentUser: async () => currentUser,
    });

    const responses = await Promise.all(
      Array.from({ length: 6 }, () =>
        app.inject({
          method: "POST",
          url: "/api/auth/sign-in",
          payload: { email: "student@example.com", password: "long-password" },
        }),
      ),
    );

    assert.equal(responses.filter((response) => response.statusCode === 200).length, 5);
    assert.equal(responses.filter((response) => response.statusCode === 429).length, 1);
  });

  it("sends a validated contact message through the mail service", async () => {
    let receivedInput: ContactMessageInput | undefined;
    const app = await makeServer(
      {
        signIn: async () => ({ session, needsConfirmation: false }),
        signUp: async () => ({ session, needsConfirmation: false }),
        getCurrentUser: async () => currentUser,
      },
      {
        sendNotification: async (input) => {
          receivedInput = input;
        },
      },
    );

    const response = await app.inject({
      method: "POST",
      url: "/api/contact",
      payload: {
        name: "Student User",
        email: "  STUDENT@example.com ",
        category: "General enquiry",
        subject: "Question about resources",
        message: "Please let me know where to find the course resources.",
      },
    });

    assert.equal(response.statusCode, 202);
    assert.equal(receivedInput?.email, "student@example.com");
    assert.deepEqual(response.json(), { accepted: true });
  });

  it("rejects invalid contact data before calling the mail service", async () => {
    let called = false;
    const app = await makeServer(
      {
        signIn: async () => ({ session, needsConfirmation: false }),
        signUp: async () => ({ session, needsConfirmation: false }),
        getCurrentUser: async () => currentUser,
      },
      {
        sendNotification: async () => {
          called = true;
        },
      },
    );

    const response = await app.inject({
      method: "POST",
      url: "/api/contact",
      payload: {
        name: "A",
        email: "invalid",
        category: "not-a-category",
        subject: "",
        message: "short",
      },
    });

    assert.equal(response.statusCode, 400);
    assert.equal(called, false);
  });

  it("returns a client error for malformed JSON instead of an internal server error", async () => {
    const app = await makeServer({
      signIn: async () => ({ session, needsConfirmation: false }),
      signUp: async () => ({ session, needsConfirmation: false }),
      getCurrentUser: async () => currentUser,
    });

    const response = await app.inject({
      method: "POST",
      url: "/api/contact",
      headers: { "content-type": "application/json" },
      payload: "{invalid",
    });

    assert.equal(response.statusCode, 400);
    assert.deepEqual(response.json(), { error: { message: "Invalid request." } });
  });

  it("reports when Resend is not configured instead of accepting the email", async () => {
    const app = await makeServer({
      signIn: async () => ({ session, needsConfirmation: false }),
      signUp: async () => ({ session, needsConfirmation: false }),
      getCurrentUser: async () => currentUser,
    });

    const response = await app.inject({
      method: "POST",
      url: "/api/contact",
      payload: {
        name: "Student User",
        email: "student@example.com",
        category: "General enquiry",
        subject: "Question about resources",
        message: "Please let me know where to find the course resources.",
      },
    });

    assert.equal(response.statusCode, 503);
    assert.deepEqual(response.json(), {
      error: { message: "Contact email notifications aren't configured yet." },
    });
  });

  it("keeps the API available when the Resend key exists but no sender is configured", async () => {
    const app = await makeServer(
      {
        signIn: async () => ({ session, needsConfirmation: false }),
        signUp: async () => ({ session, needsConfirmation: false }),
        getCurrentUser: async () => currentUser,
      },
      undefined,
      { ...config, RESEND_API_KEY: "test-only-key" },
    );

    const response = await app.inject({
      method: "POST",
      url: "/api/contact",
      payload: {
        name: "Student User",
        email: "student@example.com",
        category: "General enquiry",
        subject: "Question about resources",
        message: "Please let me know where to find the course resources.",
      },
    });

    assert.equal(response.statusCode, 503);
    assert.deepEqual(response.json(), {
      error: { message: "A Resend sender address isn't configured yet." },
    });
  });
});

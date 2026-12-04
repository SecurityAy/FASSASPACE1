import Fastify, { type FastifyInstance } from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import rateLimit from "@fastify/rate-limit";
import { apiErrorSchema } from "@fassa/shared";
import type { ApiConfig } from "./config/env.js";
import { AuthOperationError, type AuthService } from "./modules/auth/auth.service.js";
import { registerAuthRoutes } from "./modules/auth/auth.routes.js";
import {
  ContactEmailError,
  createResendContactEmailService,
  type ContactEmailService,
} from "./modules/contact/contact.service.js";
import { registerContactRoutes } from "./modules/contact/contact.routes.js";

export async function buildApp(
  config: ApiConfig,
  authService: AuthService,
  logger = false,
  contactEmailService: ContactEmailService = createResendContactEmailService(config),
): Promise<FastifyInstance> {
  const app = Fastify({ logger, bodyLimit: 16 * 1024 });

  await app.register(helmet);
  await app.register(cors, { origin: config.WEB_ORIGIN });
  await app.register(rateLimit, { global: false });

  app.setErrorHandler((error, request, reply) => {
    if (error instanceof AuthOperationError) {
      return reply.code(error.statusCode).send(apiErrorSchema.parse({ error: { message: error.message } }));
    }
    if (error instanceof ContactEmailError) {
      return reply.code(error.statusCode).send(apiErrorSchema.parse({ error: { message: error.message } }));
    }
    if (error instanceof Error && "statusCode" in error && error.statusCode === 429) {
      return reply
        .code(429)
        .send(apiErrorSchema.parse({ error: { message: "Too many attempts. Please wait and try again." } }));
    }
    if (
      error instanceof Error &&
      "statusCode" in error &&
      typeof error.statusCode === "number" &&
      error.statusCode >= 400 &&
      error.statusCode < 500
    ) {
      return reply.code(error.statusCode).send(apiErrorSchema.parse({ error: { message: "Invalid request." } }));
    }
    request.log.error({ err: error }, "Unhandled API request error");
    return reply.code(500).send({ error: { message: "An unexpected error occurred." } });
  });

  const healthCheck = async () => ({ status: "ok" });
  app.get("/health", healthCheck);
  app.get("/api/health", healthCheck);
  await app.register(async (api) => registerAuthRoutes(api, { authService }), { prefix: "/api/auth" });
  await app.register(async (api) => registerContactRoutes(api, contactEmailService), { prefix: "/api" });

  return app;
}

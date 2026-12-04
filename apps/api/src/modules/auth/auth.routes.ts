import type { FastifyInstance } from "fastify";
import { authResultSchema, signInSchema, signUpSchema } from "@fassa/shared";
import { AuthOperationError, type AuthService } from "./auth.service.js";

interface AuthRoutesOptions {
  authService: AuthService;
}

function bearerToken(authorization: string | undefined) {
  const match = authorization?.match(/^Bearer\s+([^\s]+)$/i);
  return match?.[1];
}

export async function registerAuthRoutes(app: FastifyInstance, { authService }: AuthRoutesOptions) {
  app.post(
    "/sign-up",
    { config: { rateLimit: { max: 5, timeWindow: "15 minutes" } } },
    async (request, reply) => {
      const parsed = signUpSchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.code(400).send({ error: { message: "Please check the submitted information." } });
      }
      const result = authResultSchema.parse(await authService.signUp(parsed.data));
      return reply.code(201).send(result);
    },
  );

  app.post(
    "/sign-in",
    { config: { rateLimit: { max: 5, timeWindow: "15 minutes" } } },
    async (request, reply) => {
      const parsed = signInSchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.code(400).send({ error: { message: "Enter a valid email address and password." } });
      }
      const result = authResultSchema.parse(await authService.signIn(parsed.data));
      return reply.send(result);
    },
  );

  app.get("/me", async (request, reply) => {
    const token = bearerToken(request.headers.authorization);
    if (!token) {
      throw new AuthOperationError(401, "A valid bearer token is required.");
    }
    return reply.send({ user: await authService.getCurrentUser(token) });
  });
}

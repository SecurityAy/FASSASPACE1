import type { IncomingMessage, ServerResponse } from "node:http";
import { buildApp } from "./app.js";
import { loadConfig } from "./config/env.js";
import { createSupabaseAuthService } from "./modules/auth/auth.service.js";

const appPromise = (async () => {
  const config = loadConfig();
  const app = await buildApp(config, createSupabaseAuthService(config), true);
  await app.ready();
  return app;
})();

export default async function vercelHandler(
  request: IncomingMessage,
  response: ServerResponse,
): Promise<void> {
  const app = await appPromise;
  app.routing(request, response);
}

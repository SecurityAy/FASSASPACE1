import "dotenv/config";
import { buildApp } from "./app.js";
import { loadConfig } from "./config/env.js";
import { createSupabaseAuthService } from "./modules/auth/auth.service.js";

async function start() {
  const config = loadConfig();
  const app = await buildApp(config, createSupabaseAuthService(config), true);

  try {
    await app.listen({ port: config.PORT, host: "0.0.0.0" });
  } catch (error) {
    app.log.error({ err: error }, "Unable to start API server");
    process.exitCode = 1;
  }
}

void start();

import { cors } from "@elysiajs/cors";
import { swagger } from "@elysiajs/swagger";
import { Elysia } from "elysia";
import { env } from "./config/env";
import { systemModule } from "./modules/system";

export const app = new Elysia()
  .use(cors({ origin: env.allowedOrigins }))
  .use(swagger({
    documentation: {
      info: {
        title: "TS Forum API",
        version: "0.1.0"
      }
    },
    path: "/docs"
  }))
  .get("/", () => ({
    docs: "/docs",
    health: "/api/health",
    name: "TS Forum API"
  }))
  .use(systemModule);

export type App = typeof app;

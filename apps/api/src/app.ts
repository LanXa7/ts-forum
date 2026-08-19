import { openapi } from "@elysia/openapi"
import { cors } from "@elysiajs/cors"
import { Elysia, type AnyElysia } from "elysia"
import { env } from "./config/env"
import { systemModule } from "./modules/system"

const asPlugin = (plugin: unknown): AnyElysia => plugin as AnyElysia

export const app = new Elysia()
    .use(asPlugin(cors({ origin: env.allowedOrigins })))
    .use(
        asPlugin(
            openapi({
                documentation: {
                    info: {
                        title: "TS Forum API",
                        version: "0.1.0",
                    },
                },
                path: "/docs",
            }),
        ),
    )
    .get("/", () => ({
        docs: "/docs",
        health: "/api/health",
        name: "TS Forum API",
    }))
    .use(systemModule)

export type App = typeof app

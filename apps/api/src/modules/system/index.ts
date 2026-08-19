import { Elysia } from "elysia"
import type { ApiInfo, HealthResponse } from "@ts-forum/shared"

export const systemModule = new Elysia({ prefix: "/api" })
    .get("", (): ApiInfo => ({
        name: "TS Forum API",
        version: "0.1.0",
    }))
    .get("/health", (): HealthResponse => ({
        service: "api",
        status: "ok",
        timestamp: new Date().toISOString(),
    }))

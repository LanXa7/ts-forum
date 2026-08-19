import { describe, expect, it } from "bun:test"
import { app } from "../src/app"

describe("system module", () => {
    it("reports API health", async () => {
        const response = await app.handle(
            new Request("http://localhost/api/health"),
        )
        const body = await response.json()

        expect(response.status).toBe(200)
        expect(body).toMatchObject({ service: "api", status: "ok" })
    })
})

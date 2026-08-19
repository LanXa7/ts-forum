const toPort = (value: string | undefined) => {
    const port = Number(value ?? 3000)

    if (!Number.isInteger(port) || port < 1 || port > 65535) {
        throw new Error("API_PORT must be an integer between 1 and 65535")
    }

    return port
}

const toSnowflakeNodeId = (name: string, value: string | undefined) => {
    if (value === undefined) {
        return undefined
    }

    const id = Number(value)

    if (!Number.isInteger(id) || id < 0 || id > 15) {
        throw new Error(`${name} must be an integer between 0 and 15`)
    }

    return id
}

export const env = {
    port: toPort(Bun.env.API_PORT),
    allowedOrigins: [
        Bun.env.WEB_ORIGIN ?? "http://localhost:5173",
        Bun.env.ADMIN_ORIGIN ?? "http://localhost:5174",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5174",
    ],
    snowflake: {
        processId: toSnowflakeNodeId(
            "SNOWFLAKE_PROCESS_ID",
            Bun.env.SNOWFLAKE_PROCESS_ID,
        ),
        workerId: toSnowflakeNodeId(
            "SNOWFLAKE_WORKER_ID",
            Bun.env.SNOWFLAKE_WORKER_ID,
        ),
    },
}

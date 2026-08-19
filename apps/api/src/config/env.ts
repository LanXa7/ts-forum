const toPort = (value: string | undefined) => {
  const port = Number(value ?? 3000);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("API_PORT must be an integer between 1 and 65535");
  }

  return port;
};

export const env = {
  port: toPort(Bun.env.API_PORT),
  allowedOrigins: [
    Bun.env.WEB_ORIGIN ?? "http://localhost:5173",
    Bun.env.ADMIN_ORIGIN ?? "http://localhost:5174",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174"
  ]
};

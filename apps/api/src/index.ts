import { app } from "./app"
import { env } from "./config/env"
import { configureSnowflake } from "./model"

configureSnowflake(env.snowflake)

app.listen(env.port)

console.log(`TS Forum API is running at http://localhost:${env.port}`)

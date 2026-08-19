import { fileURLToPath, URL } from "node:url"
import vue from "@vitejs/plugin-vue"
import { defineConfig } from "vite"
import VueRouter from "unplugin-vue-router/vite"

export default defineConfig({
    plugins: [VueRouter({ routesFolder: "src/pages", watch: false }), vue()],
    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./src", import.meta.url)),
        },
    },
    server: {
        watch: {
            usePolling: true,
            interval: 500,
        },
    },
})

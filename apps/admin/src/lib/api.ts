import { createForumApi } from "@ts-forum/api-client"

export const api = createForumApi({
    baseURL: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000",
    getAccessToken: () => localStorage.getItem("admin_access_token"),
})

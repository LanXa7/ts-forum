import { createAlova } from "alova"
import adapterFetch from "alova/fetch"
import type { ApiInfo, HealthResponse } from "@ts-forum/shared"

export interface ForumApiOptions {
    baseURL: string
    getAccessToken?: () => string | null | undefined
}

export const createForumApi = ({
    baseURL,
    getAccessToken,
}: ForumApiOptions) => {
    const alova = createAlova({
        baseURL,
        requestAdapter: adapterFetch(),
        beforeRequest(method) {
            const token = getAccessToken?.()

            if (token) {
                method.config.headers.Authorization = `Bearer ${token}`
            }
        },
        responded: async (response) => {
            if (!response.ok) {
                throw new Error(`Request failed with status ${response.status}`)
            }

            return response.json()
        },
    })

    return {
        info: () => alova.Get<ApiInfo>("/api").send(),
        health: () => alova.Get<HealthResponse>("/api/health").send(),
    }
}

export type ForumApi = ReturnType<typeof createForumApi>
export type { ApiInfo, HealthResponse } from "@ts-forum/shared"

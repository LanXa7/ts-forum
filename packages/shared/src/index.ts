export interface ApiInfo {
    name: string
    version: string
}

export interface HealthResponse {
    service: "api"
    status: "ok"
    timestamp: string
}

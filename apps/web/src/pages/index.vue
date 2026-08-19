<script setup lang="ts">
import { computed, onMounted, ref } from "vue"
import type { HealthResponse } from "@ts-forum/api-client"
import { api } from "@/lib/api"

const health = ref<HealthResponse>()
const error = ref<string>()
const loading = ref(true)

const statusText = computed(() => {
    if (loading.value) return "正在连接后端"
    if (error.value) return "后端连接失败"
    return "后端运行正常"
})

onMounted(async () => {
    try {
        health.value = await api.health()
    } catch (reason) {
        error.value = reason instanceof Error ? reason.message : "未知错误"
    } finally {
        loading.value = false
    }
})
</script>

<template>
    <section class="forum-home">
        <div class="page-heading">
            <p class="eyebrow">社区动态</p>
            <h1>论坛首页</h1>
            <p>用户端已经就绪，后续主题列表、搜索和通知将在这里迁移。</p>
        </div>

        <div class="status-row" :class="{ failed: error }" role="status">
            <span class="status-dot" aria-hidden="true" />
            <div>
                <strong>{{ statusText }}</strong>
                <small v-if="health"
                    >检查时间
                    {{ new Date(health.timestamp).toLocaleString() }}</small
                >
                <small v-else-if="error">{{ error }}</small>
            </div>
        </div>

        <div class="empty-feed">
            <h2>还没有主题</h2>
            <p>论坛业务迁移后，最新主题会显示在这里。</p>
        </div>
    </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue"
import type { HealthResponse } from "@ts-forum/api-client"
import { api } from "@/lib/api"

const health = ref<HealthResponse>()
const error = ref<string>()

onMounted(async () => {
    try {
        health.value = await api.health()
    } catch (reason) {
        error.value = reason instanceof Error ? reason.message : "未知错误"
    }
})
</script>

<template>
    <section class="dashboard">
        <div class="heading-row">
            <div>
                <p>工作区</p>
                <h1>系统概览</h1>
            </div>
            <div class="api-state" :class="{ failed: error }">
                <span aria-hidden="true" />
                {{ health ? "API 正常" : error ? "API 异常" : "检查中" }}
            </div>
        </div>

        <div class="metrics">
            <article>
                <span>用户</span>
                <strong>--</strong>
                <small>等待数据模块迁移</small>
            </article>
            <article>
                <span>主题</span>
                <strong>--</strong>
                <small>等待论坛模块迁移</small>
            </article>
            <article>
                <span>待审核</span>
                <strong>--</strong>
                <small>等待审核模块迁移</small>
            </article>
        </div>

        <section class="activity">
            <h2>近期活动</h2>
            <p>
                管理端已连接共享 Alova
                请求模块。业务接口接入后，活动记录将在这里显示。
            </p>
        </section>
    </section>
</template>

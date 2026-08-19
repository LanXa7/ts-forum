# TS Forum

基于 Bun Workspace 的论坛项目，包含 ElysiaJS 后端、Vue 3 用户端和 Vue 3 管理端。

## 开发环境

```bash
bun install
bun run dev
```

也可以分别运行 `bun run dev:api`、`bun run dev:web` 和 `bun run dev:admin`。

`src/pages` 会在开发服务器启动时生成路由；新增或删除页面文件后需要重启对应的前端开发服务器，编辑已有页面仍支持热更新。

默认地址：

- API: `http://localhost:3000`
- 用户端: `http://localhost:5173`
- 管理端: `http://localhost:5174`

两个前端都使用 `unplugin-vue-router` 文件路由，并通过 `@ts-forum/api-client` 中的 Alova 实例访问后端。

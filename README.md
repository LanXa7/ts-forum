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

## 包结构

项目使用 Bun Workspace 管理应用和共享包：

```text
ts-forum/
├── apps/
│   ├── api/                         # @ts-forum/api
│   │   ├── src/
│   │   │   ├── config/              # 环境变量和运行配置
│   │   │   ├── modules/             # 认证、账户、论坛、管理等业务模块
│   │   │   ├── infrastructure/      # 数据库、缓存、队列、对象存储适配层
│   │   │   ├── shared/              # 错误、权限、插件等后端公共模块
│   │   │   ├── app.ts               # Elysia 应用组装入口
│   │   │   └── index.ts             # Bun 启动入口
│   │   └── tests/
│   ├── web/                         # @ts-forum/web，用户端
│   │   └── src/
│   │       ├── pages/               # 文件路由页面
│   │       ├── components/          # 用户端组件
│   │       ├── composables/         # 用户端组合式逻辑
│   │       ├── stores/              # Pinia 状态
│   │       ├── lib/api.ts           # 用户端 Alova 客户端
│   │       └── main.ts
│   └── admin/                       # @ts-forum/admin，管理端
│       └── src/
│           ├── pages/               # 文件路由页面
│           ├── components/          # 管理端组件
│           ├── composables/         # 管理端组合式逻辑
│           ├── stores/              # Pinia 状态
│           ├── lib/api.ts           # 管理端 Alova 客户端
│           └── main.ts
├── packages/
│   ├── api-client/                  # @ts-forum/api-client
│   │   └── src/index.ts             # Alova 实例、鉴权和响应处理
│   └── shared/                      # @ts-forum/shared
│       └── src/index.ts             # 前后端共享类型和常量
├── infrastructure/                  # Docker Compose 和本地依赖配置
├── package.json                     # Workspace 脚本
├── tsconfig.base.json               # 共享 TypeScript 配置
└── bun.lock                         # Bun 依赖锁定文件
```

### 包之间的依赖关系

```text
@ts-forum/web   ─┐
                 ├──> @ts-forum/api-client ───> @ts-forum/shared
@ts-forum/admin ─┘

@ts-forum/api ───────> @ts-forum/shared
```

- `apps/api` 只负责后端业务和基础设施适配，不放置前端代码。
- `apps/web` 和 `apps/admin` 是两个独立的 Vue 3 + Vite 应用，可以分别部署。
- `packages/api-client` 统一处理 Alova 请求、API 基础地址和 Bearer Token。
- `packages/shared` 只放置无运行时副作用的 TypeScript 类型和常量。
- 新增业务时，优先放入对应应用的业务模块；只有两个应用确实需要共享时，才提取到 `packages/`。

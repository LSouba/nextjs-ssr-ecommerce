# Next.js SSR 电商项目

这是一个基于 Next.js 14 构建的服务端渲染（SSR）电商平台项目，展示了现代 Web 开发的最佳实践。

## 项目特性

### 🚀 核心功能

- **服务端渲染 (SSR)**: 所有页面都使用 Next.js App Router 的 SSR 功能
- **动态路由**: 支持产品详情页和分类页的动态路由
- **静态生成优化**: 使用 `generateStaticParams` 预生成静态页面
- **API 路由**: RESTful API 接口，支持产品查询和搜索
- **SEO 优化**: 使用 `generateMetadata` 为每个页面生成元数据
- **TypeScript**: 完整的类型安全支持

### 📁 项目结构

```
├── app/                    # Next.js App Router
│   ├── api/               # API 路由
│   │   └── products/      # 产品 API
│   ├── categories/        # 分类页面（动态路由）
│   ├── products/          # 产品页面
│   │   └── [id]/         # 产品详情页（动态路由）
│   ├── layout.tsx         # 根布局
│   ├── page.tsx           # 首页
│   ├── globals.css        # 全局样式
│   └── not-found.tsx      # 404 页面
├── lib/                   # 工具函数和数据层
│   └── data.ts           # 数据获取函数
├── next.config.js         # Next.js 配置
├── tsconfig.json          # TypeScript 配置
└── package.json           # 项目依赖
```

## 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **样式**: CSS Modules + 全局 CSS
- **部署**: 支持 Vercel、Docker 等平台

## 快速开始

### 安装依赖

```bash
npm install
# 或
yarn install
# 或
pnpm install
```

### 开发模式

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看项目

### 构建生产版本

```bash
npm run build
npm start
```

## 页面说明

### 首页 (`/`)
- 展示精选产品
- 使用 SSR 获取数据
- 响应式设计

### 产品列表页 (`/products`)
- 显示所有产品
- 服务端渲染
- 产品卡片网格布局

### 产品详情页 (`/products/[id]`)
- 动态路由
- 使用 `generateStaticParams` 预生成
- SEO 优化的元数据
- 产品详细信息展示

### 分类页面 (`/categories/[slug]`)
- 动态路由
- 按分类筛选产品
- 支持 electronics、clothing、home 三个分类

## API 接口

### GET `/api/products`
获取所有产品或搜索产品

**查询参数:**
- `q` (可选): 搜索关键词

**示例:**
```bash
# 获取所有产品
GET /api/products

# 搜索产品
GET /api/products?q=笔记本
```

### GET `/api/products/[id]`
获取单个产品详情

**示例:**
```bash
GET /api/products/1
```

## SSR 实现要点

1. **服务端数据获取**: 所有页面组件都是 async 函数，在服务端获取数据
2. **静态生成优化**: 使用 `generateStaticParams` 预生成静态页面
3. **元数据生成**: 使用 `generateMetadata` 为每个页面生成 SEO 元数据
4. **错误处理**: 使用 `notFound()` 处理未找到的资源

## 项目亮点

✅ 完整的 SSR 实现
✅ TypeScript 类型安全
✅ 响应式设计
✅ SEO 优化
✅ 代码结构清晰
✅ 最佳实践遵循
✅ API 路由设计
✅ 错误处理完善

## 部署

### Vercel 部署

```bash
npm install -g vercel
vercel
```

### Docker 部署

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 开发说明

本项目展示了以下 Next.js SSR 核心概念：

1. **App Router**: 使用 Next.js 14 的新 App Router
2. **Server Components**: 默认所有组件都是服务端组件
3. **数据获取**: 在服务端直接获取数据，无需客户端请求
4. **动态路由**: 使用 `[id]` 和 `[slug]` 实现动态路由
5. **API Routes**: 创建 RESTful API 接口
6. **元数据**: 使用 Metadata API 优化 SEO

## 许可证

MIT License


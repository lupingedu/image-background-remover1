# AI 背景去除工具

基于 Next.js + Tailwind CSS + Remove.bg API 的图片背景去除工具。

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)

## ✨ 功能特性

- 🖼️ 一键去除图片背景
- 📤 支持拖拽上传和点击上传
- 🔐 API Key 本地存储，安全可靠
- 📱 响应式设计，支持移动端
- ⚡ 快速处理，平均 2-5 秒
- 💯 免费开源

## 🚀 快速开始

### 1. 安装依赖

```bash
cd bg-remover-app
npm install
```

### 2. 获取 API Key

1. 访问 [Remove.bg API](https://www.remove.bg/api)
2. 注册账号并获取免费 API Key（每月 50 次免费调用）
3. 复制 API Key

### 3. 开发运行

```bash
npm run dev
```

打开 http://localhost:3000 即可使用。

### 4. 构建部署

```bash
npm run build
```

构建后的静态文件在 `dist` 目录，可直接部署到 Cloudflare Pages。

## 📦 部署到 Cloudflare Pages

### 方式一：Git 集成（推荐）

1. 将代码推送到 GitHub
2. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com)
3. 进入 Pages → Create a project
4. 连接 GitHub 仓库
5. 构建设置：
   - Framework preset: **Next.js (Static HTML Export)**
   - Build command: `npm run build`
   - Build output directory: `dist`
6. 点击 Deploy

### 方式二：直接上传

```bash
npm run build
# 然后将 dist 文件夹拖拽到 Cloudflare Pages 控制台
```

## 🛠️ 技术栈

- **框架**: [Next.js 14](https://nextjs.org/) (Static Export)
- **样式**: [Tailwind CSS](https://tailwindcss.com/)
- **图标**: [Lucide React](https://lucide.dev/)
- **API**: [Remove.bg API](https://www.remove.bg/api)
- **部署**: Cloudflare Pages

## 📁 项目结构

```
bg-remover-app/
├── components/
│   ├── ApiKeyInput.tsx      # API Key 输入组件
│   ├── ImageUploader.tsx    # 图片上传组件
│   └── ResultViewer.tsx     # 结果展示组件
├── pages/
│   ├── _app.tsx             # 应用入口
│   └── index.tsx            # 主页面
├── styles/
│   └── globals.css          # 全局样式
├── package.json
├── next.config.js           # Next.js 配置（静态导出）
├── tailwind.config.js       # Tailwind 配置
└── tsconfig.json            # TypeScript 配置
```

## ⚙️ 配置说明

### 环境变量（可选）

如需配置默认 API Key（不推荐用于公开站点）：

创建 `.env.local`:
```
NEXT_PUBLIC_DEFAULT_API_KEY=your_api_key_here
```

### 自定义域名

1. 在 Cloudflare Pages 项目设置中添加自定义域名
2. 按提示配置 DNS 记录
3. 自动获得 HTTPS 证书

## 📝 使用说明

1. **输入 API Key**: 在页面顶部输入你的 Remove.bg API Key，仅保存在本地浏览器
2. **上传图片**: 拖拽或点击上传图片（支持 JPG/PNG，最大 12MB）
3. **自动处理**: 上传后自动开始去除背景
4. **下载结果**: 处理完成后点击"下载结果"保存 PNG 文件

## 🔒 隐私说明

- API Key 仅存储在浏览器 localStorage，不会上传到任何服务器
- 图片直接发送到 Remove.bg API 处理，不经过中间服务器
- 处理后的图片 URL 为本地 Blob URL，页面刷新后失效

## 🐛 常见问题

### Q: 提示 "API 额度已用完"
A: Remove.bg 免费账户每月 50 次调用额度。如需更多额度，请升级付费计划或更换 API Key。

### Q: 处理失败
A: 请检查：
- API Key 是否正确
- 图片格式是否为 JPG/PNG
- 图片大小是否超过 12MB
- 网络连接是否正常

### Q: 如何更换 API Key？
A: 清空 API Key 输入框，输入新的 Key 会自动保存。

## 📄 开源协议

MIT License

## 🙏 致谢

- [Remove.bg](https://www.remove.bg/) - 提供背景去除 API
- [Next.js](https://nextjs.org/) - React 框架
- [Tailwind CSS](https://tailwindcss.com/) - CSS 框架

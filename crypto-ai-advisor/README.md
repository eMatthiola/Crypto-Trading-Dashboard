# 🚀 Crypto AI Advisor - 加密货币智能投资仪表板

一个现代化的全栈加密货币投资分析平台，集成 AI 智能建议功能。

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8)

## ✨ 核心功能

### 📊 实时加密货币数据展示
- 热门币种实时价格和涨跌幅监控
- 精美的卡片式展示，支持点击查看详情
- 7 天价格走势图表（交互式）
- 市值、24h 交易量等关键指标
- 自动刷新（30 秒间隔）+ 手动刷新

### 🤖 AI 投资建议
- 基于实时市场数据生成专业分析
- 支持自定义问题（如"现在适合买入 BTC 吗？"）
- 使用 OpenAI GPT-4 技术驱动
- 智能风险提示

## 🛠️ 技术栈

### 前端
- **Next.js 14** (App Router) - React 框架
- **TypeScript** - 类型安全
- **Tailwind CSS** - 原子化 CSS
- **shadcn/ui** - 高质量 UI 组件库
- **Recharts** - 数据可视化
- **Framer Motion** - 流畅动画
- **Lucide Icons** - 图标库

### 后端
- **Next.js API Routes** - 无服务器 API
- **OpenAI API** - AI 智能分析
- **CoinGecko API** - 加密货币数据源

## 📦 快速开始

### 1. 克隆项目
\`\`\`bash
git clone <your-repo-url>
cd crypto-ai-advisor
\`\`\`

### 2. 安装依赖
\`\`\`bash
npm install
\`\`\`

### 3. 配置环境变量
创建 \`.env.local\` 文件：
\`\`\`bash
cp .env.local.example .env.local
\`\`\`

编辑 \`.env.local\`，添加你的 OpenAI API Key：
\`\`\`
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxx
\`\`\`

> 获取 API Key：[OpenAI Platform](https://platform.openai.com/api-keys)

### 4. 运行开发服务器
\`\`\`bash
npm run dev
\`\`\`

访问 [http://localhost:3000](http://localhost:3000) 查看效果！

## 🎨 项目结构

\`\`\`
crypto-ai-advisor/
├── app/
│   ├── api/
│   │   ├── crypto/          # 加密货币数据 API
│   │   └── ai/              # AI 建议 API
│   ├── page.tsx             # 主页面
│   └── globals.css          # 全局样式
├── components/
│   ├── dashboard/
│   │   ├── CryptoCard.tsx   # 加密货币卡片
│   │   ├── AIAdvisor.tsx    # AI 建议组件
│   │   └── PriceChart.tsx   # 价格图表
│   └── ui/                  # shadcn/ui 组件
├── lib/
│   └── services/
│       └── coingecko.ts     # CoinGecko API 服务
├── types/
│   └── crypto.ts            # TypeScript 类型定义
└── README.md
\`\`\`

## 🌟 核心特性展示

### 响应式设计
- 完美适配桌面、平板、移动设备
- 流畅的动画和交互效果

### 实时数据
- 每 30 秒自动刷新市场数据
- 支持手动刷新

### 美观的 UI
- 现代化渐变背景
- 毛玻璃效果（backdrop-blur）
- 平滑的动画过渡

### 性能优化
- Next.js 14 App Router（服务端渲染）
- 数据缓存和优化

## 🚀 部署

### Vercel（推荐）
1. 推送代码到 GitHub
2. 访问 [Vercel](https://vercel.com)
3. 导入项目并设置环境变量
4. 一键部署

### 其他平台
也可部署到 Netlify、AWS、Azure 等平台。

## 📝 待优化功能

- [ ] 用户认证系统
- [ ] 个人投资组合追踪
- [ ] 价格提醒功能
- [ ] 更多数据源集成
- [ ] 历史建议记录
- [ ] 多语言支持

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## ⚠️ 免责声明

本项目仅供学习和展示使用，所有投资建议仅供参考，不构成实际投资建议。加密货币投资有风险，请谨慎决策。

## 📄 许可证

MIT License

---

**作者**: Reiner Li
**联系方式**: liyouwei654321@gmail.com
**项目用途**: 全栈求职作品集

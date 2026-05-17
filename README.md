# AI 文案工具站 - 自动部署配置

## 部署平台支持

### Vercel（推荐）

#### 方式 1：GitHub 自动部署（推荐）

1. 将代码推送到 GitHub 仓库
2. 访问 [vercel.com](https://vercel.com)
3. 点击 "Import Project"
4. 选择你的 GitHub 仓库
5. 配置环境变量（参考 `.env.example`）
6. 点击 "Deploy"

#### 方式 2：CLI 部署

```bash
# 安装 Vercel CLI
npm install -g vercel

# 登录
vercel login

# 部署
vercel

# 生产环境部署
vercel --prod
```

### 其他平台

#### Netlify

1. 连接 GitHub 仓库
2. 构建命令：`npm run build`
3. 输出目录：`dist`
4. 配置环境变量

#### Railway

```bash
# 安装 Railway CLI
npm install -g @railway/cli

# 登录
railway login

# 初始化项目
railway init

# 部署
railway up
```

## 环境变量配置

在部署平台的环境变量设置中添加以下内容：

```env
# Supabase
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
SUPABASE_URL=your_supabase_url

# OpenAI
OPENAI_API_KEY=your_openai_api_key

# Stripe
STRIPE_SECRET_KEY=sk_live_xxxx
STRIPE_PUBLISHABLE_KEY=pk_live_xxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxx

# Alipay
ALIPAY_APP_ID=your_app_id
ALIPAY_PRIVATE_KEY=your_private_key
ALIPAY_PUBLIC_KEY=your_public_key

# Server
NODE_ENV=production
FRONTEND_URL=https://your-domain.com
```

## 自动部署工作流程

### 当代码推送时

```yaml
# .github/workflows/deploy.yml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
        env:
          VITE_SUPABASE_URL: ${{ secrets.VITE_SUPABASE_URL }}
          VITE_SUPABASE_ANON_KEY: ${{ secrets.VITE_SUPABASE_ANON_KEY }}
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

### 配置 GitHub Secrets

在 GitHub 仓库的 Settings → Secrets 中添加：

- `VERCEL_TOKEN` - 从 Vercel 获取
- `VERCEL_ORG_ID` - 从 Vercel 项目设置获取
- `VERCEL_PROJECT_ID` - 从 Vercel 项目设置获取
- 其他环境变量

## 监控和维护

### 日志查看

```bash
# Vercel 日志
vercel logs your-project

# 实时日志
vercel logs your-project --follow
```

### 回滚

```bash
# 查看部署历史
vercel list

# 回滚到指定版本
vercel rollback deployment-id
```

## 故障排除

### 常见问题

1. **构建失败**
   - 检查环境变量是否正确配置
   - 确保 Node.js 版本兼容
   - 查看构建日志定位问题

2. **API 无法访问**
   - 确认后端服务是否正常运行
   - 检查 CORS 配置
   - 验证 API 密钥是否正确

3. **数据库连接失败**
   - 检查 Supabase 连接信息
   - 确认 RLS 策略配置
   - 验证服务角色密钥

## 联系我

如果遇到问题，我可以帮你：

1. ✅ 修复代码问题
2. ✅ 优化性能
3. ✅ 添加新功能
4. ✅ 配置部署流程
5. ✅ 排查线上问题

只需告诉我具体问题，我会立即帮你处理！


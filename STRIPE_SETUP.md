# Stripe 支付系统配置指南

## 第一步：注册 Stripe 账号

1. 访问 [Stripe 官网](https://dashboard.stripe.com/register)
2. 使用邮箱或 Google 账号注册
3. 完成邮箱验证

## 第二步：获取 API 密钥

1. 登录 Stripe Dashboard
2. 点击左侧菜单 **Developers** → **API keys**
3. 复制以下密钥：
   - **Publishable key**（以 `pk_test_` 开头）→ 前端使用
   - **Secret key**（以 `sk_test_` 开头）→ 后端使用

**注意**：测试模式下使用 `pk_test_` 和 `sk_test_`，上线后切换到 `pk_live_` 和 `sk_live_`

## 第三步：配置 Webhook

Webhook 用于接收支付成功的通知。

### 3.1 安装 Stripe CLI（本地开发）

Windows 用户：
1. 下载 [Stripe CLI](https://github.com/stripe/stripe-cli/releases/latest)
2. 解压并运行 `stripe.exe`

Mac/Linux 用户：
```bash
brew install stripe/stripe-cli/stripe
```

### 3.2 登录 Stripe CLI

```bash
stripe login
```

### 3.3 监听 Webhook 事件（本地开发）

```bash
stripe listen --forward-to localhost:3001/api/stripe/webhook
```

运行后会显示 **Signing secret**（以 `whsec_` 开头）

### 3.4 配置 Webhook（生产环境）

在 Stripe Dashboard：
1. **Developers** → **Webhooks** → **Add endpoint**
2. 填写：
   - **Endpoint URL**: `https://你的域名.com/api/stripe/webhook`
   - **Select events**: 勾选 `checkout.session.completed`
3. 点击 **Add endpoint**
4. 复制 **Signing secret**

## 第四步：更新环境变量

在项目的 `.env` 文件中添加：

```env
# Stripe 配置
STRIPE_SECRET_KEY=sk_test_你的SecretKey
STRIPE_PUBLISHABLE_KEY=pk_test_你的PublishableKey
STRIPE_WEBHOOK_SECRET=whsec_你的SigningSecret

# 会员价格（单位：分）
STRIPE_PRICE_MONTHLY=1900
STRIPE_PRICE_YEARLY=9900
```

## 第五步：重启服务器

```bash
# 停止后端服务器（Ctrl + C）
npm run server
```

## 第六步：测试支付

### 6.1 本地测试

1. 确保后端服务器正在运行
2. 确保 Stripe CLI 正在监听（`stripe listen` 命令）
3. 在浏览器中访问 `http://localhost:5173/pricing`
4. 登录账号
5. 点击"立即订阅"按钮
6. 使用 Stripe 提供的测试卡号完成支付：
   - 卡号：`4242 4242 4242 4242`
   - 有效期：`12/34`
   - CVC：`123`
   - 邮编：`12345`

### 6.2 测试卡号列表

Stripe 提供了多种测试卡号：
- **成功支付**: `4242 4242 4242 4242`
- **需要验证**: `4000 0025 0000 3155`
- **被拒绝**: `4100 0000 0000 0019`
- **资金不足**: `4000 0000 0000 9995`

## 第七步：上线准备

### 7.1 切换到生产模式

1. 在 Stripe Dashboard 获取 **Live** 模式的密钥
2. 将 `.env` 中的 `pk_test_` 改为 `pk_live_`，`sk_test_` 改为 `sk_live_`
3. Webhook URL 改为正式的域名

### 7.2 设置价格

**注意**：Stripe 要求价格必须在 Dashboard 中创建，不能在代码中动态创建。

1. 在 Stripe Dashboard：
   - **Products** → **Add product**
   - 创建"月付会员"产品，价格 ¥19/月
   - 创建"年付会员"产品，价格 ¥99/年

2. 获取 **Price ID**（以 `price_` 开头）

3. 更新代码中的价格设置（或者直接在代码中动态创建）

### 7.3 配置订阅产品

在生产环境中，建议预先在 Stripe Dashboard 创建订阅产品：

1. **Billing** → **Products** → **Add product**
2. 配置定价（Recurring pricing）
3. 保存 Price ID

## 常见问题

### Q: 支付后页面没有跳转？
A: 检查是否正确配置了 `success_url` 和 `cancel_url`

### Q: Webhook 没有收到通知？
A: 
1. 检查 Stripe CLI 是否正在运行
2. 检查网络连接
3. 查看 Stripe Dashboard 的 Webhook 日志

### Q: 如何查看支付历史？
A: 在 Stripe Dashboard 的 **Payments** 页面查看所有交易记录

### Q: 如何处理退款？
A: 在 Stripe Dashboard 中手动处理，或使用 API

## 安全注意事项

1. **Secret Key 安全**：
   - 不要将 `STRIPE_SECRET_KEY` 暴露在前端代码中
   - 生产环境中使用环境变量，不要硬编码

2. **Webhook 验证**：
   - 始终验证 Webhook 签名
   - 使用 `stripe.webhooks.constructEvent()` 验证

3. **测试模式 vs 生产模式**：
   - 测试模式下不会产生真实交易
   - 上线前务必切换到生产模式

## 费用说明

Stripe 收取的手续费：
- 国内交易：2.5% + ¥0.3/笔
- 国际交易：3.5% + ¥0.3/笔

## 下一步

完成 Stripe 配置后，你可以：
1. 配置支付宝（国内支付）
2. 部署到生产环境
3. 添加更多支付功能（优惠券、折扣等）

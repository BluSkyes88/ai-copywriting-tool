
# 🚀 火山方舟配置指南

## 快速开始

### 1️⃣ 注册火山方舟账号

1. 访问：[火山方舟](https://www.volcengine.com/product/ark)
2. 点击右上角 **免费试用** 或 **登录**
3. 使用手机号或邮箱注册

### 2️⃣ 获取访问密钥

1. 登录后进入 **控制台**
2. 找到 **访问控制** → **密钥管理**
3. 点击 **新建密钥**
4. 复制以下两个值：
   - **Access Key ID** → `VOLC_ACCESS_KEY_ID`
   - **Secret Access Key** → `VOLC_SECRET_ACCESS_KEY`

⚠️ **重要提示**：密钥只显示一次，请妥善保存！

### 3️⃣ 创建推理接入点

1. 进入火山方舟产品页
2. 点击 **推理接入点**
3. 点击 **新建接入点**
4. 选择模型（推荐）：
   - **doubao-pro-32k** （豆包模型，性价比高）
   - **doubao-lite-32k** （轻量版，速度快）
   - 或其他你喜欢的模型
5. 设置接入点名称（如 `ai-copywriting`）
6. 点击 **确定创建**

创建成功后，你会看到接入点 ID，格式类似：
```
ep-20241231234567-xxxxx
```

复制这个 ID → `VOLC_MODEL`

### 4️⃣ 配置环境变量

在项目根目录创建 `.env` 文件，填入：

```env
# 火山方舟 AI
VOLC_ACCESS_KEY_ID=你的AccessKeyID
VOLC_SECRET_ACCESS_KEY=你的SecretAccessKey
VOLC_REGION=cn-beijing
VOLC_BASE_URL=https://ark.cn-beijing.volces.com/api/v3
VOLC_MODEL=你的接入点ID (例如: ep-20241231xxxxxxxxx)

# Supabase
VITE_SUPABASE_URL=你的Supabase地址
VITE_SUPABASE_ANON_KEY=你的Supabase公钥
SUPABASE_SERVICE_ROLE_KEY=你的Supabase服务密钥
SUPABASE_URL=你的Supabase地址

# 其他配置
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### 5️⃣ 运行项目

```bash
# 安装依赖
npm install

# 启动后端
npm run server

# 新开终端，启动前端
npm run dev
```

## ✅ 验证配置

1. 打开浏览器访问 `http://localhost:5173`
2. 进入工具页
3. 输入一些需求
4. 点击生成
5. 如果显示火山方舟生成的内容，说明配置成功！

## 📊 费用说明

火山方舟采用按量计费，价格通常比 OpenAI 更优惠。

查看最新价格：[火山方舟定价](https://www.volcengine.com/product/ark)

## 🔄 切换回 OpenAI

如果你想改用 OpenAI，只需：

1. 删除或注释掉火山方舟的配置
2. 配置 OpenAI 的 API Key
3. 重启服务

后端会自动优先使用火山方舟，如果没有配置才会使用 OpenAI。

## 💡 提示

- 火山方舟在国内访问速度更快
- 豆包模型对中文支持更好
- 可以在代码中添加更多模型支持
- 推荐使用 doubao-pro 系列模型获得最佳效果

## 🚨 常见问题

**Q: 配置后无法使用？**
A: 检查：
1. 环境变量是否正确配置
2. 接入点是否已创建并启动
3. 账号余额是否充足

**Q: 如何查看 API 使用量？**
A: 火山方舟控制台 → 账单中心

**Q: 可以用其他模型吗？**
A: 可以！在接入点选择其他模型即可，代码无需修改。

---

需要帮助？查看 [火山方舟文档](https://www.volcengine.com/docs/82379/1099328)


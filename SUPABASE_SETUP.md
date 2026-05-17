# Supabase 配置指南

## 第一步：创建 Supabase 项目

1. 访问 [Supabase 官网](https://supabase.com)
2. 点击 "Start your project"，使用 GitHub 账号登录
3. 点击 "New Project" 按钮
4. 填写项目信息：
   - **Name**: AI Copywriting Tool（或你喜欢的名字）
   - **Database Password**: 设置一个强密码（请妥善保存！）
   - **Region**: 选择 "Singapore"（新加坡，离中国最近）
5. 点击 "Create new project"
6. 等待 1-2 分钟，项目创建完成

## 第二步：获取 API 密钥

项目创建完成后：

1. 在左侧菜单点击 **Settings**（齿轮图标）→ **API**
2. 你会看到以下信息：
   - **Project URL**（类似：`https://xxxxxx.supabase.co`）
   - **anon public**（以 `eyJhbGc` 开头的长字符串）
3. 复制这两个值，我们稍后会用到

## 第三步：配置本地环境变量

在项目根目录下，编辑（或创建）`.env` 文件：

```env
# 服务器配置
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# 火山方舟 AI 配置
VOLC_API_KEY=你的火山方舟APIKey
VOLC_MODEL=你的接入点ID
VOLC_BASE_URL=https://ark.cn-beijing.volces.com/api/v3

# Supabase 配置
VITE_SUPABASE_URL=你的Supabase项目URL（从步骤2复制）
VITE_SUPABASE_ANON_KEY=你的Supabase匿名Key（从步骤2复制）
```

**注意**：
- `VITE_` 开头的变量会在前端（浏览器）中使用
- 不要将 `.env` 文件提交到 git（已在 `.gitignore` 中忽略）

## 第四步：测试登录和注册

1. 确保前端和后端都在运行：
   ```bash
   # 终端1 - 后端
   npm run server
   
   # 终端2 - 前端
   npm run dev
   ```

2. 在浏览器中打开 `http://localhost:5173`

3. 点击导航栏的 "注册"，填写信息进行注册

4. 注册成功后，检查邮箱进行验证（如果不需要验证，请继续下面的步骤）

## 第五步：（可选）禁用邮箱验证

如果你不想每次注册都验证邮箱：

1. 在 Supabase 控制台，点击左侧菜单的 **Authentication** → **Providers**
2. 找到 "Email" 部分
3. 取消勾选 "Confirm email"
4. 保存更改

现在用户注册后就会自动登录，不需要邮箱验证了。

## 第六步：（可选）创建数据库表

如果你需要保存用户生成历史或其他数据：

1. 在 Supabase 控制台，点击左侧菜单的 **SQL Editor**
2. 点击 "New Query"
3. 复制粘贴以下 SQL，然后点击 "Run"：

```sql
-- 创建用户表
create table profiles (
  id uuid references auth.users not null primary key,
  email text unique,
  name text,
  created_at timestamp default timezone('utc'::text, now()) not null
);

-- 启用行级安全
alter table profiles enable row level security;

-- 创建策略：用户只能看自己的信息
create policy "Users can view own profile" on profiles
  for select using (auth.uid() = id);

-- 创建策略：用户可以更新自己的信息
create policy "Users can update own profile" on profiles
  for update using (auth.uid() = id);

-- 创建触发器，新用户注册时自动创建 profile
create function public.handle_new_user() 
returns trigger 
language plpgsql 
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, name)
  values (new.id, new.email, new.raw_user_meta_data->>'name');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
```

## 常见问题

### Q: 登录/注册没反应？
A: 检查 `.env` 文件中的 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY` 是否正确，并且已经重启了前端服务器。

### Q: 提示 "演示模式"？
A: 说明 Supabase 没有正确配置，检查 `.env` 文件，确保变量名以 `VITE_` 开头。

### Q: 如何部署到生产环境？
A: 在部署平台（如 Vercel, Netlify）的环境变量设置中，添加 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_ANON_KEY`。

## 下一步

完成 Supabase 配置后，你可以继续：
1. 配置支付系统（Stripe/支付宝）
2. 部署到生产环境
3. 添加更多功能（历史记录、收藏等）

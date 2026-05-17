
## 1. Architecture Design
```mermaid
graph TB
    subgraph "Frontend (React)"
        A[Pages]
        B[Components]
        C[State Management]
    end
    
    subgraph "Backend (Express)"
        D[API Routes]
        E[Services]
        F[Middleware]
    end
    
    subgraph "Data &amp; Services"
        G[(Supabase DB)]
        H[Supabase Auth]
        I[Stripe]
        J[支付宝]
        K[OpenAI API]
    end
    
    A --&gt; B
    B --&gt; C
    A --&gt; D
    D --&gt; E
    E --&gt; F
    E --&gt; G
    E --&gt; H
    E --&gt; I
    E --&gt; J
    E --&gt; K
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + Vite + TailwindCSS@3 + Zustand
- Backend: Express@4 + TypeScript
- Database: Supabase (PostgreSQL)
- Auth: Supabase Auth
- Payment: Stripe + 支付宝
- AI: OpenAI API

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 首页 |
| /tool | 工具页 |
| /pricing | 价格页 |
| /dashboard | 用户中心 |
| /login | 登录 |
| /register | 注册 |

## 4. API Definitions

### 4.1 Type Definitions
```typescript
interface User {
  id: string;
  email: string;
  name: string;
  is_member: boolean;
  membership_type: 'monthly' | 'yearly' | null;
  membership_expires_at: string | null;
  daily_usage: number;
  last_usage_date: string;
}

interface Generation {
  id: string;
  user_id: string | null;
  prompt: string;
  result: string;
  created_at: string;
}

interface Order {
  id: string;
  user_id: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed';
  payment_method: 'stripe' | 'alipay';
  membership_type: 'monthly' | 'yearly';
  created_at: string;
}
```

### 4.2 API Endpoints
- `POST /api/generate` - 生成文案
- `GET /api/generations` - 获取历史记录
- `POST /api/checkout/stripe` - Stripe 支付
- `POST /api/checkout/alipay` - 支付宝支付
- `POST /api/webhook/stripe` - Stripe 回调
- `POST /api/webhook/alipay` - 支付宝回调

## 5. Server Architecture Diagram
```mermaid
graph LR
    A[API Controller] --&gt; B[Auth Middleware]
    A --&gt; C[Usage Middleware]
    B --&gt; D[Service Layer]
    C --&gt; D
    D --&gt; E[Supabase Client]
    D --&gt; F[OpenAI Client]
    D --&gt; G[Payment Clients]
```

## 6. Data Model

### 6.1 Data Model Definition
```mermaid
erDiagram
    users ||--o{ generations : has
    users ||--o{ orders : has
    users {
        uuid id PK
        string email
        string name
        boolean is_member
        string membership_type
        timestamp membership_expires_at
        int daily_usage
        date last_usage_date
        timestamp created_at
    }
    generations {
        uuid id PK
        uuid user_id FK
        string prompt
        text result
        timestamp created_at
    }
    orders {
        uuid id PK
        uuid user_id FK
        numeric amount
        string currency
        string status
        string payment_method
        string membership_type
        timestamp created_at
    }
```

### 6.2 Data Definition Language
```sql
-- 用户表
CREATE TABLE users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    name TEXT,
    is_member BOOLEAN DEFAULT FALSE,
    membership_type TEXT CHECK (membership_type IN ('monthly', 'yearly')),
    membership_expires_at TIMESTAMPTZ,
    daily_usage INTEGER DEFAULT 0,
    last_usage_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 生成记录表
CREATE TABLE generations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    prompt TEXT NOT NULL,
    result TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 订单表
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    amount NUMERIC(10, 2) NOT NULL,
    currency TEXT DEFAULT 'CNY',
    status TEXT CHECK (status IN ('pending', 'completed', 'failed')) DEFAULT 'pending',
    payment_method TEXT CHECK (payment_method IN ('stripe', 'alipay')) NOT NULL,
    membership_type TEXT CHECK (membership_type IN ('monthly', 'yearly')) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS 策略
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE generations ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- 用户权限策略
CREATE POLICY "Users can view own data" ON users
    FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own data" ON users
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can view own generations" ON generations
    FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own generations" ON generations
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own orders" ON orders
    FOR SELECT USING (auth.uid() = user_id);

-- 授权
GRANT SELECT, UPDATE ON users TO authenticated;
GRANT SELECT, INSERT ON generations TO authenticated;
GRANT SELECT ON orders TO authenticated;
```


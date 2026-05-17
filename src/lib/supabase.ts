import { createClient } from '@supabase/supabase-js';

// 从环境变量读取 Supabase 配置
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

// 检查是否配置了 Supabase
const isConfigured = SUPABASE_URL && SUPABASE_URL !== 'http://localhost' && 
                     SUPABASE_ANON_KEY && SUPABASE_ANON_KEY !== 'demo';

// 创建 Supabase 客户端
const supabase = createClient(
  isConfigured ? SUPABASE_URL : 'http://localhost',
  isConfigured ? SUPABASE_ANON_KEY : 'demo',
  {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true,
    },
  }
);

export { supabase, isConfigured };

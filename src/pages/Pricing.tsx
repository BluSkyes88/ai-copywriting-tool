import { useState, useEffect } from 'react';
import { Check } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function Pricing() {
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    setIsLoggedIn(!!session);
  };

  const handleSubscribe = async (plan: 'monthly' | 'yearly') => {
    if (!isLoggedIn) {
      alert('请先登录后再订阅');
      window.location.href = '/login';
      return;
    }

    setLoading(plan);
    setError('');

    try {
      const apiBase = import.meta.env.VITE_API_URL || '';
      const response = await fetch(`${apiBase}/api/stripe/create-checkout-session`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ plan }),
      });

      const data = await response.json();

      if (data.url) {
        // 跳转到 Stripe Checkout
        window.location.href = data.url;
      } else {
        throw new Error(data.error || '创建支付会话失败');
      }
    } catch (err: any) {
      setError(err.message || '支付功能暂时不可用');
      setLoading(null);
    }
  };

  return (
    <div className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            简单透明的价格
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            选择适合你的方案，随时可以升级或取消
          </p>
        </div>

        {error && (
          <div className="max-w-md mx-auto mb-8 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-red-600 dark:text-red-400 text-center">{error}</p>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* 免费版 */}
          <div className="p-8 rounded-2xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 hover:border-primary-300 transition-all">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">免费版</h3>
            <div className="flex items-baseline mb-6">
              <span className="text-5xl font-extrabold text-gray-900 dark:text-white">¥0</span>
              <span className="ml-2 text-gray-600 dark:text-gray-400">/月</span>
            </div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center text-gray-700 dark:text-gray-300">
                <Check className="h-5 w-5 text-primary-600 mr-3" />
                <span>每天 5 次生成</span>
              </li>
              <li className="flex items-center text-gray-700 dark:text-gray-300">
                <Check className="h-5 w-5 text-primary-600 mr-3" />
                <span>基础文案模板</span>
              </li>
            </ul>
            <button
              onClick={() => window.location.href = '/tool'}
              className="block w-full text-center py-3 rounded-lg font-bold bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              开始使用
            </button>
          </div>

          {/* 月付会员 */}
          <div className="relative p-8 rounded-2xl border-2 border-primary-600 bg-white dark:bg-gray-900 shadow-xl scale-105">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-bold">
              最受欢迎
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">月付会员</h3>
            <div className="flex items-baseline mb-6">
              <span className="text-5xl font-extrabold text-gray-900 dark:text-white">¥19</span>
              <span className="ml-2 text-gray-600 dark:text-gray-400">/月</span>
            </div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center text-gray-700 dark:text-gray-300">
                <Check className="h-5 w-5 text-primary-600 mr-3" />
                <span>无限次生成</span>
              </li>
              <li className="flex items-center text-gray-700 dark:text-gray-300">
                <Check className="h-5 w-5 text-primary-600 mr-3" />
                <span>全部文案模板</span>
              </li>
              <li className="flex items-center text-gray-700 dark:text-gray-300">
                <Check className="h-5 w-5 text-primary-600 mr-3" />
                <span>优先客服支持</span>
              </li>
            </ul>
            <button
              onClick={() => handleSubscribe('monthly')}
              disabled={loading === 'monthly'}
              className="block w-full text-center py-3 rounded-lg font-bold bg-primary-600 text-white hover:bg-primary-700 disabled:opacity-50 transition-colors"
            >
              {loading === 'monthly' ? '跳转中...' : '立即订阅'}
            </button>
          </div>

          {/* 年付会员 */}
          <div className="p-8 rounded-2xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 hover:border-primary-300 transition-all">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">年付会员</h3>
            <div className="flex items-baseline mb-6">
              <span className="text-5xl font-extrabold text-gray-900 dark:text-white">¥99</span>
              <span className="ml-2 text-gray-600 dark:text-gray-400">/年</span>
            </div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center text-gray-700 dark:text-gray-300">
                <Check className="h-5 w-5 text-primary-600 mr-3" />
                <span>无限次生成</span>
              </li>
              <li className="flex items-center text-gray-700 dark:text-gray-300">
                <Check className="h-5 w-5 text-primary-600 mr-3" />
                <span>节省 50%+</span>
              </li>
            </ul>
            <button
              onClick={() => handleSubscribe('yearly')}
              disabled={loading === 'yearly'}
              className="block w-full text-center py-3 rounded-lg font-bold bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 transition-colors"
            >
              {loading === 'yearly' ? '跳转中...' : '立即订阅'}
            </button>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            💳 支持 Stripe 安全支付 | 🔒 支付安全有保障 | 📅 随时可以取消
          </p>
        </div>
      </div>
    </div>
  );
}

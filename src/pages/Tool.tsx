import { useState, useEffect } from 'react';
import { Sparkles, Copy, Check } from 'lucide-react';
import { supabase } from '../lib/supabase';

const sampleResults = {
  zh: [
    "【智能手表产品描述】\n\n探索科技与时尚的完美融合——这款智能手表不仅是时间的守护者，更是您健康生活的贴心伙伴。\n\n✨ 核心亮点：\n• 7天超长续航，告别频繁充电烦恼\n• 24小时心率监测，守护每一次心跳\n• 睡眠质量分析，助您拥有精致睡眠\n• 50米防水，无惧风雨侵袭\n\n无论是商务精英还是运动达人，这款智能手表都能成为您手腕上最闪耀的焦点，让科技赋能生活，让每一次抬腕都充满期待。",
    "【营销文案】\n\n🎯 限时优惠 | 智能手表特惠专场\n\n原价 ¥1999，现在仅需 ¥1299！\n\n▸ 智能生活，从手腕开始\n▸ 健康管理，触手可及\n▸ 时尚与科技的完美结合\n\n立即购买，享受科技带来的无限可能！",
    "【社交媒体文案】\n\n⏰ 新的一天，从查看手表开始\n\n我的新宠 ✨ 智能手表\n• 续航能力 Max，一周充一次电就够了\n• 健康数据一目了然\n• 各种表盘随意切换，每天都是新感觉\n\n你们有用智能手表吗？推荐品牌吗？🙋‍♀️"
  ],
  en: [
    "【Smart Watch Product Description】\n\nDiscover the perfect blend of technology and style - this smartwatch is not just a timekeeper, but your trusted health companion.\n\n✨ Key Highlights:\n• 7-day battery life, goodbye to frequent charging\n• 24-hour heart rate monitoring\n• Sleep quality analysis\n• 50m water resistance\n\nWhether you're a business professional or fitness enthusiast, this smartwatch will be the shining star on your wrist. Let technology empower your life!",
    "【Marketing Copy】\n\n🎯 Limited Time Offer | Smart Watch Special\n\nOriginal price $299, now only $189!\n\n▸ Smart living starts from your wrist\n▸ Health management at your fingertips\n▸ Perfect blend of style and technology\n\nBuy now and enjoy the possibilities!",
    "【Social Media Post】\n\n⏰ New day, starts with checking my watch\n\nMy new favorite ✨ Smartwatch\n• Amazing battery life, once a week is enough\n• Health data at a glance\n• So many watch faces to choose from\n\nDo you use a smartwatch? Any recommendations? 🙋‍♀️"
  ]
};

export default function Tool() {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [remaining, setRemaining] = useState(5);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [debugInfo, setDebugInfo] = useState('');

  // 检查登录状态
  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    setIsLoggedIn(!!session);
    // 登录用户每天10次，游客5次
    setRemaining(session ? 10 : 5);
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      alert('请输入文案需求');
      return;
    }

    if (remaining <= 0) {
      alert('今日使用次数已用完，请升级会员或明天再来');
      return;
    }

    setLoading(true);
    setResult('');
    setDebugInfo('正在连接后端...');
    
    try {
      console.log('Frontend: 发送请求到后端...');
      const apiBase = import.meta.env.VITE_API_URL || '';
      const response = await fetch(`${apiBase}/api/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt, language: 'zh' }),
      });

      console.log('Frontend: 收到响应', response.status);
      setDebugInfo(`收到响应，状态码: ${response.status}`);

      if (response.ok) {
        const data = await response.json();
        console.log('Frontend: 收到数据', data);
        setDebugInfo(`收到数据: ${JSON.stringify(data).substring(0, 100)}...`);
        
        if (data.text) {
          setResult(data.text);
          setDebugInfo('✅ 使用 AI 生成的内容');
        } else {
          throw new Error('返回数据格式错误：缺少 text 字段');
        }
        setRemaining(prev => prev - 1);
      } else {
        const errorData = await response.json();
        throw new Error(`服务器错误: ${errorData.error || response.status}`);
      }
    } catch (error: any) {
      console.error('Frontend: 请求失败', error);
      setDebugInfo(`❌ 失败: ${error.message}，使用演示模式`);
      const randomResult = sampleResults.zh[Math.floor(Math.random() * sampleResults.zh.length)];
      setResult(randomResult);
      setRemaining(prev => prev - 1);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
        AI 文案生成器
      </h1>

      <div className="mb-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
        <p className="text-yellow-800 dark:text-yellow-200">
          今日剩余：<span className="font-bold">{remaining}</span>次
          <span className="ml-2">（{isLoggedIn ? '登录用户' : '游客身份'}，{isLoggedIn ? '10' : '5'}次/天）</span>
          {!isLoggedIn && (
            <span className="ml-2 text-primary-600 hover:text-primary-500 cursor-pointer" onClick={() => window.location.href = '/login'}>
              点击登录增加使用次数
            </span>
          )}
        </p>
      </div>

      {debugInfo && (
        <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
          <p className="text-blue-800 dark:text-blue-200 text-sm font-mono">
            调试信息: {debugInfo}
          </p>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            描述你的需求
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="例如：帮我写一段关于智能手表的产品描述，要突出健康监测和续航时间..."
            className="w-full h-64 p-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white resize-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="mt-4 w-full bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
          >
            <Sparkles className="h-5 w-5" />
            <span>{loading ? '生成中...' : '生成文案'}</span>
          </button>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              生成结果
            </label>
            {result && (
              <button
                onClick={handleCopy}
                className="flex items-center space-x-1 text-primary-600 hover:text-primary-700 text-sm"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>已复制</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>复制</span>
                  </>
                )}
              </button>
            )}
          </div>
          <div className="w-full h-64 p-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white overflow-auto whitespace-pre-wrap">
            {loading ? (
              <div className="flex flex-col items-center justify-center h-full space-y-2">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                <span className="text-gray-500">AI 正在创作中...</span>
              </div>
            ) : result ? (
              result
            ) : (
              <span className="text-gray-400">结果将在这里显示...</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

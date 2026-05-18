import express from 'express';
import cors from 'cors';
import { config } from 'dotenv';
import OpenAI from 'openai';
import Stripe from 'stripe';

// 加载环境变量
config();

const app = express();
const PORT = process.env.PORT || 3001;

// 配置 CORS
app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:5174',
    'http://127.0.0.1:5173',
    /\.vercel\.app$/,
  ],
  credentials: true,
}));

// 解析 JSON（Webhook 需要 raw body）
app.use((req, res, next) => {
  if (req.originalUrl === '/api/stripe/webhook') {
    next();
  } else {
    express.json()(req, res, next);
  }
});

// Stripe 配置
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2025-02-24.acacia',
});

// 火山方舟配置
const volcConfig = {
  apiKey: process.env.VOLC_API_KEY,
  baseURL: process.env.VOLC_BASE_URL || 'https://ark.cn-beijing.volces.com/api/v3',
  model: process.env.VOLC_MODEL || '',
};

// 检查是否配置了火山方舟
if (volcConfig.apiKey) {
  console.log('📡 使用火山方舟 AI');
  console.log('   接入点:', volcConfig.model);
  console.log('   Base URL:', volcConfig.baseURL);
  console.log('   使用 OpenAI 兼容接口...');
} else {
  console.log('⚠️  未配置火山方舟 API Key，将使用模拟模式');
}

// 检查是否配置了 Stripe
if (process.env.STRIPE_SECRET_KEY) {
  console.log('💳 Stripe 已配置');
} else {
  console.log('⚠️  未配置 Stripe，支付功能不可用');
}

// 生成文案端点
app.post('/api/generate', async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    let result: string;
    
    if (volcConfig.apiKey && volcConfig.model) {
      console.log('🤖 使用火山方舟 AI 生成...');
      result = await generateWithVolc(prompt);
      console.log('✅ AI 生成成功');
    } else {
      console.log('📝 使用模拟内容...');
      result = generateDemoContent(prompt);
    }

    res.json({ text: result });
  } catch (error) {
    console.error('❌ Generate error:', error);
    res.status(500).json({ error: 'Failed to generate copy' });
  }
});

// 创建 Stripe Checkout Session
app.post('/api/stripe/create-checkout-session', async (req, res) => {
  try {
    const { plan } = req.body;
    
    if (!process.env.STRIPE_SECRET_KEY) {
      return res.status(500).json({ error: 'Stripe not configured' });
    }

    const priceId = plan === 'yearly' 
      ? process.env.STRIPE_PRICE_YEARLY
      : process.env.STRIPE_PRICE_MONTHLY;

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'cny',
            product_data: {
              name: plan === 'yearly' ? 'AI 文案工具 - 年付会员' : 'AI 文案工具 - 月付会员',
              description: plan === 'yearly' ? '全年无限使用，折合每天不到 3 毛钱' : '每月无限使用 AI 文案生成',
            },
            unit_amount: plan === 'yearly' ? 9900 : 1900,
          },
          quantity: 1,
        },
      ],
      success_url: `${process.env.FRONTEND_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/pricing`,
    });

    res.json({ url: session.url });
  } catch (error: any) {
    console.error('❌ Stripe error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Stripe Webhook
app.post('/api/stripe/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'] as string;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!webhookSecret) {
    console.error('Webhook secret not configured');
    return res.status(500).send('Webhook secret not configured');
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
  } catch (err: any) {
    console.error('❌ Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // 处理支付成功事件
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    console.log('✅ Payment successful:', session.id);
    // 这里可以添加逻辑：更新用户的会员状态
  }

  res.json({ received: true });
});

// 健康检查端点
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok',
    aiConfigured: !!volcConfig.apiKey,
    stripeConfigured: !!process.env.STRIPE_SECRET_KEY,
    timestamp: new Date().toISOString()
  });
});

// 获取 Publishable Key
app.get('/api/stripe/config', (req, res) => {
  res.json({
    publishableKey: process.env.STRIPE_PUBLISHABLE_KEY,
  });
});

// 使用火山方舟 AI 生成
async function generateWithVolc(prompt: string): Promise<string> {
  const openai = new OpenAI({
    apiKey: volcConfig.apiKey,
    baseURL: volcConfig.baseURL,
  });

  const completion = await openai.chat.completions.create({
    model: volcConfig.model,
    messages: [
      {
        role: 'system',
        content: '你是一个专业的文案创作助手，负责生成高质量的营销文案、产品描述、社交媒体内容等。请用中文回复，语言自然流畅，具有吸引力。'
      },
      {
        role: 'user',
        content: prompt
      }
    ],
    temperature: 0.8,
    max_tokens: 2000
  });

  return completion.choices[0].message.content || '生成失败，请重试';
}

// 模拟内容生成
function generateDemoContent(prompt: string): string {
  const zhSamples = [
    `【${prompt}产品描述】\n\n探索科技与时尚的完美融合——这款产品不仅是功能的集合，更是您生活的贴心伙伴。\n\n✨ 核心亮点：\n• 创新设计，美学与实用兼得\n• 卓越性能，流畅的使用体验\n• 贴心细节，为您的需求而设计\n• 品质保证，值得您的信赖\n\n立即了解更多，让好产品改变您的生活！`,
    `【${prompt}营销文案】\n\n🎯 限时特惠！立即升级你的生活体验\n\n这不仅仅是一款产品，更是一种生活方式的选择。\n\n▸ 品质卓越，匠心之选\n▸ 性价比高，物超所值\n▸ 用户好评，口碑相传\n\n现在购买，享受专属优惠！`,
    `【${prompt}社交媒体文案】\n\n✨ 我的新宠来啦！\n\n最近入手了这个宝贝，真的太惊艳了～\n• 颜值超高，每次用都开心\n• 功能强大，日常必备\n• 性价比之王，强烈推荐\n\n你们有什么宝藏好物吗？评论区告诉我！🙋‍♀️`
  ];

  const enSamples = [
    `【${prompt} Product Description】\n\nDiscover the perfect blend of technology and style. This isn't just a product—it's your trusted companion.\n\n✨ Key Highlights:\n• Innovative design, beauty meets functionality\n• Exceptional performance, smooth experience\n• Thoughtful details designed for you\n• Quality you can trust\n\nLearn more today and transform your life!`,
    `【${prompt} Marketing Copy】\n\n🎯 Limited Time Offer! Upgrade your experience today\n\nThis isn't just a product—it's a lifestyle choice.\n\n▸ Premium quality, crafted with care\n▸ Great value, worth every penny\n▸ Loved by thousands, trusted by all\n\nBuy now and enjoy exclusive discounts!`,
    `【${prompt} Social Media Post】\n\n✨ My new favorite thing!\n\nJust got this and I'm obsessed～\n• Beautiful design, looks amazing\n• Super functional, daily essential\n• Best value, highly recommend\n\nWhat are your favorite finds? Share in comments! 🙋‍♀️`
  ];

  const isChinese = /[\u4e00-\u9fa5]/.test(prompt);
  const samples = isChinese ? zhSamples : enSamples;
  
  return samples[Math.floor(Math.random() * samples.length)];
}

if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`🌐 Frontend should be running on http://localhost:5173`);
  });
}

export default app;

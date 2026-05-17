import OpenAI from 'openai'

export interface AIConfig {
  provider: 'openai' | 'claude' | 'zhipu' | 'baidu'
  apiKey: string
  baseUrl?: string
  model?: string
}

export interface GenerateOptions {
  prompt: string
  temperature?: number
  maxTokens?: number
  systemPrompt?: string
}

class AIService {
  private config: AIConfig | null = null
  private client: OpenAI | null = null

  setConfig(config: AIConfig) {
    this.config = config
    
    if (config.provider === 'openai') {
      this.client = new OpenAI({
        apiKey: config.apiKey,
        baseURL: config.baseUrl,
      })
    }
  }

  isConfigured(): boolean {
    return this.client !== null
  }

  async generate(options: GenerateOptions): Promise<string> {
    if (!this.client) {
      throw new Error('AI service not configured')
    }

    const messages: any[] = []
    
    if (options.systemPrompt) {
      messages.push({
        role: 'system',
        content: options.systemPrompt
      })
    }

    messages.push({
      role: 'user',
      content: options.prompt
    })

    const completion = await this.client.chat.completions.create({
      model: this.config?.model || 'gpt-3.5-turbo',
      messages,
      temperature: options.temperature || 0.7,
      max_tokens: options.maxTokens || 2000,
    })

    return completion.choices[0]?.message?.content || ''
  }

  async generateCopywriting(type: string, topic: string, requirements?: string): Promise<string> {
    const systemPrompts: Record<string, string> = {
      product: '你是一个专业的营销文案专家，负责撰写高质量的产品描述。要突出产品特点，语言简洁有力，吸引用户购买。',
      marketing: '你是一个资深的营销策划，擅长撰写各类营销文案。要富有创意，情感丰富，能够引起用户共鸣。',
      social: '你是一个社交媒体运营专家，擅长撰写微博、小红书等平台的种草文案。要轻松活泼，有感染力，适合社交传播。',
      advertisement: '你是一个广告文案大师，擅长撰写各类广告语和推广文案。要简短有力，一句话打动人心。',
      seo: '你是一个 SEO 写作专家，擅长撰写搜索引擎优化的文章。要关键词自然融入，内容有价值。',
    }

    const defaultPrompts: Record<string, string> = {
      product: `请为以下产品写一段详细的产品描述：\n\n产品：${topic}\n\n要求：${requirements || '突出产品特点，强调优势，吸引购买'}\n\n请用 Markdown 格式输出，包含产品亮点和核心卖点。`,
      marketing: `请撰写一篇营销文案：\n\n主题：${topic}\n\n要求：${requirements || '富有创意，情感丰富，能够引起用户共鸣'}\n\n请用 Markdown 格式输出。`,
      social: `请撰写一条社交媒体种草文案：\n\n产品/内容：${topic}\n\n要求：${requirements || '轻松活泼，有感染力，适合社交传播'}\n\n请控制在 200 字以内。`,
      advertisement: `请撰写一句广告语：\n\n产品/品牌：${topic}\n\n要求：${requirements || '简短有力，一句话打动人心'}\n\n请提供 3 个备选方案。`,
      seo: `请撰写一篇 SEO 优化文章：\n\n主题：${topic}\n\n要求：${requirements || '关键词自然融入，内容有价值，长度适中'}\n\n请包含标题和正文内容。`,
    }

    const systemPrompt = systemPrompts[type] || systemPrompts.product
    const userPrompt = defaultPrompts[type] || defaultPrompts.product

    return await this.generate({
      prompt: userPrompt,
      systemPrompt,
      temperature: 0.8,
      maxTokens: 2000,
    })
  }
}

export const aiService = new AIService()
export default aiService


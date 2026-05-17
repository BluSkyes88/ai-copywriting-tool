import { useState } from 'react'
import { Settings, Save, CheckCircle } from 'lucide-react'
import { aiService, AIConfig } from '../lib/aiService'

interface Props {
  onConfigSaved?: () => void
}

export default function AIConfigPanel({ onConfigSaved }: Props) {
  const [isOpen, setIsOpen] = useState(false)
  const [provider, setProvider] = useState<'openai' | 'claude' | 'zhipu' | 'baidu'>('openai')
  const [apiKey, setApiKey] = useState('')
  const [baseUrl, setBaseUrl] = useState('')
  const [model, setModel] = useState('')
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    const config: AIConfig = {
      provider,
      apiKey,
      baseUrl: baseUrl || undefined,
      model: model || undefined,
    }

    aiService.setConfig(config)
    
    // 保存到 localStorage
    localStorage.setItem('ai_config', JSON.stringify(config))

    setSaved(true)
    setTimeout(() => {
      setSaved(false)
      setIsOpen(false)
      onConfigSaved?.()
    }, 1500)
  }

  const loadSavedConfig = () => {
    const saved = localStorage.getItem('ai_config')
    if (saved) {
      try {
        const config = JSON.parse(saved)
        setProvider(config.provider)
        setApiKey(config.apiKey)
        setBaseUrl(config.baseUrl || '')
        setModel(config.model || '')
      } catch (e) {
        console.error('Failed to load config')
      }
    }
  }

  return (
    <>
      <button
        onClick={() => {
          loadSavedConfig()
          setIsOpen(true)
        }}
        className="fixed bottom-6 right-6 bg-primary-600 hover:bg-primary-700 text-white p-4 rounded-full shadow-lg transition-all hover:scale-110"
        title="配置 AI"
      >
        <Settings className="h-6 w-6" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-md w-full p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              AI 配置
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  AI 提供商
                </label>
                <select
                  value={provider}
                  onChange={(e) => setProvider(e.target.value as any)}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="openai">OpenAI (GPT)</option>
                  <option value="claude">Claude (Anthropic)</option>
                  <option value="zhipu">智谱清言</option>
                  <option value="baidu">百度文心一言</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  API Key *
                </label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="sk-xxxxxxxx"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
                <p className="text-xs text-gray-500 mt-1">
                  {provider === 'openai' && '从 platform.openai.com 获取'}
                  {provider === 'claude' && '从 console.anthropic.com 获取'}
                  {provider === 'zhipu' && '从 bigmodel.cn 获取'}
                  {provider === 'baidu' && '从 console.bce.baidu.com 获取'}
                </p>
              </div>

              {provider === 'openai' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Base URL（可选）
                    </label>
                    <input
                      type="text"
                      value={baseUrl}
                      onChange={(e) => setBaseUrl(e.target.value)}
                      placeholder="https://api.openai.com/v1"
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      使用代理或自托管时填写
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      模型（可选）
                    </label>
                    <select
                      value={model}
                      onChange={(e) => setModel(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="">默认 (gpt-3.5-turbo)</option>
                      <option value="gpt-4">GPT-4</option>
                      <option value="gpt-4-turbo-preview">GPT-4 Turbo</option>
                      <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                    </select>
                  </div>
                </>
              )}
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setIsOpen(false)}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                取消
              </button>
              <button
                onClick={handleSave}
                disabled={!apiKey || saved}
                className="flex-1 px-4 py-2 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 text-white rounded-lg flex items-center justify-center space-x-2"
              >
                {saved ? (
                  <>
                    <CheckCircle className="h-5 w-5" />
                    <span>已保存</span>
                  </>
                ) : (
                  <>
                    <Save className="h-5 w-5" />
                    <span>保存配置</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <p className="text-xs text-blue-800 dark:text-blue-300">
                💡 提示：API Key 仅保存在浏览器本地，不会上传到任何服务器。
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}


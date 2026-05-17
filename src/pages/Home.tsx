
import { Link } from 'react-router-dom'
import { Sparkles, Zap, Clock, Globe, ArrowRight, Check, Star } from 'lucide-react'

export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <Sparkles className="h-12 w-12 text-yellow-300" />
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
              让 AI 帮你写文案
            </h1>
            <p className="text-xl md:text-2xl text-primary-100 mb-8 max-w-3xl mx-auto">
              只需几秒，即可生成高质量的营销文案、产品描述、社交媒体内容
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/tool"
                className="bg-white text-primary-700 hover:bg-primary-50 px-8 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg"
              >
                免费试用
              </Link>
              <Link
                to="/pricing"
                className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-xl font-bold text-lg transition-colors"
              >
                查看价格
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
            为什么选择我们
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl bg-gray-50 dark:bg-gray-800">
              <Zap className="h-16 w-16 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                闪电速度
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                几秒钟即可生成文案，无需等待
              </p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-gray-50 dark:bg-gray-800">
              <Clock className="h-16 w-16 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                节省时间
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                90% 的文案工作由 AI 完成
              </p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-gray-50 dark:bg-gray-800">
              <Globe className="h-16 w-16 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                多种场景
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                支持各类营销文案和产品描述
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              用户评价
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              听听他们怎么说
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: '李小明',
                role: '电商运营',
                content: '用了这个工具后，我的文案工作效率提高了5倍！',
              },
              {
                name: '王小红',
                role: '市场营销',
                content: '生成的文案质量非常高，几乎不需要修改。',
              },
              {
                name: '张伟',
                role: '创业者',
                content: '性价比很高，强烈推荐给所有做内容的人！',
              },
            ].map((review, index) => (
              <div key={index} className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  {review.content}
                </p>
                <div className="flex items-center">
                  <div className="h-12 w-12 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center">
                    <span className="text-primary-600 font-bold">
                      {review.name[0]}
                    </span>
                  </div>
                  <div className="ml-4">
                    <p className="font-bold text-gray-900 dark:text-white">
                      {review.name}
                    </p>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">
                      {review.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 dark:text-white mb-4">
            选择适合你的方案
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-12">
            灵活的价格方案，满足不同需求
          </p>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="p-8 rounded-2xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 hover:border-primary-300 transition-all">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                免费版
              </h3>
              <div className="flex items-baseline mb-6">
                <span className="text-4xl font-extrabold text-gray-900 dark:text-white">
                  ¥0
                </span>
                <span className="ml-2 text-gray-600 dark:text-gray-400">
                  /月
                </span>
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
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <Check className="h-5 w-5 text-primary-600 mr-3" />
                  <span>保存历史记录</span>
                </li>
              </ul>
              <Link
                to="/tool"
                className="block w-full text-center py-3 rounded-lg font-bold bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                开始使用
              </Link>
            </div>

            <div className="relative p-8 rounded-2xl border-2 border-primary-600 bg-white dark:bg-gray-900 shadow-lg scale-105">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                推荐
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                月付会员
              </h3>
              <div className="flex items-baseline mb-6">
                <span className="text-4xl font-extrabold text-gray-900 dark:text-white">
                  ¥19
                </span>
                <span className="ml-2 text-gray-600 dark:text-gray-400">
                  /月
                </span>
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
                  <span>暗色模式</span>
                </li>
              </ul>
              <Link
                to="/pricing"
                className="block w-full text-center py-3 rounded-lg font-bold bg-primary-600 text-white hover:bg-primary-700 transition-colors"
              >
                立即订阅
              </Link>
            </div>

            <div className="p-8 rounded-2xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 hover:border-primary-300 transition-all">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                年付会员
              </h3>
              <div className="flex items-baseline mb-6">
                <span className="text-4xl font-extrabold text-gray-900 dark:text-white">
                  ¥99
                </span>
                <span className="ml-2 text-gray-600 dark:text-gray-400">
                  /年
                </span>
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
                  <span>节省 50%+</span>
                </li>
              </ul>
              <Link
                to="/pricing"
                className="block w-full text-center py-3 rounded-lg font-bold bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                立即订阅
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            准备好开始了吗？
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            现在就开始使用 AI 文案工具，让你的内容创作效率提升 10 倍！
          </p>
          <Link
            to="/tool"
            className="inline-flex items-center bg-white text-primary-700 hover:bg-primary-50 px-8 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg"
          >
            <span>立即开始</span>
            <ArrowRight className="ml-2 h-6 w-6" />
          </Link>
        </div>
      </section>
    </div>
  )
}

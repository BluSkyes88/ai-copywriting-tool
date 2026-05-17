
import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { History, CreditCard, User as UserIcon, Settings } from 'lucide-react'
import { useAppStore } from '../store'

export default function Dashboard() {
  const { isAuthenticated, user, setUser } = useAppStore()
  const [activeTab, setActiveTab] = useState('history')
  const [name, setName] = useState(user?.name || '')

  const handleUpdateProfile = () => {
    alert('演示模式：更新功能需要 Supabase 配置')
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex space-x-4 mb-8">
        <button
          onClick={() => setActiveTab('history')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
            activeTab === 'history'
              ? 'bg-primary-600 text-white'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
          }`}
        >
          <History className="h-5 w-5" />
          <span>历史记录</span>
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
            activeTab === 'orders'
              ? 'bg-primary-600 text-white'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
          }`}
        >
          <CreditCard className="h-5 w-5" />
          <span>订单</span>
        </button>
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
            activeTab === 'profile'
              ? 'bg-primary-600 text-white'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
          }`}
        >
          <UserIcon className="h-5 w-5" />
          <span>个人资料</span>
        </button>
      </div>

      {activeTab === 'profile' && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">个人资料</h3>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">昵称</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">邮箱</label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-100 dark:bg-gray-600 text-gray-500"
              />
            </div>
            <button
              onClick={handleUpdateProfile}
              className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium"
            >
              更新资料
            </button>
          </div>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">生成历史</h3>
          <p className="text-gray-500 dark:text-gray-400">演示模式：历史记录功能需要 Supabase 配置</p>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">订单</h3>
          <p className="text-gray-500 dark:text-gray-400">演示模式：订单功能需要 Supabase 配置</p>
        </div>
      )}
    </div>
  )
}

import { Link } from 'react-router-dom'
import { CheckCircle } from 'lucide-react'
import { PricingPlan } from '../types'

interface Props {
  plan: PricingPlan;
}

export default function PricingCard({ plan }: Props) {
  return (
    <div className={`relative p-8 rounded-2xl border-2 transition-all duration-300 ${
      plan.isPopular
        ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20 shadow-xl scale-105'
        : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 hover:border-primary-300'
    }`}>
      {plan.isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-bold">
          推荐
        </div>
      )}
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{plan.name}</h3>
      <div className="flex items-baseline mb-6">
        <span className="text-4xl font-extrabold text-gray-900 dark:text-white">¥{plan.price}</span>
        <span className="ml-2 text-gray-600 dark:text-gray-400">{plan.pricePeriod}</span>
      </div>
      <ul className="space-y-4 mb-8">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-center text-gray-700 dark:text-gray-300">
            <CheckCircle className="h-5 w-5 text-primary-600 mr-3 flex-shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <Link
        to={plan.type === 'free' ? '/tool' : '/pricing'}
        className={`block w-full text-center py-3 rounded-lg font-bold transition-colors ${
          plan.isPopular
            ? 'bg-primary-600 text-white hover:bg-primary-700'
            : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700'
        }`}
      >
        {plan.type === 'free' ? '开始使用' : '立即订阅'}
      </Link>
    </div>
  )
}

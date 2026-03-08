import { cn } from '@/lib/utils'

interface Props {
  label: string
  value: string | number
  sub?: string
  valueClass?: string
  highlight?: boolean
}

export default function MetricCard({ label, value, sub, valueClass, highlight }: Props) {
  return (
    <div className={cn('card-padded flex flex-col gap-1', highlight && 'ring-1 ring-indigo-500/30')}>
      <span className="label">{label}</span>
      <span className={cn('text-2xl font-bold text-gray-900 dark:text-gray-100', valueClass)}>{value}</span>
      {sub && <span className="text-xs text-gray-500 dark:text-gray-400">{sub}</span>}
    </div>
  )
}

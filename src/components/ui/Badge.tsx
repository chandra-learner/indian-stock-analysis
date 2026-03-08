import { cn } from '@/lib/utils'

type Variant = 'default' | 'positive' | 'negative' | 'warning' | 'info' | 'sector'

const VARIANTS: Record<Variant, string> = {
  default: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300',
  positive: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400',
  negative: 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-400',
  warning: 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400',
  info: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-400',
  sector: 'bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-400',
}

export default function Badge({ label, variant = 'default', className }: { label: string; variant?: Variant; className?: string }) {
  return (
    <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold', VARIANTS[variant], className)}>
      {label}
    </span>
  )
}

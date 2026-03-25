import clsx from 'clsx'

type Variant = 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'purple'

interface Props {
  variant: Variant
  children: React.ReactNode
  size?: 'sm' | 'md'
  dot?: boolean
}

const variantMap: Record<Variant, string> = {
  success: 'bg-green-500/15 text-green-400 border-green-500/25',
  warning: 'bg-amber-500/15 text-amber-400 border-amber-500/25',
  danger: 'bg-red-500/15 text-red-400 border-red-500/25',
  info: 'bg-blue-500/15 text-blue-400 border-blue-500/25',
  neutral: 'bg-white/5 text-[#8B8B9E] border-white/10',
  purple: 'bg-purple-500/15 text-purple-400 border-purple-500/25',
}

const dotMap: Record<Variant, string> = {
  success: 'bg-green-400',
  warning: 'bg-amber-400',
  danger: 'bg-red-400',
  info: 'bg-blue-400',
  neutral: 'bg-[#8B8B9E]',
  purple: 'bg-purple-400',
}

export function StatusBadge({ variant, children, size = 'sm', dot }: Props) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full border font-medium',
        size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs',
        variantMap[variant]
      )}
    >
      {dot && (
        <span className={clsx('h-1.5 w-1.5 rounded-full animate-pulse', dotMap[variant])} />
      )}
      {children}
    </span>
  )
}

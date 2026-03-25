import { useEffect, useState } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import clsx from 'clsx'

type AccentColor = 'blue' | 'green' | 'purple' | 'amber' | 'cyan' | 'rose'

interface Props {
  title: string
  value?: string | number
  change?: string
  changePositive?: boolean
  icon: React.ReactNode
  live?: boolean
  prefix?: string
  suffix?: string
  countTo?: number
  accent?: AccentColor
  subtitle?: string
  progress?: number // 0-100
}

const accentStyles: Record<AccentColor, { bg: string; icon: string; glow: string; bar: string; text: string; border: string }> = {
  blue:   { bg: 'bg-blue-500/10',   icon: 'text-blue-400',   glow: 'shadow-blue-500/10',   bar: 'bg-blue-500',   text: 'text-blue-400',   border: 'group-hover:border-blue-500/30' },
  green:  { bg: 'bg-green-500/10',  icon: 'text-green-400',  glow: 'shadow-green-500/10',  bar: 'bg-green-500',  text: 'text-green-400',  border: 'group-hover:border-green-500/30' },
  purple: { bg: 'bg-purple-500/10', icon: 'text-purple-400', glow: 'shadow-purple-500/10', bar: 'bg-purple-500', text: 'text-purple-400', border: 'group-hover:border-purple-500/30' },
  amber:  { bg: 'bg-amber-500/10',  icon: 'text-amber-400',  glow: 'shadow-amber-500/10',  bar: 'bg-amber-500',  text: 'text-amber-400',  border: 'group-hover:border-amber-500/30' },
  cyan:   { bg: 'bg-cyan-500/10',   icon: 'text-cyan-400',   glow: 'shadow-cyan-500/10',   bar: 'bg-cyan-500',   text: 'text-cyan-400',   border: 'group-hover:border-cyan-500/30' },
  rose:   { bg: 'bg-rose-500/10',   icon: 'text-rose-400',   glow: 'shadow-rose-500/10',   bar: 'bg-rose-500',   text: 'text-rose-400',   border: 'group-hover:border-rose-500/30' },
}

function useCountUp(target: number, duration = 1400) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    const start = Date.now()
    const step = () => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration])
  return count
}

export function KPICard({
  title, value, change, changePositive, icon, live, prefix = '', suffix = '', countTo,
  accent = 'blue', subtitle, progress,
}: Props) {
  const animated = useCountUp(countTo ?? 0)
  const displayValue = countTo !== undefined ? `${prefix}${animated.toLocaleString('tr-TR')}${suffix}` : value
  const a = accentStyles[accent]

  return (
    <div className={clsx(
      'group relative rounded-2xl border border-white/8 bg-[#111118] p-4 flex flex-col gap-3',
      'hover:shadow-lg transition-all duration-300',
      a.glow, a.border,
      'overflow-hidden'
    )}>
      {/* Top glow accent */}
      <div className={clsx('absolute inset-x-0 top-0 h-px opacity-60', a.bar)} />
      <div className={clsx('absolute top-0 left-4 right-4 h-6 opacity-20 blur-xl', a.bg)} />

      <div className="flex items-start justify-between relative">
        <div className={clsx('h-9 w-9 rounded-xl flex items-center justify-center', a.bg)}>
          <span className={a.icon}>{icon}</span>
        </div>
        {live && (
          <span className="flex items-center gap-1.5 text-[11px] text-green-400 font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
            </span>
            Canlı
          </span>
        )}
      </div>

      <div className="relative">
        <p className="text-[12px] text-[#8B8B9E] mb-1 font-medium">{title}</p>
        <p className="text-[22px] font-bold text-[#F1F1F3] tracking-tight leading-none">{displayValue}</p>
        {subtitle && <p className="text-[11px] text-[#4A4A5E] mt-1">{subtitle}</p>}
      </div>

      {progress !== undefined && (
        <div className="relative">
          <div className="flex justify-between text-[10px] text-[#4A4A5E] mb-1">
            <span>İlerleme</span><span>{progress}%</span>
          </div>
          <div className="h-1 rounded-full bg-white/5 overflow-hidden">
            <div
              className={clsx('h-full rounded-full transition-all duration-1000', a.bar)}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {change && (
        <div className={clsx(
          'flex items-center gap-1 text-[12px] font-semibold relative',
          changePositive ? 'text-green-400' : 'text-red-400'
        )}>
          {changePositive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
          {change}
        </div>
      )}
    </div>
  )
}

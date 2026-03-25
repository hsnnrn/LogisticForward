import clsx from 'clsx'
import { ArrowRight, Package, Clock } from 'lucide-react'
import { StatusBadge } from './StatusBadge'
import type { Load } from '../../types'

interface Props {
  load: Load
  selected?: boolean
  onClick?: () => void
}

const sourceColors: Record<string, string> = {
  'Ticaretport': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  'Logistics Exchange': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  'Web Scrape': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  'Manuel': 'bg-gray-500/10 text-gray-400 border-gray-500/20',
}

const statusConfig: Record<Load['status'], { variant: 'warning' | 'success' | 'info' | 'neutral'; label: string; dot?: boolean }> = {
  searching: { variant: 'warning', label: 'Nakliyeci Aranıyor...', dot: true },
  found: { variant: 'success', label: 'Nakliyeci Bulundu' },
  offered: { variant: 'info', label: 'Teklif Gönderildi' },
  connected: { variant: 'success', label: 'Bağlandı ✓' },
  completed: { variant: 'neutral', label: 'Tamamlandı' },
}

export function LoadCard({ load, selected, onClick }: Props) {
  const status = statusConfig[load.status]

  return (
    <button
      onClick={onClick}
      className={clsx(
        'w-full text-left rounded-xl border p-4 transition-all cursor-pointer',
        selected
          ? 'border-blue-500/40 bg-blue-500/5'
          : 'border-white/8 bg-[#111118] hover:border-white/15'
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded">
            {load.id}
          </span>
          <span className={clsx('text-[10px] border rounded px-1.5 py-0.5', sourceColors[load.source])}>
            {load.source}
          </span>
        </div>
        <StatusBadge variant={status.variant} dot={status.dot} size="sm">
          {status.label}
        </StatusBadge>
      </div>

      <div className="flex items-center gap-2 mb-2">
        <span className="text-[13px] font-semibold text-[#F1F1F3]">{load.from}</span>
        <ArrowRight size={14} className="text-[#4A4A5E] shrink-0" />
        <span className="text-[13px] font-semibold text-[#F1F1F3]">{load.to}</span>
      </div>

      <div className="flex items-center gap-3 text-[11px] text-[#8B8B9E] mb-3">
        <span className="flex items-center gap-1">
          <Package size={11} />
          {load.cargoType}
        </span>
        <span>{load.weight}t</span>
        <span>{load.volume}m³</span>
        <span className="flex items-center gap-1">
          <Clock size={11} />
          {load.postedMinutesAgo}dk önce
        </span>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-[12px] text-[#8B8B9E]">Tahmini değer</span>
        <span className="text-[13px] font-semibold text-[#F1F1F3]">
          ₺{load.estimatedValue.toLocaleString('tr-TR')}
        </span>
      </div>
    </button>
  )
}

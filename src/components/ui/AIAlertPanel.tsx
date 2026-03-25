import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FileWarning, Brain, Phone, Bot, AlertTriangle, ShieldCheck,
  Check, X, ChevronDown, ChevronUp, Clock
} from 'lucide-react'
import { mockAIAlerts, type AIAlert, type AIAlertType } from '../../mock/aiAlerts'
import toast from 'react-hot-toast'
import clsx from 'clsx'

const typeConfig: Record<AIAlertType, {
  icon: React.ReactNode
  label: string
  color: string
  bg: string
  border: string
}> = {
  document_approval: {
    icon: <FileWarning size={15} />,
    label: 'Belge Onayı',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
  },
  teach_ai: {
    icon: <Brain size={15} />,
    label: 'AI Öğretimi',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/20',
  },
  customer_call: {
    icon: <Phone size={15} />,
    label: 'Telefon İsteği',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
  },
  ai_briefing: {
    icon: <Bot size={15} />,
    label: 'AI Raporu',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/20',
  },
  price_anomaly: {
    icon: <AlertTriangle size={15} />,
    label: 'Fiyat Anomalisi',
    color: 'text-rose-400',
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/20',
  },
  new_carrier_verify: {
    icon: <ShieldCheck size={15} />,
    label: 'Nakliyeci Doğrulama',
    color: 'text-green-400',
    bg: 'bg-green-500/10',
    border: 'border-green-500/20',
  },
}

const priorityDot: Record<AIAlert['priority'], string> = {
  high: 'bg-red-400',
  medium: 'bg-amber-400',
  low: 'bg-blue-400',
}

function AlertCard({ alert, onAction, onDismiss }: {
  alert: AIAlert
  onAction: (alert: AIAlert, action: 'primary' | 'secondary') => void
  onDismiss: (id: string) => void
}) {
  const [expanded, setExpanded] = useState(false)
  const cfg = typeConfig[alert.type]

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 20, height: 0 }}
      transition={{ duration: 0.2 }}
      className={clsx(
        'rounded-xl border bg-[#111118] overflow-hidden transition-all',
        cfg.border
      )}
    >
      {/* Priority bar */}
      <div className={clsx('h-0.5', priorityDot[alert.priority] === 'bg-red-400' ? 'bg-red-500' : priorityDot[alert.priority] === 'bg-amber-400' ? 'bg-amber-500' : 'bg-blue-500')} />

      <div className="p-4">
        {/* Header */}
        <div className="flex items-start gap-3 mb-3">
          <div className={clsx('h-8 w-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5', cfg.bg)}>
            <span className={cfg.color}>{cfg.icon}</span>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5 flex-wrap">
              <span className={clsx('text-[10px] font-semibold px-1.5 py-0.5 rounded-full border', cfg.bg, cfg.border, cfg.color)}>
                {cfg.label}
              </span>
              <span className={clsx('h-1.5 w-1.5 rounded-full', priorityDot[alert.priority])} />
              <span className="text-[10px] text-[#4A4A5E] flex items-center gap-1">
                <Clock size={9} />
                {alert.minutesAgo}dk önce
              </span>
              {alert.relatedName && (
                <span className="text-[10px] text-[#8B8B9E] font-medium truncate">
                  · {alert.relatedName}
                </span>
              )}
            </div>
            <p className="text-[13px] font-semibold text-[#F1F1F3] leading-snug">{alert.title}</p>
          </div>

          <button
            onClick={() => onDismiss(alert.id)}
            className="p-1 rounded hover:bg-white/5 text-[#4A4A5E] hover:text-[#8B8B9E] transition-colors shrink-0"
          >
            <X size={13} />
          </button>
        </div>

        {/* Description */}
        <p className="text-[12px] text-[#8B8B9E] leading-relaxed mb-3 ml-11">{alert.description}</p>

        {/* Metadata chips */}
        {alert.metadata && Object.keys(alert.metadata).length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3 ml-11">
            {Object.entries(alert.metadata).map(([k, v]) => (
              <span key={k} className="flex items-center gap-1 text-[10px] rounded-lg px-2 py-1 bg-white/5 border border-white/8">
                <span className="text-[#4A4A5E]">{k}:</span>
                <span className="text-[#F1F1F3] font-medium">{v}</span>
              </span>
            ))}
          </div>
        )}

        {/* Detail expand */}
        {alert.detail && (
          <div className="ml-11 mb-3">
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-1 text-[11px] text-[#8B8B9E] hover:text-[#F1F1F3] transition-colors"
            >
              {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              {expanded ? 'Detayı Gizle' : 'Detayı Gör'}
            </button>
            <AnimatePresence>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="mt-2 rounded-lg bg-[#1A1A24] border border-white/5 px-3 py-2.5">
                    <p className="text-[11px] text-[#8B8B9E] whitespace-pre-line leading-relaxed">{alert.detail}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Actions */}
        {(alert.actionLabel || alert.actionLabel2) && (
          <div className="flex items-center gap-2 ml-11">
            {alert.actionLabel && (
              <button
                onClick={() => onAction(alert, 'primary')}
                className={clsx(
                  'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-colors',
                  alert.type === 'document_approval'   ? 'bg-amber-500/15 text-amber-400 border border-amber-500/25 hover:bg-amber-500/25' :
                  alert.type === 'teach_ai'            ? 'bg-purple-500/15 text-purple-400 border border-purple-500/25 hover:bg-purple-500/25' :
                  alert.type === 'customer_call'       ? 'bg-blue-500/15 text-blue-400 border border-blue-500/25 hover:bg-blue-500/25' :
                  alert.type === 'new_carrier_verify'  ? 'bg-green-500/15 text-green-400 border border-green-500/25 hover:bg-green-500/25' :
                  alert.type === 'price_anomaly'       ? 'bg-rose-500/15 text-rose-400 border border-rose-500/25 hover:bg-rose-500/25' :
                  'bg-cyan-500/15 text-cyan-400 border border-cyan-500/25 hover:bg-cyan-500/25'
                )}
              >
                <Check size={12} />
                {alert.actionLabel}
              </button>
            )}
            {alert.actionLabel2 && (
              <button
                onClick={() => onAction(alert, 'secondary')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium text-[#8B8B9E] border border-white/8 hover:text-[#F1F1F3] hover:border-white/15 transition-colors"
              >
                {alert.actionLabel2}
              </button>
            )}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export function AIAlertPanel() {
  const [alerts, setAlerts] = useState<AIAlert[]>(mockAIAlerts.filter((a) => a.status === 'pending'))
  const [filterType, setFilterType] = useState<AIAlertType | 'all'>('all')

  const handleAction = (alert: AIAlert, action: 'primary' | 'secondary') => {
    console.log(`[AI Alert] Action "${action}" on alert "${alert.id}"`)

    const messages: Record<AIAlertType, { primary: string; secondary: string }> = {
      document_approval: { primary: 'Belge onaylandı ✓', secondary: 'Nakliyeciden yeni belge istendi' },
      teach_ai:          { primary: 'AI bu senaryoyu öğrendi — Kabul modeli güncellendi', secondary: 'AI bu senaryoyu öğrendi — Reddet modeli güncellendi' },
      customer_call:     { primary: 'Arama planlandı — Takvime eklendi', secondary: 'AI\'a devam etmesi söylendi' },
      ai_briefing:       { primary: 'Okundu olarak işaretlendi', secondary: 'Okundu' },
      price_anomaly:     { primary: 'Fiyat kabul edildi, işlem devam ediyor', secondary: 'Nakliyeci atlandı, sıradaki deneniyor' },
      new_carrier_verify:{ primary: 'Nakliyeci DB\'ye eklendi', secondary: 'Nakliyeci reddedildi' },
    }

    const msg = messages[alert.type]
    toast.success(action === 'primary' ? msg.primary : msg.secondary)
    setAlerts((prev) => prev.filter((a) => a.id !== alert.id))
  }

  const handleDismiss = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id))
    toast('Uyarı kapatıldı', { icon: '👋' })
  }

  const filtered = filterType === 'all' ? alerts : alerts.filter((a) => a.type === filterType)
  const highCount = alerts.filter((a) => a.priority === 'high').length

  const filterTabs: { type: AIAlertType | 'all'; label: string; count: number }[] = [
    { type: 'all', label: 'Tümü', count: alerts.length },
    { type: 'document_approval', label: 'Belge', count: alerts.filter((a) => a.type === 'document_approval').length },
    { type: 'customer_call', label: 'Arama', count: alerts.filter((a) => a.type === 'customer_call').length },
    { type: 'teach_ai', label: 'Öğret', count: alerts.filter((a) => a.type === 'teach_ai').length },
    { type: 'ai_briefing', label: 'Rapor', count: alerts.filter((a) => a.type === 'ai_briefing').length },
  ]

  return (
    <div className="rounded-2xl border border-red-500/20 bg-[#0F0A0A] overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-red-500/15 bg-gradient-to-r from-red-500/5 to-transparent">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="relative h-9 w-9 rounded-xl bg-red-500/15 border border-red-500/25 flex items-center justify-center">
              <AlertTriangle size={16} className="text-red-400" />
              {highCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 h-4 w-4 rounded-full bg-red-500 text-[9px] text-white flex items-center justify-center font-bold">
                  {highCount}
                </span>
              )}
            </div>
            <div>
              <h3 className="text-[14px] font-bold text-[#F1F1F3]">İnsan Müdahalesi Gerekiyor</h3>
              <p className="text-[11px] text-[#8B8B9E]">AI'ın çözemediği — senin onayını bekleyen işler</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {highCount > 0 && (
              <span className="flex items-center gap-1.5 text-[11px] text-red-400 font-medium bg-red-500/10 border border-red-500/20 px-2.5 py-1 rounded-full">
                <span className="h-1.5 w-1.5 rounded-full bg-red-400 animate-pulse" />
                {highCount} acil
              </span>
            )}
            <span className="text-[12px] text-[#8B8B9E]">{alerts.length} bekliyor</span>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex items-center gap-1">
          {filterTabs.map((tab) => (
            tab.count > 0 || tab.type === 'all' ? (
              <button
                key={tab.type}
                onClick={() => setFilterType(tab.type)}
                className={clsx(
                  'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all',
                  filterType === tab.type
                    ? 'bg-red-500/15 text-red-400 border border-red-500/25'
                    : 'text-[#8B8B9E] hover:text-[#F1F1F3] hover:bg-white/5'
                )}
              >
                {tab.label}
                {tab.count > 0 && (
                  <span className={clsx(
                    'h-4 min-w-4 px-1 rounded-full text-[9px] font-bold flex items-center justify-center',
                    filterType === tab.type ? 'bg-red-500/30 text-red-300' : 'bg-white/10 text-[#8B8B9E]'
                  )}>
                    {tab.count}
                  </span>
                )}
              </button>
            ) : null
          ))}
        </div>
      </div>

      {/* Alert list */}
      <div className="p-4 space-y-3 max-h-[480px] overflow-y-auto">
        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-10 flex flex-col items-center justify-center text-center"
            >
              <div className="h-12 w-12 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-3">
                <Check size={20} className="text-green-400" />
              </div>
              <p className="text-[13px] text-[#F1F1F3] font-medium">Bekleyen işlem yok</p>
              <p className="text-[11px] text-[#4A4A5E] mt-1">AI tüm işlemleri çözüyor</p>
            </motion.div>
          ) : (
            filtered.map((alert) => (
              <AlertCard
                key={alert.id}
                alert={alert}
                onAction={handleAction}
                onDismiss={handleDismiss}
              />
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FileWarning, Brain, Phone, Bot, AlertTriangle, ShieldCheck,
  Check, X, ChevronDown, ChevronUp, Clock, CheckCircle, XCircle,
  Inbox, Filter, ArrowRight, User, Truck, Package, BarChart3
} from 'lucide-react'
import { PageWrapper } from '../components/layout/PageWrapper'
import { mockAIAlerts, type AIAlert, type AIAlertType } from '../mock/aiAlerts'
import toast from 'react-hot-toast'
import clsx from 'clsx'

// ─── Config maps ──────────────────────────────────────────────────────────────
const typeConfig: Record<AIAlertType, {
  icon: React.ReactNode
  label: string
  color: string
  bg: string
  border: string
  glow: string
}> = {
  document_approval: {
    icon: <FileWarning size={14} />,
    label: 'Belge Onayı',
    color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/25', glow: 'shadow-amber-500/10',
  },
  teach_ai: {
    icon: <Brain size={14} />,
    label: 'AI Öğretimi',
    color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/25', glow: 'shadow-purple-500/10',
  },
  customer_call: {
    icon: <Phone size={14} />,
    label: 'Telefon İsteği',
    color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/25', glow: 'shadow-blue-500/10',
  },
  ai_briefing: {
    icon: <Bot size={14} />,
    label: 'AI Raporu',
    color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/25', glow: 'shadow-cyan-500/10',
  },
  price_anomaly: {
    icon: <AlertTriangle size={14} />,
    label: 'Fiyat Anomalisi',
    color: 'text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/25', glow: 'shadow-rose-500/10',
  },
  new_carrier_verify: {
    icon: <ShieldCheck size={14} />,
    label: 'Nakliyeci Doğrulama',
    color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/25', glow: 'shadow-green-500/10',
  },
}

const priorityConfig = {
  high:   { label: 'Yüksek',  dot: 'bg-red-500',   text: 'text-red-400',   badge: 'bg-red-500/15 text-red-400 border-red-500/25' },
  medium: { label: 'Orta',    dot: 'bg-amber-500', text: 'text-amber-400', badge: 'bg-amber-500/15 text-amber-400 border-amber-500/25' },
  low:    { label: 'Düşük',   dot: 'bg-blue-500',  text: 'text-blue-400',  badge: 'bg-blue-500/15 text-blue-400 border-blue-500/25' },
}

const relatedTypeIcon: Record<string, React.ReactNode> = {
  carrier:  <Truck size={11} />,
  customer: <User size={11} />,
  load:     <Package size={11} />,
  deal:     <BarChart3 size={11} />,
}

const actionToastMap: Record<AIAlertType, { primary: string; secondary: string }> = {
  document_approval:  { primary: 'Belge onaylandı. Nakliyeciyle devam ediliyor.',        secondary: 'Nakliyeciden yeni belge istendi.' },
  teach_ai:           { primary: 'AI bu senaryoyu "kabul" olarak öğrendi.',              secondary: 'AI bu senaryoyu "red" olarak öğrendi.' },
  customer_call:      { primary: 'Arama takvime eklendi.',                               secondary: 'AI\'a devam etmesi iletildi.' },
  ai_briefing:        { primary: 'Rapor okundu olarak işaretlendi.',                     secondary: 'Kapatıldı.' },
  price_anomaly:      { primary: 'Anormal fiyat kabul edildi, işlem devam ediyor.',      secondary: 'Nakliyeci atlandı, sıradaki deneniyor.' },
  new_carrier_verify: { primary: 'Nakliyeci sisteme eklendi ve DB\'ye kaydedildi.',      secondary: 'Nakliyeci reddedildi.' },
}

// ─── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({ label, value, sub, color }: { label: string; value: number; sub?: string; color: string }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-[#111118] px-5 py-4">
      <p className={clsx('text-[26px] font-bold leading-none', color)}>{value}</p>
      <p className="text-[12px] font-medium text-[#F1F1F3] mt-1.5">{label}</p>
      {sub && <p className="text-[11px] text-[#4A4A5E] mt-0.5">{sub}</p>}
    </div>
  )
}

// ─── Task Row (list item) ─────────────────────────────────────────────────────
function TaskRow({
  alert, selected, onClick
}: {
  alert: AIAlert; selected: boolean; onClick: () => void
}) {
  const tc = typeConfig[alert.type]
  const pc = priorityConfig[alert.priority]

  return (
    <button
      onClick={onClick}
      className={clsx(
        'w-full text-left flex items-start gap-3 px-4 py-3.5 border-b border-white/[0.04] transition-all group relative',
        selected
          ? 'bg-blue-500/[0.07] before:absolute before:left-0 before:top-2 before:bottom-2 before:w-0.5 before:bg-blue-500 before:rounded-r'
          : 'hover:bg-white/[0.02]',
        alert.status !== 'pending' && 'opacity-55'
      )}
    >
      {/* Type icon */}
      <div className={clsx('h-8 w-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5', tc.bg)}>
        <span className={tc.color}>{tc.icon}</span>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          {/* Priority dot */}
          <span className={clsx('h-1.5 w-1.5 rounded-full shrink-0', pc.dot)} />
          <span className="text-[10px] text-[#4A4A5E]">{tc.label}</span>
          {alert.relatedName && (
            <>
              <span className="text-[#4A4A5E] text-[10px]">·</span>
              <span className="flex items-center gap-1 text-[10px] text-[#8B8B9E]">
                {alert.relatedType && relatedTypeIcon[alert.relatedType]}
                {alert.relatedName}
              </span>
            </>
          )}
          <span className="ml-auto flex items-center gap-1 text-[10px] text-[#4A4A5E] shrink-0">
            <Clock size={9} />
            {alert.status === 'pending' ? `${alert.minutesAgo}dk önce` : alert.resolvedAt ?? ''}
          </span>
        </div>
        <p className={clsx('text-[13px] font-medium leading-snug truncate', selected ? 'text-[#F1F1F3]' : 'text-[#C8C8D4]')}>
          {alert.title}
        </p>
        <p className="text-[11px] text-[#8B8B9E] mt-0.5 truncate">{alert.description}</p>
      </div>

      {alert.status === 'resolved' && <CheckCircle size={14} className="text-green-500 shrink-0 mt-1" />}
      {alert.status === 'dismissed' && <XCircle size={14} className="text-[#4A4A5E] shrink-0 mt-1" />}
      {alert.status === 'pending' && selected && (
        <ArrowRight size={14} className="text-blue-400 shrink-0 mt-1" />
      )}
    </button>
  )
}

// ─── Task Detail Panel ────────────────────────────────────────────────────────
function TaskDetail({ alert, onAction, onDismiss }: {
  alert: AIAlert
  onAction: (a: AIAlert, which: 'primary' | 'secondary') => void
  onDismiss: (id: string) => void
}) {
  const [detailOpen, setDetailOpen] = useState(true)
  const tc = typeConfig[alert.type]
  const pc = priorityConfig[alert.priority]

  return (
    <motion.div
      key={alert.id}
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.18 }}
      className="h-full flex flex-col"
    >
      {/* Header */}
      <div className="px-6 py-5 border-b border-white/8 shrink-0">
        <div className="flex items-start gap-3">
          <div className={clsx('h-10 w-10 rounded-xl flex items-center justify-center shrink-0', tc.bg)}>
            <span className={clsx(tc.color, 'text-[17px]')}>{tc.icon}</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className={clsx('text-[11px] font-semibold px-2 py-0.5 rounded-full border', tc.bg, tc.border, tc.color)}>
                {tc.label}
              </span>
              <span className={clsx('text-[11px] font-semibold px-2 py-0.5 rounded-full border', pc.badge)}>
                {pc.label} Öncelik
              </span>
              {alert.status !== 'pending' && (
                <span className={clsx(
                  'text-[11px] px-2 py-0.5 rounded-full border',
                  alert.status === 'resolved'
                    ? 'bg-green-500/10 text-green-400 border-green-500/20'
                    : 'bg-white/5 text-[#8B8B9E] border-white/10'
                )}>
                  {alert.status === 'resolved' ? 'Çözüldü' : 'Kapatıldı'}
                </span>
              )}
            </div>
            <h2 className="text-[15px] font-semibold text-[#F1F1F3] leading-snug">{alert.title}</h2>
            <p className="text-[11px] text-[#4A4A5E] mt-1 flex items-center gap-1">
              <Clock size={10} />
              {alert.createdAt} · {alert.minutesAgo}dk önce oluşturuldu
              {alert.resolvedAt && ` · ${alert.resolvedAt} çözüldü`}
            </p>
          </div>
          {alert.status === 'pending' && (
            <button
              onClick={() => onDismiss(alert.id)}
              className="p-1.5 rounded-lg hover:bg-white/5 text-[#4A4A5E] hover:text-[#8B8B9E] transition-colors shrink-0"
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>

      {/* Body — scrollable */}
      <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">

        {/* Related entity */}
        {alert.relatedName && (
          <div className="flex items-center gap-3 rounded-xl bg-[#1A1A24] border border-white/8 px-4 py-3">
            <div className="h-8 w-8 rounded-lg bg-white/5 flex items-center justify-center text-[#8B8B9E]">
              {alert.relatedType ? relatedTypeIcon[alert.relatedType] : <Package size={13} />}
            </div>
            <div>
              <p className="text-[11px] text-[#4A4A5E]">İlgili Kayıt</p>
              <p className="text-[13px] font-medium text-[#F1F1F3]">{alert.relatedName}</p>
            </div>
            <ArrowRight size={14} className="text-[#4A4A5E] ml-auto" />
          </div>
        )}

        {/* Description */}
        <div>
          <p className="text-[11px] font-semibold text-[#4A4A5E] uppercase tracking-wider mb-2">Açıklama</p>
          <p className="text-[13px] text-[#C8C8D4] leading-relaxed">{alert.description}</p>
        </div>

        {/* Detail (collapsible) */}
        {alert.detail && (
          <div>
            <button
              onClick={() => setDetailOpen(!detailOpen)}
              className="flex items-center gap-2 text-[11px] font-semibold text-[#4A4A5E] uppercase tracking-wider hover:text-[#8B8B9E] transition-colors w-full"
            >
              <span className="flex-1 text-left">Teknik Detay</span>
              {detailOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
            </button>
            <AnimatePresence initial={false}>
              {detailOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="mt-2.5 rounded-xl bg-[#0D0D15] border border-white/[0.06] px-4 py-3.5">
                    <p className="text-[12px] text-[#8B8B9E] whitespace-pre-line leading-relaxed font-mono">{alert.detail}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Metadata grid */}
        {alert.metadata && Object.keys(alert.metadata).length > 0 && (
          <div>
            <p className="text-[11px] font-semibold text-[#4A4A5E] uppercase tracking-wider mb-3">Veriler</p>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(alert.metadata).map(([k, v]) => (
                <div key={k} className="rounded-xl bg-[#1A1A24] border border-white/[0.06] px-3.5 py-2.5">
                  <p className="text-[10px] text-[#4A4A5E] mb-0.5">{k}</p>
                  <p className="text-[13px] font-semibold text-[#F1F1F3]">{v}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Actions — sticky bottom */}
      {alert.status === 'pending' && (alert.actionLabel || alert.actionLabel2) && (
        <div className="px-6 py-4 border-t border-white/8 bg-[#0D0D15] shrink-0 space-y-2">
          {alert.actionLabel && (
            <button
              onClick={() => onAction(alert, 'primary')}
              className={clsx(
                'w-full py-2.5 rounded-xl text-[13px] font-semibold flex items-center justify-center gap-2 transition-all active:scale-[0.98]',
                alert.type === 'document_approval'   ? 'bg-amber-500 text-white hover:bg-amber-400 shadow-lg shadow-amber-500/20' :
                alert.type === 'teach_ai'            ? 'bg-purple-600 text-white hover:bg-purple-500 shadow-lg shadow-purple-500/20' :
                alert.type === 'customer_call'       ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-500/20' :
                alert.type === 'new_carrier_verify'  ? 'bg-green-600 text-white hover:bg-green-500 shadow-lg shadow-green-500/20' :
                alert.type === 'price_anomaly'       ? 'bg-rose-600 text-white hover:bg-rose-500 shadow-lg shadow-rose-500/20' :
                'bg-cyan-600 text-white hover:bg-cyan-500 shadow-lg shadow-cyan-500/20'
              )}
            >
              <Check size={15} />
              {alert.actionLabel}
            </button>
          )}
          {alert.actionLabel2 && (
            <button
              onClick={() => onAction(alert, 'secondary')}
              className="w-full py-2.5 rounded-xl text-[13px] font-medium text-[#8B8B9E] border border-white/10 hover:text-[#F1F1F3] hover:border-white/20 flex items-center justify-center gap-2 transition-all"
            >
              {alert.actionLabel2}
            </button>
          )}
        </div>
      )}

      {alert.status !== 'pending' && (
        <div className="px-6 py-4 border-t border-white/8 shrink-0">
          <div className={clsx(
            'flex items-center gap-2 rounded-xl px-4 py-3',
            alert.status === 'resolved' ? 'bg-green-500/10 border border-green-500/20' : 'bg-white/5 border border-white/8'
          )}>
            {alert.status === 'resolved'
              ? <CheckCircle size={15} className="text-green-400" />
              : <XCircle size={15} className="text-[#8B8B9E]" />
            }
            <p className="text-[12px] font-medium text-[#F1F1F3]">
              {alert.status === 'resolved' ? 'Bu görev çözüldü' : 'Bu görev kapatıldı'}
              {alert.resolvedAt && ` — ${alert.resolvedAt}`}
            </p>
          </div>
        </div>
      )}
    </motion.div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────
type FilterTab = 'all' | 'pending' | 'resolved' | AIAlertType

export function Tasks() {
  const [alerts, setAlerts] = useState<AIAlert[]>(mockAIAlerts)
  const [selectedId, setSelectedId] = useState<string | null>(alerts.find((a) => a.status === 'pending')?.id ?? null)
  const [activeFilter, setActiveFilter] = useState<FilterTab>('pending')
  const [showFilter, setShowFilter] = useState(false)

  const pending = alerts.filter((a) => a.status === 'pending')
  const resolved = alerts.filter((a) => a.status !== 'pending')
  const highPriority = pending.filter((a) => a.priority === 'high')

  const filtered = useMemo(() => {
    if (activeFilter === 'all') return alerts
    if (activeFilter === 'pending') return pending
    if (activeFilter === 'resolved') return resolved
    return alerts.filter((a) => a.type === activeFilter)
  }, [alerts, activeFilter, pending, resolved])

  const selected = alerts.find((a) => a.id === selectedId) ?? null

  const handleAction = (alert: AIAlert, which: 'primary' | 'secondary') => {
    console.log(`[AI Task] action="${which}" on task="${alert.id}"`)
    const msg = actionToastMap[alert.type]
    toast.success(which === 'primary' ? msg.primary : msg.secondary)
    setAlerts((prev) => prev.map((a) => a.id === alert.id ? { ...a, status: 'resolved', resolvedAt: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }) } : a))
    // Auto-select next pending
    const next = alerts.find((a) => a.status === 'pending' && a.id !== alert.id)
    setSelectedId(next?.id ?? null)
  }

  const handleDismiss = (id: string) => {
    setAlerts((prev) => prev.map((a) => a.id === id ? { ...a, status: 'dismissed' } : a))
    toast('Görev kapatıldı', { icon: '👋' })
    const next = alerts.find((a) => a.status === 'pending' && a.id !== id)
    setSelectedId(next?.id ?? null)
  }

  const filterTabs: { id: FilterTab; label: string; count: number }[] = [
    { id: 'pending',  label: 'Bekleyen', count: pending.length },
    { id: 'resolved', label: 'Tamamlanan', count: resolved.length },
    { id: 'all',      label: 'Tümü', count: alerts.length },
  ]

  return (
    <PageWrapper title="Görev Merkezi" subtitle="AI'ın insan onayına ihtiyaç duyduğu işler">

      {/* ── Stats Row ──────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-4 gap-3 mb-6">
        <StatCard label="Bekleyen Görev" value={pending.length} sub="Aksiyon gerekiyor" color="text-[#F1F1F3]" />
        <StatCard label="Yüksek Öncelikli" value={highPriority.length} sub="Hemen işlenmeli" color="text-red-400" />
        <StatCard label="Bugün Tamamlanan" value={resolved.length} sub="Son 24 saat" color="text-green-400" />
        <StatCard
          label="Ort. Çözüm Süresi"
          value={14}
          sub="dakika"
          color="text-blue-400"
        />
      </div>

      {/* ── Main Layout: List + Detail ─────────────────────────────────────── */}
      <div className="flex gap-4 h-[calc(100vh-260px)]">

        {/* ── Left: Task List ── */}
        <div className="w-[360px] shrink-0 rounded-2xl border border-white/8 bg-[#0D0D15] flex flex-col overflow-hidden">

          {/* List header + filter tabs */}
          <div className="px-4 pt-4 pb-0 border-b border-white/[0.06] shrink-0">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Inbox size={15} className="text-[#8B8B9E]" />
                <span className="text-[13px] font-semibold text-[#F1F1F3]">Görevler</span>
                {pending.length > 0 && (
                  <span className="h-5 min-w-5 px-1.5 rounded-full bg-red-500/20 text-red-400 text-[10px] font-bold flex items-center justify-center border border-red-500/30">
                    {pending.length}
                  </span>
                )}
              </div>
              <button
                onClick={() => setShowFilter(!showFilter)}
                className={clsx('p-1.5 rounded-lg transition-colors', showFilter ? 'bg-blue-500/15 text-blue-400' : 'hover:bg-white/5 text-[#8B8B9E]')}
              >
                <Filter size={13} />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 pb-0">
              {filterTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={clsx(
                    'flex items-center gap-1.5 px-3 py-2 text-[12px] font-medium transition-all border-b-2 -mb-px',
                    activeFilter === tab.id
                      ? 'text-blue-400 border-blue-500'
                      : 'text-[#8B8B9E] border-transparent hover:text-[#F1F1F3]'
                  )}
                >
                  {tab.label}
                  {tab.count > 0 && (
                    <span className={clsx(
                      'text-[9px] font-bold px-1 rounded',
                      activeFilter === tab.id ? 'text-blue-400' : 'text-[#4A4A5E]'
                    )}>
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Type filter (expandable) */}
          <AnimatePresence>
            {showFilter && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden border-b border-white/[0.06] shrink-0"
              >
                <div className="px-3 py-3 flex flex-wrap gap-1.5">
                  {(Object.keys(typeConfig) as AIAlertType[]).map((type) => {
                    const tc = typeConfig[type]
                    const count = alerts.filter((a) => a.type === type).length
                    if (count === 0) return null
                    return (
                      <button
                        key={type}
                        onClick={() => { setActiveFilter(type); setShowFilter(false) }}
                        className={clsx(
                          'flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-medium border transition-all',
                          activeFilter === type ? `${tc.bg} ${tc.border} ${tc.color}` : 'bg-white/[0.03] border-white/8 text-[#8B8B9E] hover:text-[#F1F1F3]'
                        )}
                      >
                        <span className={activeFilter === type ? tc.color : 'text-[#4A4A5E]'}>{tc.icon}</span>
                        {tc.label}
                        <span className="text-[9px] opacity-60">{count}</span>
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Task rows */}
          <div className="flex-1 overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-40 text-center px-6">
                <CheckCircle size={28} className="text-green-500 mb-3" />
                <p className="text-[13px] text-[#8B8B9E] font-medium">Bekleyen görev yok</p>
                <p className="text-[11px] text-[#4A4A5E] mt-1">AI tüm işlemleri başarıyla yönetiyor</p>
              </div>
            ) : (
              <AnimatePresence initial={false}>
                {filtered.map((alert) => (
                  <motion.div
                    key={alert.id}
                    layout
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <TaskRow
                      alert={alert}
                      selected={selectedId === alert.id}
                      onClick={() => setSelectedId(alert.id)}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </div>

        {/* ── Right: Detail Panel ── */}
        <div className="flex-1 rounded-2xl border border-white/8 bg-[#0D0D15] overflow-hidden">
          <AnimatePresence mode="wait">
            {selected ? (
              <TaskDetail
                key={selected.id}
                alert={selected}
                onAction={handleAction}
                onDismiss={handleDismiss}
              />
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center text-center px-8"
              >
                <div className="h-16 w-16 rounded-2xl bg-[#111118] border border-white/8 flex items-center justify-center mb-4">
                  <Inbox size={26} className="text-[#4A4A5E]" />
                </div>
                <p className="text-[14px] font-semibold text-[#8B8B9E]">Görev seçilmedi</p>
                <p className="text-[12px] text-[#4A4A5E] mt-1">Soldan bir görevi seçerek detayları incele</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </PageWrapper>
  )
}

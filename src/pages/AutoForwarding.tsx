import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Pause, Play, Bot, Star } from 'lucide-react'
import { PageWrapper } from '../components/layout/PageWrapper'
import { LoadCard } from '../components/ui/LoadCard'
import { NegotiationPopup } from '../components/ui/NegotiationPopup'
import { StatusBadge } from '../components/ui/StatusBadge'
import { useForwardingStore } from '../store/useForwardingStore'
import { autoRefreshLoads } from '../mock/loads'
import type { Negotiation } from '../types'
import toast from 'react-hot-toast'

let autoLoadIndex = 0

const statusConfig: Record<Negotiation['status'], { variant: 'warning' | 'success' | 'danger' | 'info'; label: string }> = {
  ongoing: { variant: 'warning', label: 'Pazarlık Devam Ediyor' },
  accepted: { variant: 'success', label: 'Kabul Etti ✓' },
  rejected: { variant: 'danger', label: 'Reddetti ✗' },
  countered: { variant: 'info', label: 'Karşı Teklif' },
}

function NegotiationCard({ negotiation }: { negotiation: Negotiation }) {
  const [hovered, setHovered] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const status = statusConfig[negotiation.status]

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative rounded-xl border border-white/8 bg-[#111118] p-4 hover:border-white/15 transition-colors cursor-pointer"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-[13px] font-semibold text-[#F1F1F3]">{negotiation.carrierName}</p>
          <div className="flex items-center gap-1 mt-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={11}
                className={i < Math.floor(negotiation.carrierRating) ? 'text-amber-400 fill-amber-400' : 'text-[#4A4A5E]'}
              />
            ))}
            <span className="text-[10px] text-[#8B8B9E] ml-1">{negotiation.carrierRating}</span>
          </div>
        </div>
        <StatusBadge variant={status.variant}>{status.label}</StatusBadge>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-3 text-[11px]">
        <div className="rounded-lg bg-[#1A1A24] px-2.5 py-2">
          <p className="text-[#4A4A5E] mb-0.5">Araç / Kapasite</p>
          <p className="text-[#F1F1F3] font-medium">{negotiation.vehicleType} · {negotiation.capacity}t</p>
        </div>
        <div className="rounded-lg bg-[#1A1A24] px-2.5 py-2">
          <p className="text-[#4A4A5E] mb-0.5">AI Açılış Teklifi</p>
          <p className="text-[#F1F1F3] font-medium">₺{negotiation.aiOpeningOffer.toLocaleString('tr-TR')}</p>
        </div>
      </div>

      <div className="flex items-center justify-between mb-2">
        <div>
          <p className="text-[10px] text-[#4A4A5E] mb-0.5">Güncel Teklif</p>
          <p className="text-[14px] font-bold text-[#F1F1F3]">₺{negotiation.currentOffer.toLocaleString('tr-TR')}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-[#4A4A5E] mb-0.5">Bu fiyatla kâr</p>
          <p className="text-[13px] font-semibold text-green-400">
            ₺{negotiation.profitIfClosed.toLocaleString('tr-TR')}
            <span className="text-[10px] text-[#8B8B9E] ml-1">(%{negotiation.marginIfClosed.toFixed(1)})</span>
          </p>
        </div>
      </div>

      <p className="text-[11px] text-[#8B8B9E] truncate">{negotiation.lastMessage}</p>

      <p className="text-[10px] text-[#4A4A5E] mt-1.5">Hover yaparak diyaloğu görün</p>

      <NegotiationPopup
        negotiation={negotiation}
        anchorRef={cardRef as React.RefObject<HTMLElement>}
        visible={hovered}
      />
    </div>
  )
}

export function AutoForwarding() {
  const {
    autoLoads, addAutoLoad,
    selectedLoadId, setSelectedLoadId,
    isAutoPaused, toggleAutoPause,
    negotiations,
  } = useForwardingStore()

  const [lastScanTime, setLastScanTime] = useState(2)

  // Auto-refresh simulation: new load every 30s
  useEffect(() => {
    if (isAutoPaused) return
    const interval = setInterval(() => {
      const load = autoRefreshLoads[autoLoadIndex % autoRefreshLoads.length]
      autoLoadIndex++
      addAutoLoad({ ...load, id: `LF-${2260 + autoLoadIndex}`, postedMinutesAgo: 1 })
      toast.success(`Yeni yük bulundu: ${load.from.split(',')[0]}→${load.to} ${load.weight}t`, {
        icon: '📦',
      })
      setLastScanTime(0)
    }, 30000)
    return () => clearInterval(interval)
  }, [isAutoPaused, addAutoLoad])

  // Scan timer
  useEffect(() => {
    if (isAutoPaused) return
    const interval = setInterval(() => setLastScanTime((t) => t + 1), 60000)
    return () => clearInterval(interval)
  }, [isAutoPaused])

  // Price fluctuation: ±5% every 20s
  const { updateNegotiationPrice } = useForwardingStore()
  useEffect(() => {
    if (isAutoPaused) return
    const interval = setInterval(() => {
      negotiations.forEach((neg) => {
        if (neg.status === 'ongoing' || neg.status === 'countered') {
          const change = (Math.random() - 0.5) * 0.1
          const newPrice = Math.round(neg.currentOffer * (1 + change) / 500) * 500
          updateNegotiationPrice(neg.id, newPrice)
        }
      })
    }, 20000)
    return () => clearInterval(interval)
  }, [isAutoPaused, negotiations, updateNegotiationPrice])

  const selectedLoad = autoLoads.find((l) => l.id === selectedLoadId)
  const matchedNegotiations = negotiations.filter((n) => n.loadId === selectedLoadId)

  return (
    <PageWrapper title="Otomatik Yük Eşleştirme" subtitle="AI gerçek zamanlı yük ve nakliyeci tarama">
      {/* Status bar */}
      <div className="flex items-center justify-between mb-5 rounded-xl border border-white/8 bg-[#111118] px-4 py-3">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Bot size={16} className="text-blue-400" />
            <span className="text-[13px] font-semibold text-[#F1F1F3]">
              {isAutoPaused ? 'AI Duraklatıldı' : 'AI Aktif'}
            </span>
          </div>
          {!isAutoPaused && (
            <>
              <span className="text-[#4A4A5E]">·</span>
              <span className="text-[12px] text-[#8B8B9E]">
                Son tarama: {lastScanTime === 0 ? 'Az önce' : `${lastScanTime}dk önce`}
              </span>
              <span className="text-[#4A4A5E]">·</span>
              <span className="text-[12px] text-[#8B8B9E]">{autoLoads.length} yük bulundu</span>
            </>
          )}
        </div>
        <button
          onClick={toggleAutoPause}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-[13px] font-medium transition-colors ${
            isAutoPaused
              ? 'bg-green-500/15 text-green-400 border border-green-500/25 hover:bg-green-500/25'
              : 'bg-amber-500/15 text-amber-400 border border-amber-500/25 hover:bg-amber-500/25'
          }`}
        >
          {isAutoPaused ? <Play size={14} /> : <Pause size={14} />}
          {isAutoPaused ? 'Devam Et' : 'Duraklat'}
        </button>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-2 gap-5">
        {/* Left: Loads */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[13px] font-semibold text-[#F1F1F3]">Bulunan Yükler</h2>
            <span className="text-[11px] text-[#8B8B9E]">{autoLoads.length} yük</span>
          </div>
          <div className="space-y-3 max-h-[calc(100vh-240px)] overflow-y-auto pr-1">
            <AnimatePresence initial={false}>
              {autoLoads.map((load) => (
                <motion.div
                  key={load.id}
                  initial={{ opacity: 0, x: -16, height: 0 }}
                  animate={{ opacity: 1, x: 0, height: 'auto' }}
                  transition={{ duration: 0.3 }}
                >
                  <LoadCard
                    load={load}
                    selected={selectedLoadId === load.id}
                    onClick={() => setSelectedLoadId(load.id)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Negotiations */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[13px] font-semibold text-[#F1F1F3]">
              {selectedLoad
                ? `Eşleşen Nakliyeciler — ${selectedLoad.id}`
                : 'Eşleşen Nakliyeciler'}
            </h2>
            {matchedNegotiations.length > 0 && (
              <span className="text-[11px] text-[#8B8B9E]">{matchedNegotiations.length} müzakere</span>
            )}
          </div>

          {!selectedLoad && (
            <div className="flex flex-col items-center justify-center h-48 rounded-xl border border-dashed border-white/10 text-center">
              <p className="text-[13px] text-[#8B8B9E]">Soldaki listeden bir yük seçin</p>
            </div>
          )}

          {selectedLoad && matchedNegotiations.length === 0 && (
            <div className="flex flex-col items-center justify-center h-48 rounded-xl border border-dashed border-white/10 text-center">
              <div className="flex items-center gap-2 text-amber-400 mb-2">
                <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
                <p className="text-[13px] font-medium">Nakliyeci Aranıyor...</p>
              </div>
              <p className="text-[11px] text-[#4A4A5E]">AI aktif olarak tarama yapıyor</p>
            </div>
          )}

          <div className="space-y-3 max-h-[calc(100vh-240px)] overflow-y-auto pr-1">
            <AnimatePresence>
              {matchedNegotiations.map((neg) => (
                <motion.div
                  key={neg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <NegotiationCard negotiation={neg} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}

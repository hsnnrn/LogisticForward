import { useRef, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { StatusBadge } from './StatusBadge'
import type { Negotiation } from '../../types'

interface Props {
  negotiation: Negotiation
  anchorRef: React.RefObject<HTMLElement>
  visible: boolean
}

export function NegotiationPopup({ negotiation, anchorRef, visible }: Props) {
  const [position, setPosition] = useState({ top: 0, left: 0 })
  const popupRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!visible || !anchorRef.current) return
    const rect = anchorRef.current.getBoundingClientRect()
    const popupWidth = 340
    const popupHeight = 320

    let left = rect.right + 12
    let top = rect.top

    if (left + popupWidth > window.innerWidth - 16) {
      left = rect.left - popupWidth - 12
    }
    if (top + popupHeight > window.innerHeight - 16) {
      top = window.innerHeight - popupHeight - 16
    }
    if (top < 16) top = 16

    setPosition({ top, left })
  }, [visible, anchorRef])

  const statusMap: Record<Negotiation['status'], { variant: 'warning' | 'success' | 'danger' | 'info'; label: string }> = {
    ongoing: { variant: 'warning', label: 'Pazarlık Devam Ediyor' },
    accepted: { variant: 'success', label: 'Kabul Etti ✓' },
    rejected: { variant: 'danger', label: 'Reddetti ✗' },
    countered: { variant: 'info', label: 'Karşı Teklif Verdi' },
  }

  const status = statusMap[negotiation.status]

  return createPortal(
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={popupRef}
          initial={{ opacity: 0, scale: 0.92, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.15 }}
          style={{ position: 'fixed', top: position.top, left: position.left, zIndex: 9999 }}
          className="w-[340px] rounded-xl border border-white/12 bg-[#1A1A24] shadow-2xl shadow-black/50"
        >
          <div className="px-4 py-3 border-b border-white/8">
            <h4 className="text-[12px] font-semibold text-[#F1F1F3]">AI Müzakere Diyaloğu</h4>
            <p className="text-[11px] text-[#8B8B9E]">{negotiation.carrierName}</p>
          </div>

          <div className="p-3 space-y-2 max-h-[240px] overflow-y-auto">
            {negotiation.messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.sender === 'AI' ? 'justify-start' : 'justify-end'}`}>
                <div
                  className={`max-w-[85%] rounded-xl px-3 py-2 text-[11px] ${
                    msg.sender === 'AI'
                      ? 'bg-blue-500/15 text-blue-100 rounded-tl-none'
                      : 'bg-[#111118] text-[#F1F1F3] rounded-tr-none border border-white/8'
                  }`}
                >
                  <p className={`text-[9px] mb-1 font-semibold ${msg.sender === 'AI' ? 'text-blue-400' : 'text-[#8B8B9E]'}`}>
                    {msg.sender === 'AI' ? '🤖 ForwardAI' : `📱 ${negotiation.carrierName.split(' ')[0]}`}
                  </p>
                  {msg.text}
                  <p className="text-[9px] mt-1 opacity-60 text-right">{msg.timestamp}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="px-3 py-2.5 border-t border-white/8 flex items-center justify-between">
            <StatusBadge variant={status.variant}>{status.label}</StatusBadge>
            <span className="text-[11px] text-[#8B8B9E]">
              Güncel: <span className="text-[#F1F1F3] font-medium">₺{negotiation.currentOffer.toLocaleString('tr-TR')}</span>
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}

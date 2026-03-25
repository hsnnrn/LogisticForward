import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, Loader, Mail, MessageCircle, Send } from 'lucide-react'

interface Props {
  open: boolean
  onClose: () => void
  carrierCount?: number
}

interface StepStatus {
  done: boolean
  items?: { name: string; email: boolean; whatsapp: boolean; telegram: boolean }[]
}

export function ProgressModal({ open, onClose, carrierCount = 6 }: Props) {
  const [step, setStep] = useState(0)
  const [steps, setSteps] = useState<StepStatus[]>([
    { done: false },
    { done: false },
    { done: false },
    { done: false },
  ])

  const carriers = [
    { name: 'Yılmaz Nakliyat', email: true, whatsapp: true, telegram: true },
    { name: 'Anadolu Lojistik', email: true, whatsapp: true, telegram: false },
    { name: 'Ege Taşımacılık', email: true, whatsapp: true, telegram: true },
    { name: 'Marmara Freight', email: true, whatsapp: true, telegram: true },
    { name: 'YeniYol Nakliyat', email: true, whatsapp: true, telegram: false },
    { name: 'TaşAn Lojistik', email: true, whatsapp: false, telegram: false },
  ].slice(0, carrierCount)

  useEffect(() => {
    if (!open) {
      setStep(0)
      setSteps([{ done: false }, { done: false }, { done: false }, { done: false }])
      return
    }

    const timers: ReturnType<typeof setTimeout>[] = []
    timers.push(
      setTimeout(() => {
        setStep(1)
        setSteps((s) => { const n = [...s]; n[0] = { done: true }; return n })
      }, 1200),
      setTimeout(() => {
        setStep(2)
        setSteps((s) => { const n = [...s]; n[1] = { done: true, items: carriers }; return n })
      }, 2600),
      setTimeout(() => {
        setStep(3)
        setSteps((s) => { const n = [...s]; n[2] = { done: true }; return n })
      }, 4000),
      setTimeout(() => {
        setStep(4)
        setSteps((s) => { const n = [...s]; n[3] = { done: true }; return n })
      }, 5200)
    )
    return () => timers.forEach(clearTimeout)
  }, [open])

  const stepLabels = [
    'Teklifler hazırlanıyor...',
    'Email gönderiliyor...',
    'WhatsApp iletileri gönderiliyor...',
    `Tamamlandı — ${carrierCount}/${carrierCount} firmaya ulaşıldı`,
  ]

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-md rounded-2xl border border-white/10 bg-[#111118] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/8">
              <h2 className="text-[14px] font-semibold text-[#F1F1F3]">Toplu Teklif Gönderimi</h2>
              {step === 4 && (
                <button onClick={onClose} className="p-1 rounded hover:bg-white/5 text-[#8B8B9E]">
                  <X size={16} />
                </button>
              )}
            </div>

            <div className="p-5 space-y-4">
              {stepLabels.map((label, i) => {
                const isDone = steps[i]?.done
                const isActive = step === i && !isDone
                const isPending = step < i

                return (
                  <div key={i}>
                    <div className="flex items-center gap-3">
                      <div className={`h-7 w-7 rounded-full flex items-center justify-center shrink-0 border ${
                        isDone
                          ? 'bg-green-500/20 border-green-500/40 text-green-400'
                          : isActive
                          ? 'bg-blue-500/20 border-blue-500/40 text-blue-400'
                          : 'bg-white/5 border-white/10 text-[#4A4A5E]'
                      }`}>
                        {isDone ? (
                          <Check size={14} />
                        ) : isActive ? (
                          <Loader size={14} className="animate-spin" />
                        ) : (
                          <span className="text-[11px] font-bold">{i + 1}</span>
                        )}
                      </div>
                      <span className={`text-[13px] font-medium ${
                        isDone ? 'text-[#8B8B9E]' : isActive ? 'text-[#F1F1F3]' : 'text-[#4A4A5E]'
                      }`}>
                        {label}
                      </span>
                    </div>

                    {/* Email step details */}
                    {i === 1 && isDone && steps[1].items && (
                      <div className="ml-10 mt-2 space-y-1.5">
                        {steps[1].items.map((c) => (
                          <div key={c.name} className="flex items-center justify-between rounded-lg bg-[#1A1A24] px-3 py-2">
                            <span className="text-[11px] text-[#8B8B9E]">{c.name}</span>
                            <div className="flex items-center gap-2">
                              <span className={`flex items-center gap-1 text-[10px] ${c.email ? 'text-green-400' : 'text-[#4A4A5E]'}`}>
                                <Mail size={10} />
                                {c.email ? '✓' : '✗'}
                              </span>
                              <span className={`flex items-center gap-1 text-[10px] ${c.whatsapp ? 'text-green-400' : 'text-[#4A4A5E]'}`}>
                                <MessageCircle size={10} />
                                {c.whatsapp ? '✓' : '✗'}
                              </span>
                              <span className={`flex items-center gap-1 text-[10px] ${c.telegram ? 'text-sky-400' : 'text-[#4A4A5E]'}`}>
                                <Send size={10} />
                                {c.telegram ? '✓' : '✗'}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {step === 4 && (
              <div className="px-5 pb-5">
                <button
                  onClick={onClose}
                  className="w-full py-2.5 rounded-lg bg-green-600 text-[13px] text-white font-medium hover:bg-green-500 transition-colors"
                >
                  Tamamlandı ✓
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

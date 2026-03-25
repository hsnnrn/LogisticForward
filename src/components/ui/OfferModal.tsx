import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Check, Mail, MessageCircle, Send } from 'lucide-react'
import type { Carrier } from '../../types'
import toast from 'react-hot-toast'

interface Props {
  carrier: Carrier | null
  onClose: () => void
}

export function OfferModal({ carrier, onClose }: Props) {
  const offerPrice = carrier ? Math.round(carrier.avgPrice * 0.92 / 1000) * 1000 : 0
  const [emailText, setEmailText] = useState(
    carrier
      ? `Sayın ${carrier.companyName} Yetkilileri,\n\nUmarız iyisinizdir. ForwardAI olarak sizinle çalışmaktan büyük memnuniyet duyuyoruz.\n\nAşağıdaki yük için nakliye hizmeti talep etmek istiyoruz:\n\n• Güzergah: İstanbul → Ankara\n• Yük Tipi: Komple\n• Ağırlık: 18 ton\n• Yükleme: 24.03.2026 - 08:00\n\nFiyat Teklifimiz: ₺${offerPrice.toLocaleString('tr-TR')}\n\nTeslim tarihi ve araç tipi konusunda esnekliğimiz bulunmaktadır. Olumlu yanıtınızı bekliyoruz.\n\nSaygılarımızla,\nForwardAI Operasyon Ekibi`
      : ''
  )
  const [channels, setChannels] = useState({ email: true, whatsapp: true, telegram: false })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSend = () => {
    setSending(true)
    console.log('[API] Sending offer to', carrier?.companyName, 'via', channels)
    setTimeout(() => {
      setSending(false)
      setSent(true)
      setTimeout(() => {
        toast.success(`Teklif gönderildi: ${carrier?.companyName}`)
        onClose()
        setSent(false)
      }, 800)
    }, 1500)
  }

  if (!carrier) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-3xl rounded-2xl border border-white/10 bg-[#111118] shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/8">
            <div>
              <h2 className="text-[15px] font-semibold text-[#F1F1F3]">Teklif Oluştur</h2>
              <p className="text-[12px] text-[#8B8B9E]">{carrier.companyName}</p>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/5 text-[#8B8B9E] hover:text-[#F1F1F3] transition-colors">
              <X size={18} />
            </button>
          </div>

          <div className="flex gap-0 h-[500px]">
            {/* Left: Email preview */}
            <div className="flex-1 p-5 border-r border-white/8 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[12px] font-medium text-[#8B8B9E]">AI tarafından oluşturulan teklif e-postası</p>
                <span className="text-[13px] font-bold text-green-400">
                  ₺{offerPrice.toLocaleString('tr-TR')}
                </span>
              </div>
              <textarea
                value={emailText}
                onChange={(e) => setEmailText(e.target.value)}
                className="flex-1 resize-none rounded-xl bg-[#1A1A24] border border-white/8 p-3 text-[12px] text-[#F1F1F3] leading-relaxed focus:outline-none focus:border-blue-500/50 transition-colors"
              />
            </div>

            {/* Right: Send channels */}
            <div className="w-[220px] p-5 flex flex-col gap-4">
              <p className="text-[12px] font-medium text-[#8B8B9E]">Gönderim Kanalları</p>

              {/* Email */}
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={channels.email}
                  onChange={(e) => setChannels((c) => ({ ...c, email: e.target.checked }))}
                  className="mt-0.5 accent-blue-500"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <Mail size={13} className="text-blue-400 shrink-0" />
                    <span className="text-[12px] text-[#F1F1F3] font-medium">Email</span>
                  </div>
                  <p className="text-[10px] text-[#8B8B9E] truncate">{carrier.email}</p>
                </div>
              </label>

              {/* WhatsApp */}
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={channels.whatsapp}
                  onChange={(e) => setChannels((c) => ({ ...c, whatsapp: e.target.checked }))}
                  className="mt-0.5 accent-green-500"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <MessageCircle size={13} className="text-green-400 shrink-0" />
                    <span className="text-[12px] text-[#F1F1F3] font-medium">WhatsApp</span>
                  </div>
                  <p className="text-[10px] text-[#8B8B9E]">{carrier.whatsapp || carrier.phone}</p>
                </div>
              </label>

              {/* Telegram */}
              <label className={`flex items-start gap-3 ${!carrier.telegram ? 'opacity-40' : 'cursor-pointer'}`}>
                <input
                  type="checkbox"
                  checked={channels.telegram && !!carrier.telegram}
                  disabled={!carrier.telegram}
                  onChange={(e) => setChannels((c) => ({ ...c, telegram: e.target.checked }))}
                  className="mt-0.5 accent-blue-400"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <Send size={13} className="text-sky-400 shrink-0" />
                    <span className="text-[12px] text-[#F1F1F3] font-medium">Telegram</span>
                  </div>
                  <p className="text-[10px] text-[#8B8B9E]">
                    {carrier.telegram || 'Hesap yok'}
                  </p>
                </div>
              </label>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-white/8">
            <button
              onClick={onClose}
              className="px-4 py-2 text-[13px] text-[#8B8B9E] hover:text-[#F1F1F3] transition-colors"
            >
              İptal
            </button>
            <button
              onClick={handleSend}
              disabled={sending || sent}
              className="flex items-center gap-2 px-5 py-2 rounded-lg bg-blue-600 text-[13px] text-white font-medium hover:bg-blue-500 disabled:opacity-60 transition-colors"
            >
              {sent ? (
                <>
                  <Check size={15} />
                  Gönderildi!
                </>
              ) : sending ? (
                <>
                  <span className="h-3.5 w-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  Gönderiliyor...
                </>
              ) : (
                'Teklifi Gönder'
              )}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

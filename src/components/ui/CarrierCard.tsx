import { MessageCircle, Send, Info, Phone, Mail, AlertTriangle } from 'lucide-react'
import { MatchScoreBadge } from './MatchScoreBadge'
import type { Carrier } from '../../types'
import toast from 'react-hot-toast'

interface Props {
  carrier: Carrier
  onOfferClick: (carrier: Carrier) => void
  isNew?: boolean
  showNewWarning?: boolean
}

export function CarrierCard({ carrier, onOfferClick, isNew, showNewWarning }: Props) {
  const handleWhatsApp = () => {
    console.log('[API] WhatsApp message to', carrier.whatsapp || carrier.phone)
    toast.success(`WhatsApp mesajı gönderildi: ${carrier.companyName}`)
  }

  const handleTelegram = () => {
    if (!carrier.telegram) {
      toast.error('Bu nakliyecinin Telegram hesabı yok')
      return
    }
    console.log('[API] Telegram message to', carrier.telegram)
    toast.success(`Telegram mesajı gönderildi: ${carrier.companyName}`)
  }

  return (
    <div className="rounded-xl border border-white/8 bg-[#111118] p-4 hover:border-white/15 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-[13px] font-semibold text-[#F1F1F3]">{carrier.companyName}</h3>
            {isNew && (
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">
                YENİ
              </span>
            )}
          </div>
          <p className="text-[12px] text-[#8B8B9E]">{carrier.city}</p>
        </div>
        {carrier.matchScore !== undefined && (
          <MatchScoreBadge score={carrier.matchScore} />
        )}
      </div>

      {showNewWarning && (
        <div className="mb-3 flex items-center gap-2 rounded-lg bg-amber-500/10 border border-amber-500/20 px-3 py-2">
          <AlertTriangle size={13} className="text-amber-400 shrink-0" />
          <p className="text-[11px] text-amber-400">Bu firma DB'nizde yok — Önce doğrulayın</p>
        </div>
      )}

      <div className="grid grid-cols-3 gap-2 mb-3 text-[11px]">
        <div className="rounded-lg bg-[#1A1A24] px-2.5 py-2">
          <p className="text-[#4A4A5E] mb-0.5">Kapasite</p>
          <p className="text-[#F1F1F3] font-medium">{carrier.capacity}t</p>
        </div>
        <div className="rounded-lg bg-[#1A1A24] px-2.5 py-2">
          <p className="text-[#4A4A5E] mb-0.5">Araç</p>
          <p className="text-[#F1F1F3] font-medium">{carrier.vehicleTypes[0]}</p>
        </div>
        <div className="rounded-lg bg-[#1A1A24] px-2.5 py-2">
          <p className="text-[#4A4A5E] mb-0.5">Güvenilirlik</p>
          <p className="text-[#F1F1F3] font-medium">
            {carrier.reliability > 0 ? `%${carrier.reliability}` : '—'}
          </p>
        </div>
      </div>

      {carrier.pastRoutes.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-3">
          {carrier.pastRoutes.slice(0, 4).map((route) => (
            <span key={route} className="text-[10px] rounded px-1.5 py-0.5 bg-blue-500/10 text-blue-400 border border-blue-500/20">
              {route}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center gap-1.5 mb-3 text-[11px] text-[#8B8B9E]">
        <Phone size={11} />
        <span>{carrier.phone}</span>
        <span className="mx-1 text-[#4A4A5E]">·</span>
        <Mail size={11} />
        <span className="truncate max-w-[150px]">{carrier.email}</span>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={handleWhatsApp}
          className="flex items-center gap-1.5 rounded-lg bg-green-500/10 border border-green-500/20 px-2.5 py-1.5 text-[11px] text-green-400 hover:bg-green-500/20 transition-colors"
        >
          <MessageCircle size={13} />
          WhatsApp
        </button>
        <button
          onClick={handleTelegram}
          className="flex items-center gap-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 px-2.5 py-1.5 text-[11px] text-blue-400 hover:bg-blue-500/20 transition-colors"
        >
          <Send size={13} />
          Telegram
        </button>
        <div className="flex-1" />
        <button
          onClick={() => toast('Detay görünümü açıldı')}
          className="flex items-center gap-1 rounded-lg border border-white/8 px-2 py-1.5 text-[11px] text-[#8B8B9E] hover:text-[#F1F1F3] hover:border-white/15 transition-colors"
        >
          <Info size={13} />
          Detay
        </button>
        <button
          onClick={() => onOfferClick(carrier)}
          className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-[11px] text-white hover:bg-blue-500 transition-colors font-medium"
        >
          Teklif Gönder
        </button>
      </div>
    </div>
  )
}

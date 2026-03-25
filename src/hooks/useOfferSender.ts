import { useCallback } from 'react'
import type { Carrier } from '../types'
import toast from 'react-hot-toast'

export function useOfferSender() {
  const sendOffer = useCallback(
    (carrier: Carrier, price: number, channels: { email: boolean; whatsapp: boolean; telegram: boolean }) => {
      console.log('[API] POST /api/ai/send-offer', {
        carrierId: carrier.id,
        price,
        channels,
      })

      return new Promise<void>((resolve) => {
        setTimeout(() => {
          if (channels.email) {
            console.log(`[API] Email sent to ${carrier.email}`)
          }
          if (channels.whatsapp && carrier.whatsapp) {
            console.log(`[API] WhatsApp sent to ${carrier.whatsapp}`)
          }
          if (channels.telegram && carrier.telegram) {
            console.log(`[API] Telegram sent to ${carrier.telegram}`)
          }
          toast.success(`Teklif gönderildi: ${carrier.companyName}`)
          resolve()
        }, 1200)
      })
    },
    []
  )

  return { sendOffer }
}

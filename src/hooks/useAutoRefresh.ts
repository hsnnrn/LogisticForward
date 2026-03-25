import { useEffect } from 'react'
import toast from 'react-hot-toast'
import { useAppStore } from '../store/useAppStore'

const notifications = [
  { text: 'Yeni nakliyeci bulundu: Anadolu Lojistik — %94 uyum', type: 'carrier_found' as const, toast: '🚛 Yeni nakliyeci bulundu!' },
  { text: 'Anlaşma kapandı: Yılmaz Nakliyat — ₺14,500 kâr', type: 'deal_closed' as const, toast: '✅ Anlaşma kapandı!' },
  { text: 'Yeni yük tespit edildi: İZM→ESB 12t — Ticaretport', type: 'new_load' as const, toast: '📦 Yeni yük bulundu!' },
  { text: 'WhatsApp yanıtı: Marmara Freight teklifi inceliyor', type: 'whatsapp' as const, toast: '💬 Nakliyeci yanıtladı!' },
]

let notifIndex = 0

export function useAutoNotifications() {
  const addActivity = useAppStore((s) => s.addActivity)

  useEffect(() => {
    const interval = setInterval(() => {
      const notif = notifications[notifIndex % notifications.length]
      notifIndex++

      addActivity({
        id: `auto-${Date.now()}`,
        type: notif.type,
        text: notif.text,
        minutesAgo: 0,
      })

      toast(notif.toast, {
        icon: notif.type === 'deal_closed' ? '✅' : notif.type === 'carrier_found' ? '🚛' : notif.type === 'new_load' ? '📦' : '💬',
        duration: 4000,
      })
    }, 45000)

    return () => clearInterval(interval)
  }, [addActivity])
}

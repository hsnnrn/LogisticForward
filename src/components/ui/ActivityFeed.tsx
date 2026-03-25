import { TrendingUp, Package, Search, MessageCircle, AlertTriangle, Bot, Send } from 'lucide-react'
import type { ActivityEvent, ActivityType } from '../../types'

const iconMap: Record<ActivityType, { icon: React.ReactNode; color: string }> = {
  deal_closed: { icon: <TrendingUp size={13} />, color: 'text-green-400 bg-green-500/10' },
  new_load: { icon: <Package size={13} />, color: 'text-blue-400 bg-blue-500/10' },
  carrier_found: { icon: <Search size={13} />, color: 'text-purple-400 bg-purple-500/10' },
  offer_sent: { icon: <Send size={13} />, color: 'text-sky-400 bg-sky-500/10' },
  emergency: { icon: <AlertTriangle size={13} />, color: 'text-red-400 bg-red-500/10' },
  whatsapp: { icon: <MessageCircle size={13} />, color: 'text-green-400 bg-green-500/10' },
  negotiation: { icon: <Bot size={13} />, color: 'text-amber-400 bg-amber-500/10' },
}

interface Props {
  activities: ActivityEvent[]
}

export function ActivityFeed({ activities }: Props) {
  return (
    <div className="space-y-1">
      {activities.map((event) => {
        const config = iconMap[event.type]
        return (
          <div key={event.id} className="flex items-start gap-3 px-1 py-2 rounded-lg hover:bg-white/3 transition-colors group">
            <div className={`mt-0.5 h-6 w-6 rounded-full flex items-center justify-center shrink-0 ${config.color}`}>
              {config.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[12px] text-[#F1F1F3] leading-snug">{event.text}</p>
              <p className="text-[10px] text-[#4A4A5E] mt-0.5">{event.minutesAgo}dk önce</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

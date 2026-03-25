import { Bell, Search, Sparkles } from 'lucide-react'
import { useAppStore } from '../../store/useAppStore'
import { mockAIAlerts } from '../../mock/aiAlerts'

interface Props {
  title: string
  subtitle?: string
}

export function TopBar({ title, subtitle }: Props) {
  const { notificationCount, clearNotifications } = useAppStore()
  const urgentAlerts = mockAIAlerts.filter((a) => a.status === 'pending' && a.priority === 'high').length

  return (
    <header className="h-14 flex items-center justify-between px-6 border-b border-white/[0.06] bg-[#080810]/80 backdrop-blur-md sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <div>
          <h1 className="text-[15px] font-semibold text-[#F1F1F3] leading-none">{title}</h1>
          {subtitle && <p className="text-[11px] text-[#4A4A5E] mt-0.5">{subtitle}</p>}
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* AI status pill */}
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111118] border border-white/[0.06] text-[11px]">
          <Sparkles size={11} className="text-violet-400" />
          <span className="text-[#8B8B9E]">AI</span>
          <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
        </div>

        {/* Search */}
        <div className="relative">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4A4A5E]" />
          <input
            type="text"
            placeholder="Ara..."
            className="h-8 w-40 rounded-xl bg-[#111118] border border-white/[0.06] pl-8 pr-3 text-[12px] text-[#F1F1F3] placeholder-[#4A4A5E] focus:outline-none focus:border-blue-500/40 focus:bg-[#1A1A24] transition-all"
          />
        </div>

        {/* Notifications */}
        <button
          onClick={clearNotifications}
          className="relative p-2 rounded-xl hover:bg-white/[0.04] text-[#8B8B9E] hover:text-[#F1F1F3] transition-colors"
        >
          <Bell size={16} />
          {urgentAlerts > 0 && (
            <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-red-500 text-[9px] text-white flex items-center justify-center font-bold animate-pulse">
              {urgentAlerts}
            </span>
          )}
          {urgentAlerts === 0 && notificationCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-blue-600 text-[9px] text-white flex items-center justify-center font-bold">
              {notificationCount}
            </span>
          )}
        </button>

        {/* Avatar */}
        <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-blue-500 via-violet-500 to-purple-600 flex items-center justify-center text-[11px] font-bold text-white shadow-md shadow-blue-500/20">
          HN
        </div>
      </div>
    </header>
  )
}

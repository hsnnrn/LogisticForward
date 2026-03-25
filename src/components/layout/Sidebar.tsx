import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Zap, Bot, Users, Truck, Settings, Diamond, ListChecks } from 'lucide-react'
import { useAppStore } from '../../store/useAppStore'
import { mockAIAlerts } from '../../mock/aiAlerts'
import clsx from 'clsx'

const navItems = [
  { to: '/',          icon: LayoutDashboard, label: 'Genel Bakış',   badge: null },
  { to: '/semi-auto', icon: Zap,             label: 'Yarı Otomatik', badge: null },
  { to: '/auto',      icon: Bot,             label: 'Otomatik',      badge: '●' },
  { to: '/tasks',     icon: ListChecks,      label: 'Görev Merkezi', badge: null },
  { to: '/customers', icon: Users,           label: 'Müşteriler',    badge: null },
  { to: '/carriers',  icon: Truck,           label: 'Nakliyeciler',  badge: null },
  { to: '/settings',  icon: Settings,        label: 'Ayarlar',       badge: null },
]

export function Sidebar() {
  const notificationCount = useAppStore((s) => s.notificationCount)
  const alertCount = mockAIAlerts.filter((a) => a.status === 'pending' && a.priority === 'high').length

  return (
    <aside className="fixed left-0 top-0 h-full w-[220px] bg-[#080810] border-r border-white/[0.06] flex flex-col z-30">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-white/[0.06]">
        <div className="relative h-9 w-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
          <Diamond size={16} className="text-white" />
        </div>
        <div>
          <span className="text-[15px] font-bold text-[#F1F1F3] tracking-tight">ForwardAI</span>
          <p className="text-[10px] text-[#4A4A5E] -mt-0.5">Lojistik Operasyon</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map(({ to, icon: Icon, label, badge }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              clsx(
                'group flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all relative',
                isActive
                  ? 'bg-blue-500/12 text-blue-400 before:absolute before:left-0 before:top-2 before:bottom-2 before:w-0.5 before:rounded-r before:bg-blue-500'
                  : 'text-[#8B8B9E] hover:text-[#F1F1F3] hover:bg-white/[0.04]'
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={16} className={isActive ? 'text-blue-400' : 'text-[#4A4A5E] group-hover:text-[#8B8B9E]'} />
                <span className="flex-1">{label}</span>
                {/* Live dot for Auto */}
                {badge && (
                  <span className="text-[8px] text-green-400 animate-pulse">●</span>
                )}
                {/* Task count badge on Görev Merkezi */}
                {to === '/tasks' && alertCount > 0 && (
                  <span className="h-4 w-4 rounded-full bg-red-500 text-[9px] text-white flex items-center justify-center font-bold animate-pulse">
                    {alertCount}
                  </span>
                )}
                {/* Notification count for overview */}
                {to === '/' && notificationCount > 0 && (
                  <span className="h-4 min-w-4 px-1 rounded-full bg-blue-600/80 text-[9px] text-white flex items-center justify-center font-bold">
                    {notificationCount}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* AI Status */}
      <div className="px-3 py-4 border-t border-white/[0.06]">
        <div className="rounded-xl bg-[#111118] border border-white/[0.06] px-3.5 py-3">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-50" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
              </span>
              <span className="text-[11px] text-green-400 font-semibold">AI Aktif</span>
            </div>
            <span className="text-[10px] text-[#4A4A5E]">v2.0</span>
          </div>
          <p className="text-[10px] text-[#4A4A5E]">Son tarama: 2dk önce</p>
          <div className="mt-2 h-1 rounded-full bg-white/5 overflow-hidden">
            <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 opacity-70" />
          </div>
        </div>
      </div>
    </aside>
  )
}

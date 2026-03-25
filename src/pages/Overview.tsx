import { useNavigate } from 'react-router-dom'
import {
  TrendingUp, DollarSign, BarChart2, Activity, Clock,
  Truck, Users, Package, AlertTriangle, ArrowRight,
  CheckCircle2, Zap
} from 'lucide-react'
import { PageWrapper } from '../components/layout/PageWrapper'
import { KPICard } from '../components/ui/KPICard'
import { StatusBadge } from '../components/ui/StatusBadge'
import { ActivityFeed } from '../components/ui/ActivityFeed'
import { RevenueChart } from '../components/charts/RevenueChart'
import { DealsBarChart } from '../components/charts/DealsBarChart'
import { CarrierHBarChart } from '../components/charts/CarrierHBarChart'
import { DealDonutChart } from '../components/charts/DealDonutChart'
import { mockDeals, monthlyChartData, weeklyDealsData, carrierVolumeData, dealTypeData } from '../mock/deals'
import { mockAIAlerts } from '../mock/aiAlerts'
import { useAppStore } from '../store/useAppStore'

const dealStatusConfig = {
  closed:      { variant: 'success' as const, label: 'Kapandı' },
  negotiating: { variant: 'warning' as const, label: 'Pazarlık' },
  sent:        { variant: 'info' as const,    label: 'Gönderildi' },
  failed:      { variant: 'danger' as const,  label: 'Başarısız' },
}

export function Overview() {
  const { activities } = useAppStore()
  const navigate = useNavigate()

  const pendingAlerts = mockAIAlerts.filter((a) => a.status === 'pending')
  const highAlerts    = pendingAlerts.filter((a) => a.priority === 'high')
  const medAlerts     = pendingAlerts.filter((a) => a.priority === 'medium')

  return (
    <PageWrapper title="Genel Bakış" subtitle="AI operasyon özeti ve canlı metrikler">

      {/* ── AI Task Banner ────────────────────────────────────────────────── */}
      {pendingAlerts.length > 0 && (
        <button
          onClick={() => navigate('/tasks')}
          className="w-full flex items-center gap-4 mb-5 px-5 py-3.5 rounded-2xl border transition-all group
            bg-gradient-to-r from-amber-500/[0.07] to-transparent
            border-amber-500/20 hover:border-amber-500/40 hover:from-amber-500/10"
        >
          <div className="h-9 w-9 rounded-xl bg-amber-500/15 border border-amber-500/25 flex items-center justify-center shrink-0">
            <AlertTriangle size={16} className="text-amber-400" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-[13px] font-semibold text-[#F1F1F3]">
              {pendingAlerts.length} görev insan onayı bekliyor
            </p>
            <p className="text-[11px] text-[#8B8B9E] mt-0.5">
              {highAlerts.length > 0 && (
                <span className="text-red-400 font-medium">{highAlerts.length} yüksek öncelikli · </span>
              )}
              {medAlerts.length > 0 && (
                <span className="text-amber-400">{medAlerts.length} orta öncelikli · </span>
              )}
              Belge onayı, AI öğretimi, müşteri aramaları
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-[12px] text-amber-400 font-medium group-hover:gap-2.5 transition-all">
            Görev Merkezine Git
            <ArrowRight size={14} />
          </div>
        </button>
      )}

      {pendingAlerts.length === 0 && (
        <div className="w-full flex items-center gap-3 mb-5 px-5 py-3 rounded-2xl border border-green-500/15 bg-green-500/[0.05]">
          <CheckCircle2 size={16} className="text-green-400 shrink-0" />
          <p className="text-[12px] text-green-400 font-medium">Tüm görevler tamamlandı — AI tüm süreçleri yönetiyor</p>
        </div>
      )}

      {/* ── KPI Row ────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 mb-6">
        <KPICard
          title="Toplam Anlaşma"
          countTo={48}
          change="+12% bu ay"
          changePositive
          accent="blue"
          icon={<TrendingUp size={16} />}
          subtitle="Bu ay: 14"
        />
        <KPICard
          title="Toplam Ciro"
          countTo={2840000}
          prefix="₺"
          change="+18% bu ay"
          changePositive
          accent="green"
          icon={<DollarSign size={16} />}
          subtitle="Hedef: ₺3.2M"
          progress={89}
        />
        <KPICard
          title="Kâr Marjı"
          countTo={23}
          suffix="%"
          change="+2.1pp"
          changePositive
          accent="purple"
          icon={<BarChart2 size={16} />}
          subtitle="Hedef: %25"
          progress={93}
        />
        <KPICard
          title="Aktif Müzakere"
          countTo={7}
          live
          accent="amber"
          icon={<Activity size={16} />}
          subtitle="3 yüksek öncelikli"
        />
        <KPICard
          title="Nakliyeciler"
          countTo={20}
          change="+3 bu hafta"
          changePositive
          accent="cyan"
          icon={<Truck size={16} />}
          subtitle="4 tercihli"
        />
        <KPICard
          title="Ort. Kapanış"
          countTo={3}
          suffix=" saat"
          accent="rose"
          icon={<Clock size={16} />}
          change="-0.4s iyileşme"
          changePositive
        />
      </div>

      {/* ── AI System Status Bar ──────────────────────────────────────────── */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          {
            icon: <Zap size={14} className="text-blue-400" />,
            label: 'Yarı Otomatik',
            stat: '3 yük işleniyor',
            dot: 'bg-blue-400',
            color: 'text-blue-400',
            bg: 'bg-blue-500/8',
            border: 'border-blue-500/15',
          },
          {
            icon: <Activity size={14} className="text-green-400" />,
            label: 'Tam Otomatik',
            stat: '6 yük taranıyor · 2 müzakere aktif',
            dot: 'bg-green-400',
            color: 'text-green-400',
            bg: 'bg-green-500/8',
            border: 'border-green-500/15',
          },
          {
            icon: <Package size={14} className="text-purple-400" />,
            label: 'Vektörel DB',
            stat: '20 nakliyeci · 10 müşteri kayıtlı',
            dot: 'bg-purple-400',
            color: 'text-purple-400',
            bg: 'bg-purple-500/8',
            border: 'border-purple-500/15',
          },
        ].map((s) => (
          <div key={s.label} className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${s.bg} ${s.border}`}>
            <div className={`h-8 w-8 rounded-lg bg-white/[0.05] flex items-center justify-center shrink-0`}>
              {s.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className={`h-1.5 w-1.5 rounded-full animate-pulse ${s.dot}`} />
                <p className={`text-[11px] font-semibold ${s.color}`}>{s.label}</p>
              </div>
              <p className="text-[11px] text-[#8B8B9E] truncate">{s.stat}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Main content: Charts + Activity ──────────────────────────────── */}
      <div className="flex gap-5">

        {/* Charts + Table */}
        <div className="flex-1 min-w-0 space-y-5">

          {/* Chart row 1 */}
          <div className="grid grid-cols-2 gap-5">
            <div className="rounded-2xl border border-white/8 bg-[#111118] p-5 hover:border-white/12 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-[13px] font-semibold text-[#F1F1F3]">Aylık Ciro & Kâr</h3>
                  <p className="text-[11px] text-[#4A4A5E] mt-0.5">Son 6 ay</p>
                </div>
                <span className="flex items-center gap-1.5 text-[10px] font-medium px-2 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  <span className="h-1 w-1 rounded-full bg-blue-400 animate-pulse" />
                  Canlı
                </span>
              </div>
              <div className="h-[175px]">
                <RevenueChart data={monthlyChartData} />
              </div>
            </div>

            <div className="rounded-2xl border border-white/8 bg-[#111118] p-5 hover:border-white/12 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-[13px] font-semibold text-[#F1F1F3]">Haftalık Anlaşmalar</h3>
                  <p className="text-[11px] text-[#4A4A5E] mt-0.5">Son 6 hafta</p>
                </div>
                <span className="text-[11px] font-semibold text-[#F1F1F3]">48 <span className="text-[#4A4A5E] font-normal">toplam</span></span>
              </div>
              <div className="h-[175px]">
                <DealsBarChart data={weeklyDealsData} />
              </div>
            </div>
          </div>

          {/* Chart row 2 */}
          <div className="grid grid-cols-2 gap-5">
            <div className="rounded-2xl border border-white/8 bg-[#111118] p-5 hover:border-white/12 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-[13px] font-semibold text-[#F1F1F3]">En Aktif Nakliyeciler</h3>
                  <p className="text-[11px] text-[#4A4A5E] mt-0.5">İş hacmine göre top 5</p>
                </div>
              </div>
              <div className="h-[175px]">
                <CarrierHBarChart data={carrierVolumeData} />
              </div>
            </div>

            <div className="rounded-2xl border border-white/8 bg-[#111118] p-5 hover:border-white/12 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-[13px] font-semibold text-[#F1F1F3]">Yük Tipi Dağılımı</h3>
                  <p className="text-[11px] text-[#4A4A5E] mt-0.5">Anlaşma bazında</p>
                </div>
              </div>
              <div className="h-[175px]">
                <DealDonutChart data={dealTypeData} />
              </div>
            </div>
          </div>

          {/* Deals table */}
          <div className="rounded-2xl border border-white/8 bg-[#111118] overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/8">
              <div>
                <h3 className="text-[13px] font-semibold text-[#F1F1F3]">Son Anlaşmalar</h3>
                <p className="text-[11px] text-[#4A4A5E] mt-0.5">{mockDeals.length} kayıt</p>
              </div>
              <button className="text-[11px] text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1">
                Tümünü gör <ArrowRight size={11} />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/[0.04]">
                    {['ID', 'Güzergah', 'Nakliyeci', 'Müşteri', 'Fiyat', 'Kâr', 'Marj', 'Durum'].map((col) => (
                      <th key={col} className="text-left px-4 py-3 text-[10px] font-semibold text-[#4A4A5E] uppercase tracking-wider whitespace-nowrap">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {mockDeals.map((deal) => {
                    const status = dealStatusConfig[deal.status]
                    return (
                      <tr
                        key={deal.id}
                        className="border-b border-white/[0.04] hover:bg-white/[0.02] group transition-colors cursor-pointer"
                      >
                        <td className="px-4 py-3 text-[11px] font-mono font-bold text-blue-400">{deal.id}</td>
                        <td className="px-4 py-3 text-[12px] text-[#F1F1F3] font-medium whitespace-nowrap">{deal.route}</td>
                        <td className="px-4 py-3 text-[11px] text-[#8B8B9E] whitespace-nowrap max-w-[110px] truncate">{deal.carrierName}</td>
                        <td className="px-4 py-3 text-[11px] text-[#8B8B9E] whitespace-nowrap max-w-[110px] truncate">{deal.customerName}</td>
                        <td className="px-4 py-3 text-[12px] text-[#F1F1F3] font-medium whitespace-nowrap">
                          ₺{deal.ourPrice.toLocaleString('tr-TR')}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className="text-[12px] text-green-400 font-semibold group-hover:text-green-300 transition-colors">
                            +₺{deal.profit.toLocaleString('tr-TR')}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-green-400">
                            <span className="h-1.5 w-1.5 rounded-full bg-green-500 opacity-60" />
                            %{deal.marginPercent.toFixed(1)}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge variant={status.variant}>{status.label}</StatusBadge>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="w-[268px] shrink-0 space-y-4">

          {/* Quick stats */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Aktif Yük', value: '10', icon: <Package size={13} />, bg: 'bg-blue-500/10', color: 'text-blue-400' },
              { label: 'Müşteri', value: '10', icon: <Users size={13} />, bg: 'bg-purple-500/10', color: 'text-purple-400' },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border border-white/8 bg-[#111118] p-3.5">
                <div className={`h-7 w-7 rounded-lg ${s.bg} flex items-center justify-center mb-2.5`}>
                  <span className={s.color}>{s.icon}</span>
                </div>
                <p className="text-[20px] font-bold text-[#F1F1F3] leading-none">{s.value}</p>
                <p className="text-[10px] text-[#8B8B9E] mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Pending tasks mini-list */}
          {pendingAlerts.length > 0 && (
            <div className="rounded-2xl border border-white/8 bg-[#111118]">
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/8">
                <div className="flex items-center gap-2">
                  <AlertTriangle size={13} className="text-amber-400" />
                  <span className="text-[12px] font-semibold text-[#F1F1F3]">Bekleyen Görevler</span>
                </div>
                <button onClick={() => navigate('/tasks')} className="text-[10px] text-blue-400 hover:text-blue-300 flex items-center gap-0.5">
                  Tümü <ArrowRight size={10} />
                </button>
              </div>
              <div className="p-2 space-y-1">
                {pendingAlerts.slice(0, 4).map((alert) => (
                  <button
                    key={alert.id}
                    onClick={() => navigate('/tasks')}
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl hover:bg-white/[0.04] transition-colors text-left"
                  >
                    <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                      alert.priority === 'high' ? 'bg-red-500' : alert.priority === 'medium' ? 'bg-amber-500' : 'bg-blue-500'
                    }`} />
                    <p className="text-[11px] text-[#C8C8D4] truncate flex-1">{alert.title}</p>
                    <span className="text-[9px] text-[#4A4A5E] shrink-0">{alert.minutesAgo}dk</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Activity Feed */}
          <div className="rounded-2xl border border-white/8 bg-[#111118]">
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/8">
              <h3 className="text-[13px] font-semibold text-[#F1F1F3]">Canlı Aktivite</h3>
              <span className="flex items-center gap-1.5 text-[10px] text-green-400 font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
                </span>
                Canlı
              </span>
            </div>
            <div className="p-3 max-h-[400px] overflow-y-auto">
              <ActivityFeed activities={activities.slice(0, 12)} />
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}

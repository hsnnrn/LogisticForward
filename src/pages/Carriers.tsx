import { useState, useMemo } from 'react'
import { Search, Plus, MessageCircle, Send, Mail, ChevronDown, Shield, Star, ShieldOff } from 'lucide-react'
import { PageWrapper } from '../components/layout/PageWrapper'
import { StatusBadge } from '../components/ui/StatusBadge'
import { RightDrawer } from '../components/ui/RightDrawer'
import { OfferModal } from '../components/ui/OfferModal'
import { SparklineChart } from '../components/charts/SparklineChart'
import { mockCarriers } from '../mock/carriers'
import type { Carrier, CarrierStatus } from '../types'
import toast from 'react-hot-toast'

const statusConfig: Record<CarrierStatus, { variant: 'success' | 'info' | 'purple' | 'danger' | 'neutral'; label: string }> = {
  active: { variant: 'success', label: 'Aktif' },
  inactive: { variant: 'neutral', label: 'Pasif' },
  preferred: { variant: 'purple', label: 'Tercihli' },
  blacklisted: { variant: 'danger', label: 'Kara Liste' },
}

export function Carriers() {
  const [search, setSearch] = useState('')
  const [filterCity, setFilterCity] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [selectedCarrier, setSelectedCarrier] = useState<Carrier | null>(null)
  const [offerCarrier, setOfferCarrier] = useState<Carrier | null>(null)

  const cities = useMemo(() => [...new Set(mockCarriers.map((c) => c.city))].sort(), [])

  const filtered = useMemo(
    () =>
      mockCarriers.filter((c) => {
        const matchSearch = c.companyName.toLowerCase().includes(search.toLowerCase()) || c.city.toLowerCase().includes(search.toLowerCase())
        const matchCity = !filterCity || c.city === filterCity
        const matchStatus = !filterStatus || c.status === filterStatus
        return matchSearch && matchCity && matchStatus
      }),
    [search, filterCity, filterStatus]
  )

  return (
    <PageWrapper title="Nakliyeciler" subtitle={`${mockCarriers.length} kayıtlı nakliyeci`}>
      {/* Controls */}
      <div className="flex items-center gap-3 mb-5">
        <div className="relative flex-1 max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4A4A5E]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Firma adı veya şehir..."
            className="w-full h-9 rounded-lg bg-[#111118] border border-white/8 pl-9 pr-3 text-[13px] text-[#F1F1F3] placeholder-[#4A4A5E] focus:outline-none focus:border-blue-500/50 transition-colors"
          />
        </div>

        <div className="relative">
          <select
            value={filterCity}
            onChange={(e) => setFilterCity(e.target.value)}
            className="h-9 rounded-lg bg-[#111118] border border-white/8 pl-3 pr-8 text-[12px] text-[#8B8B9E] focus:outline-none appearance-none cursor-pointer"
          >
            <option value="">Tüm Şehirler</option>
            {cities.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#4A4A5E] pointer-events-none" />
        </div>

        <div className="relative">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="h-9 rounded-lg bg-[#111118] border border-white/8 pl-3 pr-8 text-[12px] text-[#8B8B9E] focus:outline-none appearance-none cursor-pointer"
          >
            <option value="">Tüm Durumlar</option>
            <option value="active">Aktif</option>
            <option value="preferred">Tercihli</option>
            <option value="inactive">Pasif</option>
            <option value="blacklisted">Kara Liste</option>
          </select>
          <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#4A4A5E] pointer-events-none" />
        </div>

        <div className="ml-auto">
          <button
            onClick={() => toast('Yeni nakliyeci formu açıldı')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-[13px] text-white font-medium hover:bg-blue-500 transition-colors"
          >
            <Plus size={15} />
            Yeni Nakliyeci
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-white/8 bg-[#111118] overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/5">
              {['Firma Adı', 'Araç Tipi', 'Kapasite', 'Şehir', 'Tamamlanan İş', 'Güvenilirlik%', 'Ort. Fiyat', 'Kanallar', 'Durum'].map(
                (col) => (
                  <th key={col} className="text-left px-4 py-3 text-[11px] font-medium text-[#4A4A5E] whitespace-nowrap">
                    {col}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {filtered.map((carrier) => {
              const status = statusConfig[carrier.status]
              return (
                <tr
                  key={carrier.id}
                  onClick={() => setSelectedCarrier(carrier)}
                  className="border-b border-white/5 hover:bg-white/2 cursor-pointer transition-colors group"
                >
                  <td className="px-4 py-3">
                    <p className="text-[13px] font-medium text-[#F1F1F3]">{carrier.companyName}</p>
                    <p className="text-[11px] text-[#8B8B9E]">{carrier.email}</p>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {carrier.vehicleTypes.slice(0, 2).map((v) => (
                        <span key={v} className="text-[10px] rounded px-1.5 py-0.5 bg-blue-500/10 text-blue-400 border border-blue-500/15">
                          {v}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[12px] text-[#F1F1F3]">{carrier.capacity}t</td>
                  <td className="px-4 py-3 text-[12px] text-[#8B8B9E]">{carrier.city}</td>
                  <td className="px-4 py-3 text-[12px] text-[#F1F1F3] font-medium">{carrier.completedJobs}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <div className="flex-1 max-w-[60px] h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-green-500"
                          style={{ width: `${carrier.reliability}%` }}
                        />
                      </div>
                      <span className="text-[12px] text-green-400 font-medium">{carrier.reliability > 0 ? `%${carrier.reliability}` : '—'}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[12px] text-[#F1F1F3]">
                    ₺{carrier.avgPrice.toLocaleString('tr-TR')}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => toast.success(`WhatsApp: ${carrier.companyName}`)}
                        className="p-1.5 rounded hover:bg-green-500/10 text-[#8B8B9E] hover:text-green-400 transition-colors"
                      >
                        <MessageCircle size={13} />
                      </button>
                      <button
                        onClick={() => carrier.telegram ? toast.success(`Telegram: ${carrier.companyName}`) : toast.error('Telegram yok')}
                        className={`p-1.5 rounded hover:bg-sky-500/10 transition-colors ${carrier.telegram ? 'text-[#8B8B9E] hover:text-sky-400' : 'text-[#4A4A5E]'}`}
                      >
                        <Send size={13} />
                      </button>
                      <button
                        onClick={() => toast.success(`Email: ${carrier.email}`)}
                        className="p-1.5 rounded hover:bg-blue-500/10 text-[#8B8B9E] hover:text-blue-400 transition-colors"
                      >
                        <Mail size={13} />
                      </button>
                      <button
                        onClick={() => setOfferCarrier(carrier)}
                        className="px-2 py-1 rounded bg-blue-600/15 text-[10px] text-blue-400 border border-blue-600/25 hover:bg-blue-600/25 transition-colors"
                      >
                        Teklif
                      </button>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge variant={status.variant}>{status.label}</StatusBadge>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-12 text-center text-[13px] text-[#8B8B9E]">Sonuç bulunamadı</div>
        )}
      </div>

      {/* Carrier Detail Drawer */}
      <RightDrawer
        open={!!selectedCarrier}
        onClose={() => setSelectedCarrier(null)}
        title={selectedCarrier?.companyName ?? ''}
        subtitle={`${selectedCarrier?.city} · ${selectedCarrier?.vehicleTypes.join(', ')}`}
      >
        {selectedCarrier && (
          <div className="p-5 space-y-5">
            {/* Status */}
            <div className="flex items-center justify-between">
              <StatusBadge variant={statusConfig[selectedCarrier.status].variant}>
                {statusConfig[selectedCarrier.status].label}
              </StatusBadge>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={12} className={i < 4 ? 'text-amber-400 fill-amber-400' : 'text-[#4A4A5E]'} />
                ))}
              </div>
            </div>

            {/* Contact */}
            <div className="rounded-xl bg-[#1A1A24] p-4 space-y-2.5">
              <p className="text-[11px] font-semibold text-[#8B8B9E] uppercase tracking-wider">İletişim</p>
              <div className="flex items-center gap-2 text-[12px] text-[#F1F1F3]">
                <span className="text-[#4A4A5E] w-20">Telefon</span>
                <span>{selectedCarrier.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-[12px] text-[#F1F1F3]">
                <span className="text-[#4A4A5E] w-20">Email</span>
                <span className="text-blue-400 truncate">{selectedCarrier.email}</span>
              </div>
              {selectedCarrier.whatsapp && (
                <div className="flex items-center gap-2 text-[12px] text-[#F1F1F3]">
                  <span className="text-[#4A4A5E] w-20">WhatsApp</span>
                  <span className="text-green-400">{selectedCarrier.whatsapp}</span>
                </div>
              )}
              {selectedCarrier.telegram && (
                <div className="flex items-center gap-2 text-[12px] text-[#F1F1F3]">
                  <span className="text-[#4A4A5E] w-20">Telegram</span>
                  <span className="text-sky-400">{selectedCarrier.telegram}</span>
                </div>
              )}
            </div>

            {/* Performance stats */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Araç Sayısı', value: selectedCarrier.fleetCount },
                { label: 'Zamanında %', value: `%${selectedCarrier.onTimeRate}` },
                { label: 'Yanıt Süresi', value: `${selectedCarrier.avgResponseTime}dk` },
              ].map((k) => (
                <div key={k.label} className="rounded-xl bg-[#1A1A24] p-3 text-center">
                  <p className="text-[10px] text-[#4A4A5E] mb-1">{k.label}</p>
                  <p className="text-[13px] font-bold text-[#F1F1F3]">{k.value}</p>
                </div>
              ))}
            </div>

            {/* Price history sparkline */}
            {selectedCarrier.priceHistory.length > 0 && (
              <div className="rounded-xl bg-[#1A1A24] p-4">
                <p className="text-[11px] font-semibold text-[#8B8B9E] uppercase tracking-wider mb-3">Fiyat Geçmişi</p>
                <div className="h-[60px]">
                  <SparklineChart data={selectedCarrier.priceHistory.map((p) => ({ month: p.month, revenue: p.price }))} color="#F59E0B" />
                </div>
              </div>
            )}

            {/* Past routes */}
            <div>
              <p className="text-[11px] font-semibold text-[#8B8B9E] uppercase tracking-wider mb-2">Geçmiş Güzergahlar</p>
              <div className="flex flex-wrap gap-1.5">
                {selectedCarrier.pastRoutes.map((r) => (
                  <span key={r} className="text-[11px] rounded-lg px-2 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/15">
                    {r}
                  </span>
                ))}
              </div>
            </div>

            {/* Last negotiations */}
            {selectedCarrier.lastNegotiations.length > 0 && (
              <div>
                <p className="text-[11px] font-semibold text-[#8B8B9E] uppercase tracking-wider mb-3">Son Müzakereler</p>
                <div className="space-y-2">
                  {selectedCarrier.lastNegotiations.map((n, i) => (
                    <div key={i} className="flex items-center justify-between rounded-lg bg-[#1A1A24] px-3 py-2.5">
                      <div>
                        <p className="text-[12px] font-medium text-[#F1F1F3]">{n.route}</p>
                        <p className="text-[10px] text-[#4A4A5E]">{n.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[12px] font-semibold text-[#F1F1F3]">₺{n.ourOffer.toLocaleString('tr-TR')}</p>
                        <p className={`text-[10px] font-medium ${
                          n.outcome === 'accepted' ? 'text-green-400' : n.outcome === 'rejected' ? 'text-red-400' : 'text-amber-400'
                        }`}>
                          {n.outcome === 'accepted' ? 'Kabul ✓' : n.outcome === 'rejected' ? 'Reddetti ✗' : 'Karşı Teklif'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="space-y-2">
              <button
                onClick={() => {
                  setSelectedCarrier(null)
                  setOfferCarrier(selectedCarrier)
                }}
                className="w-full py-2.5 rounded-xl bg-blue-600 text-[13px] text-white font-medium hover:bg-blue-500 transition-colors"
              >
                Teklif Gönder
              </button>
              <button
                onClick={() => toast.success(`${selectedCarrier.companyName} tercihli nakliyeci yapıldı`)}
                className="w-full py-2.5 rounded-xl bg-green-600/15 border border-green-600/30 text-[13px] text-green-400 font-medium hover:bg-green-600/25 transition-colors flex items-center justify-center gap-2"
              >
                <Shield size={14} />
                Tercihli Nakliyeci Yap
              </button>
              <button
                onClick={() => toast.error(`${selectedCarrier.companyName} kara listeye alındı`)}
                className="w-full py-2.5 rounded-xl bg-red-600/10 border border-red-600/20 text-[13px] text-red-400 font-medium hover:bg-red-600/20 transition-colors flex items-center justify-center gap-2"
              >
                <ShieldOff size={14} />
                Kara Listeye Al
              </button>
            </div>
          </div>
        )}
      </RightDrawer>

      {/* Offer Modal */}
      <OfferModal
        carrier={offerCarrier}
        onClose={() => setOfferCarrier(null)}
      />
    </PageWrapper>
  )
}

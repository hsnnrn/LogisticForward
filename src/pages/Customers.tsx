import { useState, useMemo } from 'react'
import { Search, Plus, Phone, Mail, ChevronDown, TrendingUp } from 'lucide-react'
import { PageWrapper } from '../components/layout/PageWrapper'
import { StatusBadge } from '../components/ui/StatusBadge'
import { RightDrawer } from '../components/ui/RightDrawer'
import { SparklineChart } from '../components/charts/SparklineChart'
import { mockCustomers } from '../mock/customers'
import type { Customer, CustomerStatus } from '../types'
import toast from 'react-hot-toast'

const statusConfig: Record<CustomerStatus, { variant: 'success' | 'info' | 'purple' | 'neutral'; label: string }> = {
  active: { variant: 'success', label: 'Aktif' },
  passive: { variant: 'neutral', label: 'Pasif' },
  vip: { variant: 'purple', label: 'VIP' },
}

const dealStatusColors = {
  closed: 'text-green-400',
  negotiating: 'text-amber-400',
  sent: 'text-blue-400',
  failed: 'text-red-400',
}

export function Customers() {
  const [search, setSearch] = useState('')
  const [filterCity, setFilterCity] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)

  const cities = useMemo(() => [...new Set(mockCustomers.map((c) => c.city))].sort(), [])

  const filtered = useMemo(
    () =>
      mockCustomers.filter((c) => {
        const matchSearch =
          c.companyName.toLowerCase().includes(search.toLowerCase()) ||
          c.taxNumber.includes(search)
        const matchCity = !filterCity || c.city === filterCity
        const matchStatus = !filterStatus || c.status === filterStatus
        return matchSearch && matchCity && matchStatus
      }),
    [search, filterCity, filterStatus]
  )

  return (
    <PageWrapper title="Müşteriler" subtitle={`${mockCustomers.length} kayıtlı müşteri`}>
      {/* Controls */}
      <div className="flex items-center gap-3 mb-5">
        <div className="relative flex-1 max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4A4A5E]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Firma adı veya vergi numarası..."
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
            <option value="passive">Pasif</option>
            <option value="vip">VIP</option>
          </select>
          <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#4A4A5E] pointer-events-none" />
        </div>

        <div className="ml-auto">
          <button
            onClick={() => toast('Yeni müşteri formu açıldı')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-[13px] text-white font-medium hover:bg-blue-500 transition-colors"
          >
            <Plus size={15} />
            Yeni Müşteri
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-white/8 bg-[#111118] overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/5">
              {['Firma Adı', 'Vergi No', 'Şehir', 'Toplam İş', 'Toplam Ciro', 'Ort. Marj', 'Son İş', 'Durum', 'İşlemler'].map(
                (col) => (
                  <th key={col} className="text-left px-4 py-3 text-[11px] font-medium text-[#4A4A5E] whitespace-nowrap">
                    {col}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {filtered.map((customer) => {
              const status = statusConfig[customer.status]
              return (
                <tr
                  key={customer.id}
                  onClick={() => setSelectedCustomer(customer)}
                  className="border-b border-white/5 hover:bg-white/2 cursor-pointer transition-colors group"
                >
                  <td className="px-4 py-3">
                    <p className="text-[13px] font-medium text-[#F1F1F3]">{customer.companyName}</p>
                    <p className="text-[11px] text-[#8B8B9E]">{customer.contactName}</p>
                  </td>
                  <td className="px-4 py-3 text-[12px] font-mono text-[#8B8B9E]">{customer.taxNumber}</td>
                  <td className="px-4 py-3 text-[12px] text-[#8B8B9E]">{customer.city}</td>
                  <td className="px-4 py-3 text-[12px] text-[#F1F1F3] font-medium">{customer.totalJobs}</td>
                  <td className="px-4 py-3 text-[12px] text-[#F1F1F3] font-medium">
                    ₺{customer.totalRevenue.toLocaleString('tr-TR')}
                  </td>
                  <td className="px-4 py-3 text-[12px] text-green-400 font-medium">
                    %{customer.avgMargin.toFixed(1)}
                  </td>
                  <td className="px-4 py-3 text-[12px] text-[#8B8B9E]">{customer.lastJobDate}</td>
                  <td className="px-4 py-3">
                    <StatusBadge variant={status.variant}>{status.label}</StatusBadge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={(e) => { e.stopPropagation(); toast(`Aranıyor: ${customer.contactPhone}`) }}
                        className="p-1.5 rounded hover:bg-white/5 text-[#8B8B9E] hover:text-[#F1F1F3] transition-colors">
                        <Phone size={13} />
                      </button>
                      <button onClick={(e) => { e.stopPropagation(); toast(`Email: ${customer.contactEmail}`) }}
                        className="p-1.5 rounded hover:bg-white/5 text-[#8B8B9E] hover:text-[#F1F1F3] transition-colors">
                        <Mail size={13} />
                      </button>
                    </div>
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

      {/* Customer Detail Drawer */}
      <RightDrawer
        open={!!selectedCustomer}
        onClose={() => setSelectedCustomer(null)}
        title={selectedCustomer?.companyName ?? ''}
        subtitle={selectedCustomer?.city}
      >
        {selectedCustomer && (
          <div className="p-5 space-y-5">
            {/* Status + info */}
            <div className="flex items-center justify-between">
              <StatusBadge variant={statusConfig[selectedCustomer.status].variant}>
                {statusConfig[selectedCustomer.status].label}
              </StatusBadge>
              <span className="text-[11px] text-[#8B8B9E]">Son iş: {selectedCustomer.lastJobDate}</span>
            </div>

            {/* Contact */}
            <div className="rounded-xl bg-[#1A1A24] p-4 space-y-2.5">
              <p className="text-[11px] font-semibold text-[#8B8B9E] uppercase tracking-wider">İletişim</p>
              <div className="flex items-center gap-2 text-[12px] text-[#F1F1F3]">
                <span className="text-[#4A4A5E] w-16">Yetkili</span>
                <span>{selectedCustomer.contactName}</span>
              </div>
              <div className="flex items-center gap-2 text-[12px] text-[#F1F1F3]">
                <span className="text-[#4A4A5E] w-16">Telefon</span>
                <span>{selectedCustomer.contactPhone}</span>
              </div>
              <div className="flex items-center gap-2 text-[12px] text-[#F1F1F3]">
                <span className="text-[#4A4A5E] w-16">Email</span>
                <span className="text-blue-400">{selectedCustomer.contactEmail}</span>
              </div>
              <div className="flex items-center gap-2 text-[12px] text-[#F1F1F3]">
                <span className="text-[#4A4A5E] w-16">Vergi No</span>
                <span className="font-mono">{selectedCustomer.taxNumber}</span>
              </div>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Toplam İş', value: selectedCustomer.totalJobs },
                { label: 'Ort. Marj', value: `%${selectedCustomer.avgMargin.toFixed(1)}` },
                { label: 'Toplam Ciro', value: `₺${(selectedCustomer.totalRevenue / 1000).toFixed(0)}k` },
              ].map((k) => (
                <div key={k.label} className="rounded-xl bg-[#1A1A24] p-3 text-center">
                  <p className="text-[11px] text-[#4A4A5E] mb-1">{k.label}</p>
                  <p className="text-[14px] font-bold text-[#F1F1F3]">{k.value}</p>
                </div>
              ))}
            </div>

            {/* Revenue sparkline */}
            <div className="rounded-xl bg-[#1A1A24] p-4">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp size={13} className="text-blue-400" />
                <p className="text-[11px] font-semibold text-[#8B8B9E]">Aylık Ciro (Son 6 ay)</p>
              </div>
              <div className="h-[60px]">
                <SparklineChart data={selectedCustomer.revenueChart} />
              </div>
            </div>

            {/* Deal history */}
            <div>
              <p className="text-[11px] font-semibold text-[#8B8B9E] uppercase tracking-wider mb-3">Son 5 Anlaşma</p>
              <div className="space-y-2">
                {selectedCustomer.dealHistory.map((d) => (
                  <div key={d.id} className="flex items-center justify-between rounded-lg bg-[#1A1A24] px-3 py-2.5">
                    <div>
                      <p className="text-[12px] font-medium text-[#F1F1F3]">{d.route}</p>
                      <p className="text-[10px] text-[#4A4A5E]">{d.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[12px] font-semibold text-[#F1F1F3]">₺{d.amount.toLocaleString('tr-TR')}</p>
                      <p className={`text-[10px] font-medium ${dealStatusColors[d.status]}`}>
                        %{d.margin} marj
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Notes */}
            {selectedCustomer.notes && (
              <div className="rounded-xl bg-[#1A1A24] p-4">
                <p className="text-[11px] font-semibold text-[#8B8B9E] uppercase tracking-wider mb-2">Notlar</p>
                <p className="text-[12px] text-[#F1F1F3] leading-relaxed">{selectedCustomer.notes}</p>
              </div>
            )}

            {/* Action */}
            <button
              onClick={() => toast.success(`${selectedCustomer.companyName} için teklif oluşturuldu`)}
              className="w-full py-2.5 rounded-xl bg-blue-600 text-[13px] text-white font-medium hover:bg-blue-500 transition-colors"
            >
              Yeni Teklif Oluştur
            </button>
          </div>
        )}
      </RightDrawer>
    </PageWrapper>
  )
}

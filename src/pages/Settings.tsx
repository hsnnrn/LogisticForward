import { PageWrapper } from '../components/layout/PageWrapper'
import { Settings as SettingsIcon, Bot, Bell, Database, Key, Globe, Moon } from 'lucide-react'

export function Settings() {
  return (
    <PageWrapper title="Ayarlar" subtitle="Uygulama konfigürasyonu">
      <div className="max-w-2xl space-y-5">
        {/* AI Settings */}
        <div className="rounded-xl border border-white/8 bg-[#111118] p-5">
          <div className="flex items-center gap-2 mb-4">
            <Bot size={16} className="text-blue-400" />
            <h3 className="text-[14px] font-semibold text-[#F1F1F3]">AI Ayarları</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-[13px] text-[#F1F1F3]">Otomatik Pazarlık</p>
                <p className="text-[11px] text-[#8B8B9E]">AI nakliyecilerle otomatik fiyat müzakeresi yapsın</p>
              </div>
              <div className="h-6 w-10 rounded-full bg-blue-600 flex items-center justify-end px-1 cursor-pointer">
                <div className="h-4 w-4 rounded-full bg-white" />
              </div>
            </div>
            <div className="flex items-center justify-between py-2 border-t border-white/5">
              <div>
                <p className="text-[13px] text-[#F1F1F3]">Acil Mod İnternet Tarama</p>
                <p className="text-[11px] text-[#8B8B9E]">Perplexity API ile dış kaynak tarama</p>
              </div>
              <div className="h-6 w-10 rounded-full bg-blue-600 flex items-center justify-end px-1 cursor-pointer">
                <div className="h-4 w-4 rounded-full bg-white" />
              </div>
            </div>
            <div className="flex items-center justify-between py-2 border-t border-white/5">
              <div>
                <p className="text-[13px] text-[#F1F1F3]">Otomatik Yük Tarama Sıklığı</p>
                <p className="text-[11px] text-[#8B8B9E]">Yeni yük arama aralığı</p>
              </div>
              <select className="h-8 rounded-lg bg-[#1A1A24] border border-white/8 px-3 text-[12px] text-[#F1F1F3] focus:outline-none">
                <option>30 saniye</option>
                <option>1 dakika</option>
                <option>5 dakika</option>
              </select>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="rounded-xl border border-white/8 bg-[#111118] p-5">
          <div className="flex items-center gap-2 mb-4">
            <Bell size={16} className="text-amber-400" />
            <h3 className="text-[14px] font-semibold text-[#F1F1F3]">Bildirimler</h3>
          </div>
          <div className="space-y-3">
            {[
              { label: 'Yeni nakliyeci bulundu', desc: '"New carrier found" uyarısı' },
              { label: 'Anlaşma kapandı', desc: '"Deal closed" uyarısı' },
              { label: 'Teklif reddedildi', desc: 'Nakliyeci reddettiğinde uyar' },
              { label: 'Acil yük tespit edildi', desc: 'Yüksek değerli yükler için uyar' },
            ].map((item, i) => (
              <div key={i} className={`flex items-center justify-between py-2 ${i > 0 ? 'border-t border-white/5' : ''}`}>
                <div>
                  <p className="text-[13px] text-[#F1F1F3]">{item.label}</p>
                  <p className="text-[11px] text-[#8B8B9E]">{item.desc}</p>
                </div>
                <div className="h-6 w-10 rounded-full bg-blue-600 flex items-center justify-end px-1 cursor-pointer">
                  <div className="h-4 w-4 rounded-full bg-white" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* API Keys (stub) */}
        <div className="rounded-xl border border-white/8 bg-[#111118] p-5">
          <div className="flex items-center gap-2 mb-4">
            <Key size={16} className="text-purple-400" />
            <h3 className="text-[14px] font-semibold text-[#F1F1F3]">API Anahtarları</h3>
          </div>
          <div className="space-y-3">
            {['OpenAI API Key', 'Perplexity API Key', 'WhatsApp Business API'].map((k) => (
              <div key={k}>
                <label className="block text-[11px] text-[#8B8B9E] mb-1">{k}</label>
                <input
                  type="password"
                  placeholder="••••••••••••••••••••••••"
                  className="w-full h-9 rounded-lg bg-[#1A1A24] border border-white/8 px-3 text-[12px] text-[#8B8B9E] placeholder-[#4A4A5E] focus:outline-none focus:border-blue-500/50 transition-colors"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Info cards */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Database, label: 'Vektörel DB', value: '20 nakliyeci', color: 'text-blue-400' },
            { icon: Globe, label: 'API Endpoint', value: '/api/ai', color: 'text-green-400' },
            { icon: Moon, label: 'Tema', value: 'Koyu Mod', color: 'text-purple-400' },
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="rounded-xl bg-[#1A1A24] border border-white/8 p-4 text-center">
              <Icon size={18} className={`mx-auto mb-2 ${color}`} />
              <p className="text-[11px] text-[#4A4A5E]">{label}</p>
              <p className="text-[12px] font-medium text-[#F1F1F3] mt-0.5">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </PageWrapper>
  )
}

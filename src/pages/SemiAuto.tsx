import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Send, Bot, User, AlertTriangle, Sparkles,
  MapPin, Package, Weight, Calendar, CheckCircle2,
  RotateCcw, ChevronRight, Zap
} from 'lucide-react'
import { PageWrapper } from '../components/layout/PageWrapper'
import { CarrierCard } from '../components/ui/CarrierCard'
import { OfferModal } from '../components/ui/OfferModal'
import { ProgressModal } from '../components/ui/ProgressModal'
import { useForwardingStore } from '../store/useForwardingStore'
import { mockCarriers, internetCarriers } from '../mock/carriers'
import type { Carrier } from '../types'
import toast from 'react-hot-toast'
import clsx from 'clsx'

// ─── Types ────────────────────────────────────────────────────────────────────
type MsgRole = 'user' | 'ai'
type ChatStep = 'idle' | 'parsing' | 'confirming' | 'searching' | 'results'

interface ParsedLoad {
  from?: string
  to?: string
  cargoType?: string
  weight?: string
  volume?: string
  loadDate?: string
  notes?: string
  urgent?: boolean
}

interface ChatMessage {
  id: string
  role: MsgRole
  text: string
  parsedLoad?: ParsedLoad
  isTyping?: boolean
  timestamp: string
}

// ─── AI Parser (mock NLU) ────────────────────────────────────────────────────
const CITIES = [
  'İstanbul', 'Istanbul', 'Ankara', 'İzmir', 'Izmir', 'Bursa', 'Antalya',
  'Konya', 'Trabzon', 'Gaziantep', 'Mersin', 'Kayseri', 'Adana', 'Eskişehir',
  'Samsun', 'Erzurum', 'Denizli', 'Edirne', 'Gebze', 'Avcılar', 'Ostim',
]

function parseCities(text: string): { from?: string; to?: string } {
  const lower = text.toLowerCase()
  const arrowMatch = text.match(/([A-ZİÇŞĞÜÖa-zçşğüöı\s,]+?)\s*(?:→|->|'?dan|'?den|'?ndan|'?nden)\s*([A-ZİÇŞĞÜÖa-zçşğüöı\s,]+?)(?:\s|$|için|'a|'e|ye|ya)/i)
  
  let from: string | undefined
  let to: string | undefined

  if (arrowMatch) {
    from = arrowMatch[1].trim()
    to = arrowMatch[2].trim()
  } else {
    const foundCities = CITIES.filter((c) => lower.includes(c.toLowerCase()))
    if (foundCities.length >= 2) {
      from = foundCities[0]
      to = foundCities[1]
    } else if (foundCities.length === 1) {
      from = foundCities[0]
    }
  }
  return { from, to }
}

function parseWeight(text: string): string | undefined {
  const m = text.match(/(\d+(?:[.,]\d+)?)\s*(?:ton|t\b)/i)
  return m ? m[1] : undefined
}

function parseVolume(text: string): string | undefined {
  const m = text.match(/(\d+(?:[.,]\d+)?)\s*(?:m[³3]|metreküp|desi)/i)
  return m ? m[1] : undefined
}

function parseCargoType(text: string): string {
  const lower = text.toLowerCase()
  if (lower.includes('frigorifik') || lower.includes('soğuk') || lower.includes('dondurulmuş') || lower.includes('gıda')) return 'Frigorifik'
  if (lower.includes('konteyner') || lower.includes('container')) return 'Konteyner'
  if (lower.includes('parsiyel') || lower.includes('parça') || lower.includes('kısmi')) return 'Parsiyel'
  return 'Komple'
}

function parseDate(text: string): string | undefined {
  const lower = text.toLowerCase()
  const today = new Date()
  if (lower.includes('bugün') || lower.includes('bu gün')) {
    return today.toLocaleDateString('tr-TR')
  }
  if (lower.includes('yarın') || lower.includes('yarin')) {
    const tomorrow = new Date(today); tomorrow.setDate(today.getDate() + 1)
    return tomorrow.toLocaleDateString('tr-TR')
  }
  if (lower.includes('öbür') || lower.includes('obur')) {
    const d = new Date(today); d.setDate(today.getDate() + 2)
    return d.toLocaleDateString('tr-TR')
  }
  const dateMatch = text.match(/(\d{1,2})[.\/](\d{1,2})(?:[.\/](\d{2,4}))?/)
  if (dateMatch) return `${dateMatch[1]}.${dateMatch[2]}.${dateMatch[3] ?? '2026'}`
  return undefined
}

function isUrgent(text: string): boolean {
  const lower = text.toLowerCase()
  return lower.includes('acil') || lower.includes('hemen') || lower.includes('bugün') || lower.includes('urgent')
}

function parseLoad(text: string): ParsedLoad {
  const { from, to } = parseCities(text)
  return {
    from,
    to,
    weight: parseWeight(text),
    volume: parseVolume(text),
    cargoType: parseCargoType(text),
    loadDate: parseDate(text),
    urgent: isUrgent(text),
  }
}

// ─── AI Response Generator ───────────────────────────────────────────────────
function generateAIResponse(userText: string, parsed: ParsedLoad, step: ChatStep): string {
  const hasRoute = parsed.from && parsed.to
  const hasWeight = !!parsed.weight
  const missingFields: string[] = []

  if (!parsed.from) missingFields.push('yükleme noktası')
  if (!parsed.to) missingFields.push('teslimat noktası')
  if (!parsed.weight) missingFields.push('ağırlık (ton)')

  if (!hasRoute && !hasWeight) {
    return 'Merhaba! Yük bilgilerini anlayabilmem için nereden nereye, kaç ton taşımak istediğini belirtir misin? Örneğin: "İstanbul\'dan Ankara\'ya 18 ton elektronik eşya yarın yükleme"'
  }

  if (missingFields.length > 0) {
    return `Kısmen anladım. ${hasRoute ? `**${parsed.from} → ${parsed.to}** güzergahını gördüm.` : ''} ${hasWeight ? `**${parsed.weight} ton** yük.` : ''}\n\nBir de şunları ekler misin: **${missingFields.join(', ')}**`
  }

  const urgentNote = parsed.urgent ? '\n\n⚡ **Acil mod** aktif edildi — internetten de nakliyeci aranacak.' : ''

  return `Harika, her şeyi anladım!\n\nYük detaylarını aşağıda özetledim. Doğru mu?${urgentNote}`
}

// ─── Quick Suggestion Chips ──────────────────────────────────────────────────
const SUGGESTIONS = [
  'İstanbul\'dan Ankara\'ya 18 ton komple yük yarın',
  'İzmir Bornova\'dan Bursa\'ya 8 ton parsiyel bugün acil',
  'Ankara Ostim\'den Mersin\'e 24 ton konteyner',
  'Trabzon\'dan İstanbul\'a 12 ton frigorifik gıda',
]

// ─── Parsed Load Card ────────────────────────────────────────────────────────
function ParsedLoadCard({ load, onConfirm, onEdit }: { load: ParsedLoad; onConfirm: () => void; onEdit: () => void }) {
  const fields = [
    { icon: <MapPin size={12} />, label: 'Yükleme', value: load.from, color: 'text-blue-400' },
    { icon: <MapPin size={12} />, label: 'Teslimat', value: load.to, color: 'text-green-400' },
    { icon: <Package size={12} />, label: 'Yük Tipi', value: load.cargoType, color: 'text-purple-400' },
    { icon: <Weight size={12} />, label: 'Ağırlık', value: load.weight ? `${load.weight} ton` : undefined, color: 'text-amber-400' },
    { icon: <Package size={12} />, label: 'Hacim', value: load.volume ? `${load.volume} m³` : undefined, color: 'text-cyan-400' },
    { icon: <Calendar size={12} />, label: 'Tarih', value: load.loadDate, color: 'text-rose-400' },
  ].filter((f) => f.value)

  return (
    <div className="rounded-xl border border-blue-500/25 bg-blue-500/5 p-3.5 mt-2">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles size={13} className="text-blue-400" />
        <span className="text-[11px] font-semibold text-blue-400">AI Anladı — Yük Özeti</span>
        {load.urgent && (
          <span className="ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-red-500/20 text-red-400 border border-red-500/30">
            ⚡ ACİL
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2 mb-3">
        {fields.map((f) => (
          <div key={f.label} className="flex items-center gap-2 rounded-lg bg-white/[0.04] px-2.5 py-2">
            <span className={f.color}>{f.icon}</span>
            <div className="min-w-0">
              <p className="text-[9px] text-[#4A4A5E] leading-none">{f.label}</p>
              <p className="text-[11px] font-semibold text-[#F1F1F3] truncate mt-0.5">{f.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onConfirm}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-blue-600 text-[12px] font-semibold text-white hover:bg-blue-500 transition-colors"
        >
          <CheckCircle2 size={13} />
          Evet, Doğru — Nakliyeci Ara
        </button>
        <button
          onClick={onEdit}
          className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-white/10 text-[11px] text-[#8B8B9E] hover:text-[#F1F1F3] hover:border-white/20 transition-colors"
        >
          <RotateCcw size={11} />
          Düzelt
        </button>
      </div>
    </div>
  )
}

// ─── Typing Indicator ─────────────────────────────────────────────────────────
function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-3 py-2.5">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-[#8B8B9E]"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
          transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export function SemiAuto() {
  const {
    mode, setMode,
    isSearching, setIsSearching,
    hasSearched, setHasSearched,
    searchResults, setSearchResults,
    selectedCarrierForOffer, setSelectedCarrierForOffer,
    showProgressModal, setShowProgressModal,
  } = useForwardingStore()

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'ai',
      text: 'Merhaba! Ben ForwardAI\'ın yük asistanıyım. Yük bilgilerini bana serbest metin olarak yaz, otomatik olarak anlıyorum.\n\nÖrnek: *"İstanbul Avcılar\'dan Ankara Ostim\'e 18 ton elektronik yük, yarın sabah yükleme"*',
      timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
    }
  ])
  const [input, setInput] = useState('')
  const [step, setStep] = useState<ChatStep>('idle')
  const [pendingLoad, setPendingLoad] = useState<ParsedLoad | null>(null)
  const [aiTyping, setAiTyping] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, aiTyping])

  const addMessage = (msg: Omit<ChatMessage, 'id' | 'timestamp'>) => {
    setMessages((prev) => [
      ...prev,
      {
        ...msg,
        id: Date.now().toString(),
        timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
      },
    ])
  }

  const handleSend = (text?: string) => {
    const userText = (text ?? input).trim()
    if (!userText) return
    setInput('')

    addMessage({ role: 'user', text: userText })
    setAiTyping(true)
    setStep('parsing')

    const parsed = parseLoad(userText)
    console.log('[API] POST /api/ai/parse-load', { text: userText, parsed })

    const delay = 900 + Math.random() * 600

    setTimeout(() => {
      const hasAll = parsed.from && parsed.to && parsed.weight
      const aiText = generateAIResponse(userText, parsed, 'parsing')

      addMessage({
        role: 'ai',
        text: aiText,
        parsedLoad: hasAll ? parsed : undefined,
      })
      setAiTyping(false)

      if (hasAll) {
        setPendingLoad(parsed)
        setStep('confirming')
      } else {
        setStep('idle')
      }
    }, delay)
  }

  const handleConfirm = () => {
    if (!pendingLoad) return
    setStep('searching')
    setIsSearching(true)
    setHasSearched(false)

    const modeText = mode === 'emergency'
      ? 'Acil mod aktif — Vektörel DB + İnternet (Perplexity) taranıyor...'
      : 'Vektörel DB\'de en uygun nakliyeciler aranıyor...'

    addMessage({ role: 'ai', text: `✅ Onaylandı! ${modeText}` })
    setAiTyping(true)

    console.log('[API] POST /api/ai/search', { load: pendingLoad, mode })

    setTimeout(() => {
      const results = mockCarriers.slice(0, 5).map((c, i) => ({
        ...c,
        matchScore: [94, 87, 82, 79, 76][i] ?? 70,
      }))
      setSearchResults(results)
      setIsSearching(false)
      setHasSearched(true)
      setStep('results')
      setAiTyping(false)

      addMessage({
        role: 'ai',
        text: `🚛 **${results.length} nakliyeci bulundu!** ${mode === 'emergency' ? 'DB\'den 3 + internetten 3 firma listelendi.' : 'Eşleşme skoruna göre sıralandı.'} Sağ panelden teklifini gönderebilirsin.`,
      })

      toast.success(`${results.length} nakliyeci eşleşti!`)
    }, 2000)
  }

  const handleReset = () => {
    setMessages([{
      id: 'welcome-reset',
      role: 'ai',
      text: 'Tamam, yeniden başlayalım. Yük bilgilerini yaz:',
      timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
    }])
    setPendingLoad(null)
    setStep('idle')
    setHasSearched(false)
    setSearchResults([])
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const renderMessageText = (text: string) => {
    return text.split('\n').map((line, i) => {
      const parts = line.split(/\*\*(.*?)\*\*/g)
      return (
        <p key={i} className={i > 0 ? 'mt-1' : ''}>
          {parts.map((part, j) =>
            j % 2 === 1 ? <strong key={j} className="font-semibold text-[#F1F1F3]">{part}</strong> : part
          )}
        </p>
      )
    })
  }

  return (
    <PageWrapper title="Yarı Otomatik Yük Eşleştirme" subtitle="AI ile konuşarak yükünü tanımla">

      {/* Mode Selector */}
      <div className="flex items-center gap-3 mb-5">
        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#111118] border border-white/8">
          <button
            onClick={() => setMode('significant')}
            className={clsx(
              'flex items-center gap-2 px-4 py-2 rounded-lg text-[13px] font-medium transition-all',
              mode === 'significant'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                : 'text-[#8B8B9E] hover:text-[#F1F1F3]'
            )}
          >
            <Zap size={14} />
            Significant
          </button>
          <button
            onClick={() => setMode('emergency')}
            className={clsx(
              'flex items-center gap-2 px-4 py-2 rounded-lg text-[13px] font-medium transition-all',
              mode === 'emergency'
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/25'
                : 'text-[#8B8B9E] hover:text-[#F1F1F3]'
            )}
          >
            <AlertTriangle size={14} />
            Emergency
          </button>
        </div>
        <p className={clsx('text-[12px]', mode === 'emergency' ? 'text-red-400' : 'text-[#8B8B9E]')}>
          {mode === 'significant'
            ? 'Yalnızca dahili vektörel DB taranır'
            : 'DB + İnternet (Perplexity) + Otomatik toplu teklif gönderimi'}
        </p>

        {step !== 'idle' && (
          <button
            onClick={handleReset}
            className="ml-auto flex items-center gap-1.5 text-[12px] text-[#8B8B9E] hover:text-[#F1F1F3] transition-colors"
          >
            <RotateCcw size={13} />
            Sıfırla
          </button>
        )}
      </div>

      {/* Main layout */}
      <div className="flex gap-5 h-[calc(100vh-200px)]">

        {/* ── Left: Chat Panel ── */}
        <div className="w-[420px] shrink-0 flex flex-col rounded-2xl border border-white/8 bg-[#0D0D15] overflow-hidden">

          {/* Chat header */}
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/8 bg-[#111118] shrink-0">
            <div className="relative h-8 w-8 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
              <Bot size={15} className="text-white" />
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-green-400 border-2 border-[#111118]" />
            </div>
            <div>
              <p className="text-[13px] font-semibold text-[#F1F1F3]">ForwardAI Asistan</p>
              <p className="text-[10px] text-green-400">Çevrimiçi · NLP aktif</p>
            </div>
            <div className="ml-auto flex items-center gap-1.5">
              {step === 'searching' && (
                <span className="text-[11px] text-amber-400 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                  Aranıyor...
                </span>
              )}
              {step === 'results' && (
                <span className="text-[11px] text-green-400 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                  Tamamlandı
                </span>
              )}
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={clsx('flex gap-2.5', msg.role === 'user' ? 'justify-end' : 'justify-start')}
                >
                  {msg.role === 'ai' && (
                    <div className="h-7 w-7 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shrink-0 mt-0.5">
                      <Bot size={13} className="text-white" />
                    </div>
                  )}

                  <div className={clsx('max-w-[88%]', msg.role === 'user' ? 'items-end' : 'items-start', 'flex flex-col gap-1.5')}>
                    <div className={clsx(
                      'rounded-2xl px-3.5 py-2.5 text-[12px] leading-relaxed',
                      msg.role === 'user'
                        ? 'bg-blue-600 text-white rounded-tr-sm'
                        : 'bg-[#1A1A26] border border-white/[0.06] text-[#C8C8D4] rounded-tl-sm'
                    )}>
                      {renderMessageText(msg.text)}
                    </div>

                    {/* Parsed load card (inside AI message) */}
                    {msg.role === 'ai' && msg.parsedLoad && step === 'confirming' && (
                      <div className="w-full">
                        <ParsedLoadCard
                          load={msg.parsedLoad}
                          onConfirm={handleConfirm}
                          onEdit={() => {
                            addMessage({ role: 'ai', text: 'Hangi bilgiyi düzeltmek istiyorsun? Yeniden yazabilirsin.' })
                            setStep('idle')
                          }}
                        />
                      </div>
                    )}

                    <span className="text-[9px] text-[#4A4A5E] px-1">{msg.timestamp}</span>
                  </div>

                  {msg.role === 'user' && (
                    <div className="h-7 w-7 rounded-xl bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                      <User size={13} className="text-white" />
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* AI typing indicator */}
            <AnimatePresence>
              {aiTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex gap-2.5 justify-start"
                >
                  <div className="h-7 w-7 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shrink-0">
                    <Bot size={13} className="text-white" />
                  </div>
                  <div className="bg-[#1A1A26] border border-white/[0.06] rounded-2xl rounded-tl-sm">
                    <TypingIndicator />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div ref={bottomRef} />
          </div>

          {/* Quick suggestions */}
          {(step === 'idle' || messages.length <= 1) && !aiTyping && (
            <div className="px-4 py-3 border-t border-white/[0.06] shrink-0">
              <p className="text-[10px] text-[#4A4A5E] mb-2">Hızlı örnekler:</p>
              <div className="flex flex-col gap-1.5">
                {SUGGESTIONS.slice(0, 3).map((s) => (
                  <button
                    key={s}
                    onClick={() => handleSend(s)}
                    className="flex items-center gap-2 text-left px-3 py-2 rounded-xl bg-[#1A1A26] border border-white/[0.06] hover:border-blue-500/30 hover:bg-blue-500/5 text-[11px] text-[#8B8B9E] hover:text-[#F1F1F3] transition-all group"
                  >
                    <ChevronRight size={11} className="text-[#4A4A5E] group-hover:text-blue-400 shrink-0" />
                    <span className="truncate">{s}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input area */}
          <div className="px-4 py-3.5 border-t border-white/8 bg-[#111118] shrink-0">
            <div className="flex items-end gap-2">
              <div className="flex-1 relative">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Yükünü yaz... (İstanbul'dan Ankara'ya 18 ton...)"
                  rows={2}
                  disabled={aiTyping || step === 'searching'}
                  className="w-full rounded-xl bg-[#1A1A26] border border-white/8 px-3.5 py-2.5 text-[13px] text-[#F1F1F3] placeholder-[#4A4A5E] focus:outline-none focus:border-blue-500/40 resize-none disabled:opacity-50 transition-all leading-relaxed"
                />
                <span className="absolute right-2.5 bottom-2 text-[9px] text-[#4A4A5E]">↵ gönder</span>
              </div>
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || aiTyping || step === 'searching'}
                className="h-[64px] w-10 rounded-xl bg-blue-600 flex items-center justify-center text-white hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95 shrink-0"
              >
                <Send size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* ── Right: Results Panel ── */}
        <div className="flex-1 min-w-0 overflow-y-auto">
          {!hasSearched && !isSearching && (
            <div className="flex flex-col items-center justify-center h-full rounded-2xl border border-dashed border-white/8">
              <div className="h-14 w-14 rounded-2xl bg-[#111118] border border-white/8 flex items-center justify-center mb-4">
                <Bot size={24} className="text-[#4A4A5E]" />
              </div>
              <p className="text-[14px] font-semibold text-[#8B8B9E]">Sonuçlar burada görünecek</p>
              <p className="text-[12px] text-[#4A4A5E] mt-1">Sol panelde yük bilgilerini AI'ya ilet</p>
            </div>
          )}

          {isSearching && (
            <div className="rounded-2xl border border-white/8 bg-[#111118] p-6 space-y-3">
              <div className="flex items-center gap-3 mb-2">
                <span className="h-4 w-4 rounded-full border-2 border-blue-400/30 border-t-blue-400 animate-spin" />
                <p className="text-[13px] text-[#8B8B9E]">
                  {mode === 'emergency' ? 'Vektörel DB + İnternet taranıyor...' : 'Vektörel DB\'de en uygun nakliyeciler aranıyor...'}
                </p>
              </div>
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="rounded-xl bg-[#1A1A24] h-28 animate-pulse" style={{ opacity: 1 - i * 0.15 }} />
              ))}
            </div>
          )}

          <AnimatePresence>
            {hasSearched && !isSearching && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {mode === 'significant' ? (
                  <>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-[14px] font-semibold text-[#F1F1F3]">Vektörel DB Sonuçları</h3>
                        <p className="text-[11px] text-[#8B8B9E] mt-0.5">{searchResults.length} nakliyeci · Eşleşme skoruna göre sıralı</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      {searchResults.map((carrier, i) => (
                        <motion.div
                          key={carrier.id}
                          initial={{ opacity: 0, x: 12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.06 }}
                        >
                          <CarrierCard carrier={carrier} onOfferClick={setSelectedCarrierForOffer} />
                        </motion.div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="h-2 w-2 rounded-full bg-blue-400" />
                        <span className="text-[13px] font-semibold text-[#F1F1F3]">A — Vektörel DB</span>
                        <span className="text-[11px] text-[#8B8B9E]">3 eşleşme</span>
                      </div>
                      <div className="space-y-3">
                        {mockCarriers.slice(0, 3).map((c, i) => (
                          <CarrierCard
                            key={c.id}
                            carrier={{ ...c, matchScore: [94, 87, 82][i] }}
                            onOfferClick={setSelectedCarrierForOffer}
                          />
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="h-2 w-2 rounded-full bg-amber-400" />
                        <span className="text-[13px] font-semibold text-amber-400">B — İnternetten Bulunanlar (Perplexity)</span>
                        <span className="text-[11px] text-[#8B8B9E]">3 yeni</span>
                      </div>
                      <div className="space-y-3">
                        {internetCarriers.map((c) => (
                          <CarrierCard key={c.id} carrier={c} onOfferClick={setSelectedCarrierForOffer} isNew showNewWarning />
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => setShowProgressModal(true)}
                      className="w-full py-3 rounded-xl bg-red-600/15 border border-red-600/30 text-[13px] font-semibold text-red-400 hover:bg-red-600/25 transition-colors flex items-center justify-center gap-2"
                    >
                      <Send size={15} />
                      Tümüne Toplu Teklif Gönder (6 firma)
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <OfferModal carrier={selectedCarrierForOffer} onClose={() => setSelectedCarrierForOffer(null)} />
      <ProgressModal open={showProgressModal} onClose={() => setShowProgressModal(false)} carrierCount={6} />
    </PageWrapper>
  )
}

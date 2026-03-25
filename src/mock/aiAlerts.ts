export type AIAlertType =
  | 'document_approval'
  | 'teach_ai'
  | 'customer_call'
  | 'ai_briefing'
  | 'price_anomaly'
  | 'new_carrier_verify'

export type AIAlertPriority = 'high' | 'medium' | 'low'
export type AIAlertStatus = 'pending' | 'resolved' | 'dismissed'

export interface AIAlert {
  id: string
  type: AIAlertType
  priority: AIAlertPriority
  status: AIAlertStatus
  title: string
  description: string
  detail?: string
  relatedId?: string
  relatedName?: string
  relatedType?: 'carrier' | 'customer' | 'load' | 'deal'
  createdAt: string
  minutesAgo: number
  resolvedAt?: string
  actionLabel?: string
  actionLabel2?: string
  metadata?: Record<string, string>
}

export const mockAIAlerts: AIAlert[] = [
  // ── PENDING — HIGH ─────────────────────────────────────────────────────
  {
    id: 'alert-001',
    type: 'document_approval',
    priority: 'high',
    status: 'pending',
    title: 'Araç Ruhsatı Okunamadı',
    description: 'Yılmaz Nakliyat\'ın gönderdiği araç ruhsat belgesi düşük çözünürlüklü. AI plakalı bilgiyi okuyamadı, manuel onay gerekiyor.',
    detail: 'Belge: ruhsat_34ABC123.pdf\nSorun: Görüntü kalitesi yetersiz, plaka ve ruhsat tarihi okunamıyor.\nİlgili yük: LF-2241 (İST→ANK 18t)',
    relatedId: 'c-001',
    relatedName: 'Yılmaz Nakliyat A.Ş.',
    relatedType: 'carrier',
    createdAt: '14:38',
    minutesAgo: 12,
    actionLabel: 'Belgeyi Onayla',
    actionLabel2: 'Yeniden İste',
    metadata: { 'Araç Plakası': '34 ABC 123', 'Belge Türü': 'Araç Ruhsatı', 'İlgili Yük': 'LF-2241' },
  },
  {
    id: 'alert-003',
    type: 'customer_call',
    priority: 'high',
    status: 'pending',
    title: 'Müşteri Telefon Görüşmesi İstiyor',
    description: 'Güneydoğu Enerji Ltd. yetkili Ahmet Kılıç, GZT→İST yükü için özel sözleşme koşullarını telefonda görüşmek istiyor.',
    detail: 'Müşteri WhatsApp\'tan ulaştı:\n"Sözleşme maddelerini telefonda konuşmak istiyorum, AI ile bu kısmı ilerlemeyelim lütfen."\n\nSon teklif: ₺82.000 — müzakere devam ediyor.',
    relatedId: 'cust-009',
    relatedName: 'Güneydoğu Enerji Ltd.',
    relatedType: 'customer',
    createdAt: '14:05',
    minutesAgo: 45,
    actionLabel: 'Arama Planla',
    actionLabel2: 'AI\'a Devam Et',
    metadata: { 'Yetkili': 'Ahmet Kılıç', 'Telefon': '+90 342 441 0009', 'Konu': 'GZT→İST Yük Sözleşmesi', 'Teklif': '₺82.000' },
  },
  // ── PENDING — MEDIUM ────────────────────────────────────────────────────
  {
    id: 'alert-002',
    type: 'teach_ai',
    priority: 'medium',
    status: 'pending',
    title: 'Alışılmadık Müşteri Teklifi — AI Öğretimi',
    description: 'İstanbul Gıda Grubu, standart fiyatın %40 üzerinde peşin ödeme teklifinde bulundu. Bu senaryo politikada tanımlı değil.',
    detail: 'Normal fiyat: ₺48.000\nTeklif edilen: ₺67.200 (%40 fazla) + peşin ödeme\n\nAI bu durumu yönetemiyor. "Kabul et" veya "Reddet" kararın AI\'ın gelecekteki benzer durumları yönetmesini sağlar.',
    relatedId: 'cust-003',
    relatedName: 'İstanbul Gıda Grubu',
    relatedType: 'customer',
    createdAt: '14:22',
    minutesAgo: 28,
    actionLabel: 'Kabul — AI\'a Öğret',
    actionLabel2: 'Reddet — AI\'a Öğret',
    metadata: { 'Teklif': '₺67.200', 'Standart Fiyat': '₺48.000', 'Fark': '+%40', 'Ödeme': 'Peşin' },
  },
  {
    id: 'alert-005',
    type: 'new_carrier_verify',
    priority: 'medium',
    status: 'pending',
    title: 'Yeni Nakliyeci Doğrulama — GlobalFreight TR',
    description: 'Emergency mod ile internetten (Perplexity) bulunan "GlobalFreight TR" sisteme eklenmek için onay bekliyor. Vergi kaydı doğrulanamadı.',
    detail: 'Kaynak: Perplexity AI internet taraması\nWeb sitesi: globalfreighttr.com (erişilebilir)\nGoogle yorumları: 4.2/5 (18 yorum)\nVergi No: Doğrulanamadı — manuel kontrol gerekli',
    relatedId: 'ext-003',
    relatedName: 'GlobalFreight TR',
    relatedType: 'carrier',
    createdAt: '13:45',
    minutesAgo: 65,
    actionLabel: 'DB\'ye Ekle',
    actionLabel2: 'Reddet',
    metadata: { 'Kaynak': 'Perplexity AI', 'Şehir': 'İzmir', 'Kapasite': '30t', 'Vergi No': 'Doğrulanmadı', 'Puan': '4.2/5' },
  },
  {
    id: 'alert-006',
    type: 'price_anomaly',
    priority: 'medium',
    status: 'pending',
    title: 'Anormal Düşük Fiyat Tespiti',
    description: 'Karadeniz Nakliye, TZN→İST güzergahı için piyasa ortalamasının %62 altında fiyat verdi. Dolandırıcılık riski veya hatalı giriş olabilir.',
    detail: 'Nakliyeci: Karadeniz Nakliye Ltd.\nTeklif: ₺19.800 (piyasa: ₺52.000)\nFark: -%62\n\nOlası sebepler:\n• Araç dolu dönüş (uygun maliyet)\n• Giriş hatası\n• Şüpheli faaliyet',
    relatedId: 'c-005',
    relatedName: 'Karadeniz Nakliye Ltd.',
    relatedType: 'carrier',
    createdAt: '13:30',
    minutesAgo: 80,
    actionLabel: 'Kabul — Devam Et',
    actionLabel2: 'Reddet — Nakliyeciyi Atla',
    metadata: { 'Teklif': '₺19.800', 'Piyasa Ort.': '₺52.000', 'Güzergah': 'TZN→İST', 'Fark': '-%62' },
  },
  // ── PENDING — LOW ───────────────────────────────────────────────────────
  {
    id: 'alert-004',
    type: 'ai_briefing',
    priority: 'low',
    status: 'pending',
    title: 'AI Günlük Durum Raporu — 23 Mart',
    description: 'Bugün 3 yük bulundu, 2 anlaşma kapandı, 1 müzakere devam ediyor. 14 nakliyeciye teklif gönderildi.',
    detail: '• LF-2241: Anadolu Lojistik ile anlaşma kapandı (₺13.000 kâr)\n• LF-2244: Marmara Freight müzakeresi ₺58.000\'de devam ediyor\n• Emergency mod: 3 yeni nakliyeci bulundu, doğrulama bekliyor\n• 2 yeni müşteri adayı eklendi (Karadeniz Çelik, Marmara İnşaat)\n• Sistem uptime: %99.8 · Ortalama yanıt süresi: 1.2s',
    createdAt: '14:00',
    minutesAgo: 50,
    actionLabel: 'Okundu Olarak İşaretle',
    metadata: { 'Bulunan Yük': '3', 'Kapanan Anlaşma': '2', 'Gönderilen Teklif': '14', 'Sistem': '%99.8 uptime' },
  },
  {
    id: 'alert-007',
    type: 'teach_ai',
    priority: 'low',
    status: 'pending',
    title: 'Nakliyeci Müzakere Taktik Önerisi',
    description: 'AI, Marmara Freight ile yürütülen pazarlıkta %12 daha iyi fiyat alınabileceğini hesaplıyor ancak yeni taktik için onay istiyor.',
    detail: 'Mevcut teklif: ₺58.000\nAI tahmini: ₺51.000 elde edilebilir\nÖnerilen taktik: "Bugün yükleme + 3 iş garanti" kozu\n\nBu taktiği onaylarsan AI benzer durumlarda otomatik uygulayacak.',
    relatedId: 'c-004',
    relatedName: 'Marmara Freight Co.',
    relatedType: 'carrier',
    createdAt: '13:10',
    minutesAgo: 100,
    actionLabel: 'Onayla — Uygula',
    actionLabel2: 'Reddet',
    metadata: { 'Mevcut Teklif': '₺58.000', 'Hedef Fiyat': '₺51.000', 'Tasarruf': '₺7.000' },
  },
  // ── RESOLVED ────────────────────────────────────────────────────────────
  {
    id: 'alert-r01',
    type: 'document_approval',
    priority: 'high',
    status: 'resolved',
    title: 'Sigorta Belgesi Onaylandı',
    description: 'Ege Taşımacılık\'ın kargo sigortası belgesi manuel olarak onaylandı.',
    relatedName: 'Ege Taşımacılık A.Ş.',
    relatedType: 'carrier',
    createdAt: '11:20',
    minutesAgo: 160,
    resolvedAt: '11:34',
    metadata: { 'Belge': 'Kargo Sigortası', 'Poliçe No': 'KS-2024-8821' },
  },
  {
    id: 'alert-r02',
    type: 'customer_call',
    priority: 'medium',
    status: 'resolved',
    title: 'Arçelik Lojistik Görüşmesi Tamamlandı',
    description: 'Mehmet Yıldız ile 15 dakikalık görüşme yapıldı. Aylık hacim anlaşması güncellendi.',
    relatedName: 'Arçelik Lojistik A.Ş.',
    relatedType: 'customer',
    createdAt: '10:00',
    minutesAgo: 220,
    resolvedAt: '10:18',
    metadata: { 'Süre': '18 dk', 'Sonuç': 'Anlaşma güncellendi' },
  },
  {
    id: 'alert-r03',
    type: 'new_carrier_verify',
    priority: 'medium',
    status: 'dismissed',
    title: 'TaşAn Lojistik — Reddedildi',
    description: 'İnternetten bulunan TaşAn Lojistik firması yetersiz doğrulama nedeniyle reddedildi.',
    relatedName: 'TaşAn Lojistik',
    relatedType: 'carrier',
    createdAt: '09:30',
    minutesAgo: 270,
    resolvedAt: '09:45',
    metadata: { 'Sebep': 'Vergi kaydı bulunamadı' },
  },
]

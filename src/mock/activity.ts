import type { ActivityEvent } from '../types'

export const mockActivity: ActivityEvent[] = [
  {
    id: 'act-001',
    type: 'deal_closed',
    text: 'Yılmaz Nakliyat A.Ş. ₺42,000 teklifi kabul etti — İST→ANK',
    minutesAgo: 2,
  },
  {
    id: 'act-002',
    type: 'new_load',
    text: 'Yeni yük bulundu: 24t İstanbul→Ankara — Otomatik Mod',
    minutesAgo: 5,
  },
  {
    id: 'act-003',
    type: 'emergency',
    text: 'LF-882 için acil arama başlatıldı',
    minutesAgo: 8,
  },
  {
    id: 'act-004',
    type: 'whatsapp',
    text: '3 nakliyeciye WhatsApp mesajı gönderildi',
    minutesAgo: 11,
  },
  {
    id: 'act-005',
    type: 'carrier_found',
    text: 'Anadolu Lojistik — yeni nakliyeci eşleşti: BUR→ANK %94 uyum',
    minutesAgo: 15,
  },
  {
    id: 'act-006',
    type: 'negotiation',
    text: 'AI pazarlık: Marmara Freight ₺58,000 karşı teklif verdi',
    minutesAgo: 18,
  },
  {
    id: 'act-007',
    type: 'offer_sent',
    text: 'Teklif gönderildi: Ege Taşımacılık — İZM→ESB ₺34,000',
    minutesAgo: 22,
  },
  {
    id: 'act-008',
    type: 'deal_closed',
    text: 'Anlaşma kapandı: Ege Taşımacılık — İZM→BUR ₺9,000 kâr',
    minutesAgo: 28,
  },
  {
    id: 'act-009',
    type: 'new_load',
    text: 'Yeni yük: 12t İzmir→Eskişehir Frigorifik — Ticaretport',
    minutesAgo: 35,
  },
  {
    id: 'act-010',
    type: 'whatsapp',
    text: 'Karadeniz Nakliye yanıtladı: "Müsait değiliz" — TZN→İST',
    minutesAgo: 42,
  },
  {
    id: 'act-011',
    type: 'carrier_found',
    text: '5 nakliyeci bulundu: İST→ANK 18t elektronik yük için',
    minutesAgo: 48,
  },
  {
    id: 'act-012',
    type: 'offer_sent',
    text: 'Toplu teklif gönderildi: 6 firmaya LF-2240 için',
    minutesAgo: 55,
  },
  {
    id: 'act-013',
    type: 'negotiation',
    text: 'Anadolu Soğuk Zincir ₺30,000 ile müzakereye açık',
    minutesAgo: 62,
  },
  {
    id: 'act-014',
    type: 'deal_closed',
    text: 'Kapandı: Karadeniz Çelik — TZN→İST ₺16,000 kâr ✓',
    minutesAgo: 70,
  },
  {
    id: 'act-015',
    type: 'new_load',
    text: 'Acil yük: 28t Gebze→İzmir Limanı Konteyner — Manuel',
    minutesAgo: 78,
  },
  {
    id: 'act-016',
    type: 'carrier_found',
    text: 'Tercihli nakliyeci eşleşti: Marmara Freight %97 uyum',
    minutesAgo: 85,
  },
  {
    id: 'act-017',
    type: 'offer_sent',
    text: 'Email gönderildi: info@karadeniznakliye.com — LF-2246',
    minutesAgo: 92,
  },
  {
    id: 'act-018',
    type: 'negotiation',
    text: 'AI müzakere tamamlandı: Çelik Nakliyat anlaşma reddetti',
    minutesAgo: 105,
  },
  {
    id: 'act-019',
    type: 'deal_closed',
    text: 'Anlaşma: Demir Yolu Lojistik — GZT→İST ₺20,000 kâr',
    minutesAgo: 118,
  },
  {
    id: 'act-020',
    type: 'new_load',
    text: 'Otomatik tarama: 3 yeni yük bulundu — Logistics Exchange',
    minutesAgo: 125,
  },
]

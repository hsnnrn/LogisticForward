Build a standalone AI Freight Forwarding Dashboard as a React + TypeScript = nextjs
+ Tailwind CSS application. Do NOT use Fleetbase SDK — build everything 
from scratch with a clean, modern dark-themed UI inspired by Linear/Vercel.

---

## TECH STACK

- React 18 + TypeScript + Vite
- Tailwind CSS (dark theme, slate palette)
- React Router v6 (sidebar navigation)
- Zustand (global state)
- TanStack Query (async data fetching)
- Framer Motion (micro-animations)
- Recharts (charts)
- React Hot Toast (notifications)
- Mock data with realistic Turkish logistics content (JSON files)
- All AI calls go to /api/ai endpoint (stub with realistic mock responses)

---

## NAVIGATION (Sidebar)

Logo: "ForwardAI" with a diamond icon
Pages:
  1. Overview (main dashboard)
  2. Semi-Auto Forwarding (Tab: Yarı Otomatik)
  3. Auto Forwarding (Tab: Otomatik)
  4. Customers
  5. Carriers
  6. Settings (stub page)

---

## PAGE 1 — OVERVIEW DASHBOARD

KPI cards row (animated count-up on load):
  - Total Deals Closed: 48 | +12% this month
  - Total Revenue: ₺2,840,000 | +18%
  - Avg Profit Margin: 23.4% | +2.1pp
  - Active Negotiations: 7 | live dot pulsing
  - Pending Offers Sent: 14
  - Avg Deal Close Time: 3.2 hours

Charts section (2-column grid):
  - Line chart: Monthly revenue + profit (last 6 months) — Recharts
  - Bar chart: Deals closed per week
  - Horizontal bar: Top 5 carriers by deal volume
  - Donut: Deal type breakdown (FCL 45%, LCL 30%, Air 15%, Express 10%)

Recent Activity Feed (right sidebar panel):
  - Live scrolling feed of events:
    "Carrier Yılmaz Nakliye accepted ₺42,000 offer — 2m ago"
    "New cargo found: 24t Istanbul→Ankara — Auto mode"
    "Emergency search triggered for Load #LF-882"
    "WhatsApp message sent to 3 carriers"
  - Each item has icon, color-coded type, timestamp

Deals Table (bottom):
  Columns: Deal ID | Load | Route | Carrier | 
           Our Price | Carrier Cost | Profit | Margin% | Status | Actions
  Status badges: Closed (green) | Negotiating (amber) | Sent (blue) | Failed (red)
  Hover row → show profit highlight
  8 mock rows with Turkish routes (IST→ANK, IZM→BUR, etc.)

---

## PAGE 2 — SEMI-AUTO FORWARDING

### Header
Title: "Yarı Otomatik Yük Eşleştirme"
Mode selector (toggle pills, default = Significant):
  [● Significant]  [Emergency]
  
  Significant = search only internal vector DB
  Emergency = search vector DB + internet (Perplexity) + auto-send offers

### Load Input Form (left panel, 40% width)
Card titled "Yük Bilgileri"
Fields:
  - Yük Tipi: Select (Parsiyel / Komple / Konteyner / Frigorifik)
  - Ağırlık (ton): number input
  - Hacim (m³): number input
  - Yükleme Noktası: text (e.g. "İstanbul, Avcılar")
  - Teslimat Noktası: text
  - Yükleme Tarihi: date picker
  - Özel Notlar: textarea
  - [Nakliyeci Ara] primary button — triggers search animation

### Search Results Panel (right panel, 60% width)

#### Significant Mode Results:
Show "Vektörel DB'de Arama Yapılıyor..." skeleton loader for 1.5s then:

Results list — each carrier card shows:
  - Company name + city
  - Match score badge (e.g. "94% uyum") colored by score
  - Capacity, vehicle type, past routes
  - Contact info: phone, email
  - WhatsApp button (green icon) → opens mock modal "WhatsApp mesajı gönderiliyor..."
  - Telegram button (blue icon) → same
  - [Teklif Gönder] button → opens Offer Modal
  - [Detay] button

Show 5 mock carrier results.

#### Emergency Mode Results:
After toggling to Emergency, show split results:

Section A — "Vektörel DB" (3 results, same as above)
Section B — "İnternetten Bulunanlar (Perplexity)" (3 new results)
  - Each has "Yeni" badge (amber)
  - Same card structure
  - Warning: "Bu firma DB'nizde yok — Önce doğrulayın"

Below results: [Tümüne Toplu Teklif Gönder] button
  → Shows progress modal: "6 firmaya teklif hazırlanıyor..."
  → Each firm gets personalized offer (mock AI-generated email preview)
  → Shows: "✓ Email gönderildi", "✓ WhatsApp iletildi", "✗ Telegram yok"

### Offer Modal (triggered by Teklif Gönder):
  Full-screen overlay modal
  Left: AI-generated personalized offer email preview
    - Shows carrier name, load details, our proposed price
    - Editable textarea with the email content
    - "Fiyat Teklifi: ₺XX,XXX" highlighted
  Right: Send channels checklist
    - [✓] Email: carrier@email.com
    - [✓] WhatsApp: +90 5XX XXX XXXX  
    - [ ] Telegram: not available
  Bottom: [Teklifi Gönder] + [İptal]
  On send: success toast + card updates to "Teklif Gönderildi"

---

## PAGE 3 — AUTO FORWARDING

### Header
Title: "Otomatik Yük & Nakliyeci Eşleştirme"
Status bar: "AI Aktif — Son tarama: 2 dakika önce | 3 yük bulundu"
[Duraklat] toggle button (pauses auto-search)

### Layout: Two-column
Left column (50%): "Bulunan Yükler"
Right column (50%): "Eşleşen Nakliyeciler"

### Left — Loads List
Each load card:
  - Load ID badge (e.g. LF-2241)
  - Route: Istanbul → Ankara with arrow
  - Weight, volume, cargo type
  - Found via: "Ticaretport" / "Logistics Exchange" / "Web Scrape" badge
  - Posted time: "18 dakika önce"
  - Estimated value: ₺XX,XXX
  - Status indicator: 
    "Nakliyeci Aranıyor..." (pulsing amber) 
    or "Nakliyeci Bulundu" (green)
    or "Teklif Gönderildi" (blue)
    or "Bağlandı ✓" (green solid)
  
  Show 6 mock loads, mix of statuses.
  Clicking a load highlights it and filters right column.

### Right — Matched Carriers (for selected load)
Each carrier negotiation card:
  - Carrier name + rating stars
  - Vehicle type + capacity
  - AI Opening Offer: ₺XX,XXX
  - Current Status: "Pazarlık Devam Ediyor" / "Kabul Etti" / "Reddetti"
  - Last message preview (truncated to 1 line)
  - Profit indicator: shows our margin if deal closes at current price
  
  HOVER EFFECT (critical feature):
  On mouse hover → show floating popup card (Framer Motion, scale+fade in):
    Popup titled "AI Müzakere Diyaloğu"
    Shows last 4-5 messages in a chat bubble style:
      AI: "Merhaba, Istanbul-Ankara 18 ton yük için nakliye kapasiteni..."
      Carrier: "Evet müsaitim, fiyatınız nedir?"
      AI: "₺38,000 teklif edebiliriz, TIR ile 2 gün içinde teslimat."
      Carrier: "₺42,000 altına yapamam."
      AI: "₺40,000 olursa anlaşalım, bugün yükleme mümkün mü?"
    Bottom of popup: current negotiation status badge
    Popup closes on mouse leave
    Position popup to always stay within viewport

### Auto-refresh simulation:
Every 30 seconds (setInterval), add 1 new mock load to the list with 
a slide-in animation. Show toast: "Yeni yük bulundu: IZM→ESB 12t"

---

## PAGE 4 — CUSTOMERS

Search bar + [+ Yeni Müşteri] button

Table with columns:
  Firma Adı | Vergi No | Şehir | Toplam İş | Toplam Ciro | 
  Ort. Margin | Son İş Tarihi | Durum | İşlemler

10 mock Turkish companies.
Row click → opens right drawer with full customer detail:
  - Contact info
  - Deal history (mini table, last 5 deals)
  - Revenue chart (sparkline)
  - Notes section
  - [Yeni Teklif Oluştur] button

Filter bar: Şehir | Durum | Ciro Aralığı

---

## PAGE 5 — CARRIERS

Same structure as Customers page but for carriers.

Table columns:
  Firma Adı | Araç Tipi | Kapasite | Şehir | 
  Tamamlanan İş | Güvenilirlik% | Ort. Fiyat | WhatsApp | Durum

Each row has quick-action icons: 
  WhatsApp icon | Telegram icon | Email icon | [Teklif Gönder]

Row click → right drawer:
  - Fleet details (vehicle count, types)
  - Performance stats (on-time %, avg response time)
  - Price history chart
  - Last 5 negotiations with outcomes
  - Contact channels with status (active/inactive)
  - [Kara Listeye Al] danger button
  - [Tercihli Nakliyeci Yap] success button

---

## DESIGN SYSTEM

Color palette (dark theme):
  Background: #0A0A0F (page) / #111118 (cards) / #1A1A24 (elevated)
  Border: rgba(255,255,255,0.08)
  Primary: #4F6BF5 (blue)
  Success: #22C55E
  Warning: #F59E0B  
  Danger: #EF4444
  Text primary: #F1F1F3
  Text secondary: #8B8B9E
  Text muted: #4A4A5E

Typography:
  Font: Inter (import from Google Fonts)
  Page titles: 20px/600
  Card titles: 14px/500
  Body: 13px/400
  Micro: 11px/400

Components to build:
  - StatusBadge (variant: success|warning|danger|info|neutral)
  - MatchScoreBadge (color by score: >90 green, 70-90 blue, <70 amber)
  - CarrierCard (reusable, used in both pages)
  - LoadCard (reusable)
  - NegotiationPopup (hover popup with chat bubbles)
  - OfferModal (full screen)
  - RightDrawer (slide-in panel for customer/carrier detail)
  - ProgressModal (multi-step with checkmarks)
  - KPICard (with count-up animation)
  - ActivityFeed (live scrolling)

---

## MOCK DATA FILES

Create /src/mock/ folder with:
  - carriers.ts — 20 Turkish carrier companies with full details
  - customers.ts — 15 Turkish logistics customer companies  
  - loads.ts — 10 cargo loads with various statuses
  - deals.ts — 12 closed/active deals with financial data
  - negotiations.ts — sample AI dialog messages per carrier
  - activity.ts — 20 activity feed events

---

## FILE STRUCTURE

src/
  components/
    layout/ (Sidebar, TopBar, PageWrapper)
    ui/ (all reusable components above)
    charts/ (wrapped Recharts components)
  pages/
    Overview.tsx
    SemiAuto.tsx  
    AutoForwarding.tsx
    Customers.tsx
    Carriers.tsx
  mock/ (all mock data)
  store/ (Zustand stores: useAppStore, useForwardingStore)
  hooks/ (useAutoRefresh, useOfferSender, useCarrierSearch)
  types/ (all TypeScript interfaces)
  App.tsx (Router setup)

---

## IMPORTANT BEHAVIORS

1. NegotiationPopup must use Framer Motion with:
   initial={{ opacity: 0, scale: 0.92, y: 8 }}
   animate={{ opacity: 1, scale: 1, y: 0 }}
   exit={{ opacity: 0, scale: 0.95 }}
   transition={{ duration: 0.15 }}
   Use portal (createPortal) to render at document.body level
   Calculate position to avoid viewport overflow

2. Emergency mode bulk send shows a step-by-step progress modal:
   Step 1: "Teklifler hazırlanıyor..." (AI generating)
   Step 2: "Email gönderiliyor..." (with per-carrier status)
   Step 3: "WhatsApp iletileri gönderiliyor..."
   Step 4: "Tamamlandı — 6/6 firmaya ulaşıldı"

3. Auto Forwarding page simulates live AI activity:
   - Loads have animated status transitions
   - New loads appear every 30s (mock)
   - Carrier negotiation prices update randomly ±5% every 20s

4. All monetary values in Turkish Lira (₺)
5. All dates in Turkish format (DD.MM.YYYY)
6. Console.log all "API calls" so they're visible in dev mode

Start with the file structure and mock data, then build 
components bottom-up, then pages. Make sure the app runs 
without errors on first `npm run dev`.
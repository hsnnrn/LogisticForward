// ─── Carrier ───────────────────────────────────────────────────────────────
export type VehicleType = 'TIR' | 'Kamyon' | 'Kamyonet' | 'Frigorifik' | 'Tanker' | 'Konteyner'
export type CarrierStatus = 'active' | 'inactive' | 'blacklisted' | 'preferred'
export type ContactChannel = { type: 'email' | 'whatsapp' | 'telegram'; value: string; active: boolean }

export interface Carrier {
  id: string
  companyName: string
  city: string
  vehicleTypes: VehicleType[]
  capacity: number // tons
  reliability: number // 0-100
  avgPrice: number // ₺ per ton
  completedJobs: number
  status: CarrierStatus
  contacts: ContactChannel[]
  phone: string
  email: string
  whatsapp?: string
  telegram?: string
  pastRoutes: string[]
  fleetCount: number
  onTimeRate: number // %
  avgResponseTime: number // minutes
  priceHistory: { month: string; price: number }[]
  lastNegotiations: NegotiationSummary[]
  matchScore?: number
}

// ─── Customer ──────────────────────────────────────────────────────────────
export type CustomerStatus = 'active' | 'passive' | 'vip'

export interface Customer {
  id: string
  companyName: string
  taxNumber: string
  city: string
  totalJobs: number
  totalRevenue: number // ₺
  avgMargin: number // %
  lastJobDate: string // DD.MM.YYYY
  status: CustomerStatus
  contactName: string
  contactPhone: string
  contactEmail: string
  dealHistory: DealSummary[]
  revenueChart: { month: string; revenue: number }[]
  notes: string
}

// ─── Load ──────────────────────────────────────────────────────────────────
export type CargoType = 'Parsiyel' | 'Komple' | 'Konteyner' | 'Frigorifik'
export type LoadStatus = 'searching' | 'found' | 'offered' | 'connected' | 'completed'
export type LoadSource = 'Ticaretport' | 'Logistics Exchange' | 'Web Scrape' | 'Manuel'

export interface Load {
  id: string
  cargoType: CargoType
  weight: number // tons
  volume: number // m³
  from: string
  to: string
  loadDate: string // DD.MM.YYYY
  notes?: string
  estimatedValue: number // ₺
  status: LoadStatus
  source: LoadSource
  postedMinutesAgo: number
  matchedCarriers?: string[] // carrier IDs
}

// ─── Deal ──────────────────────────────────────────────────────────────────
export type DealStatus = 'closed' | 'negotiating' | 'sent' | 'failed'

export interface Deal {
  id: string
  loadId: string
  route: string
  carrierId: string
  carrierName: string
  ourPrice: number // ₺ (charged to customer)
  carrierCost: number // ₺ (paid to carrier)
  profit: number // ₺
  marginPercent: number
  status: DealStatus
  closedAt?: string
  customerId: string
  customerName: string
}

export interface DealSummary {
  id: string
  route: string
  amount: number
  margin: number
  date: string
  status: DealStatus
}

// ─── Negotiation ──────────────────────────────────────────────────────────
export type NegotiationStatus = 'ongoing' | 'accepted' | 'rejected' | 'countered'

export interface NegotiationMessage {
  sender: 'AI' | 'Carrier'
  text: string
  timestamp: string
}

export interface Negotiation {
  id: string
  carrierId: string
  carrierName: string
  loadId: string
  carrierRating: number // 1-5
  vehicleType: VehicleType
  capacity: number
  aiOpeningOffer: number
  currentOffer: number
  status: NegotiationStatus
  lastMessage: string
  profitIfClosed: number
  marginIfClosed: number
  messages: NegotiationMessage[]
}

export interface NegotiationSummary {
  loadId: string
  route: string
  ourOffer: number
  outcome: 'accepted' | 'rejected' | 'countered'
  date: string
}

// ─── Activity ──────────────────────────────────────────────────────────────
export type ActivityType = 'deal_closed' | 'new_load' | 'carrier_found' | 'offer_sent' | 'emergency' | 'whatsapp' | 'negotiation'

export interface ActivityEvent {
  id: string
  type: ActivityType
  text: string
  minutesAgo: number
  icon?: string
}

// ─── AI Alerts ────────────────────────────────────────────────────────────
export type { AIAlert, AIAlertType, AIAlertPriority, AIAlertStatus } from '../mock/aiAlerts'

// ─── App State ────────────────────────────────────────────────────────────
export type ForwardingMode = 'significant' | 'emergency'
export type Page = 'overview' | 'semi-auto' | 'auto' | 'customers' | 'carriers' | 'settings'

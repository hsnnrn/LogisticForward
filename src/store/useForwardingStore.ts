import { create } from 'zustand'
import type { ForwardingMode, Load, Carrier, Negotiation, CargoType } from '../types'
import { mockLoads } from '../mock/loads'
import { mockNegotiations } from '../mock/negotiations'

interface LoadFormData {
  cargoType: CargoType
  weight: string
  volume: string
  from: string
  to: string
  loadDate: string
  notes: string
}

interface ForwardingStore {
  // Semi-auto
  mode: ForwardingMode
  setMode: (mode: ForwardingMode) => void
  
  loadForm: LoadFormData
  setLoadForm: (data: Partial<LoadFormData>) => void
  resetLoadForm: () => void
  
  searchResults: Carrier[]
  setSearchResults: (carriers: Carrier[]) => void
  isSearching: boolean
  setIsSearching: (v: boolean) => void
  hasSearched: boolean
  setHasSearched: (v: boolean) => void
  
  selectedCarrierForOffer: Carrier | null
  setSelectedCarrierForOffer: (c: Carrier | null) => void
  
  showProgressModal: boolean
  setShowProgressModal: (v: boolean) => void
  
  // Auto forwarding
  autoLoads: Load[]
  addAutoLoad: (load: Load) => void
  updateLoadStatus: (id: string, status: Load['status']) => void
  selectedLoadId: string | null
  setSelectedLoadId: (id: string | null) => void
  isAutoPaused: boolean
  toggleAutoPause: () => void
  
  negotiations: Negotiation[]
  updateNegotiationPrice: (id: string, newPrice: number) => void
}

const defaultLoadForm: LoadFormData = {
  cargoType: 'Komple',
  weight: '',
  volume: '',
  from: '',
  to: '',
  loadDate: '',
  notes: '',
}

export const useForwardingStore = create<ForwardingStore>((set) => ({
  // Semi-auto
  mode: 'significant',
  setMode: (mode) => set({ mode }),
  
  loadForm: defaultLoadForm,
  setLoadForm: (data) =>
    set((state) => ({ loadForm: { ...state.loadForm, ...data } })),
  resetLoadForm: () => set({ loadForm: defaultLoadForm }),
  
  searchResults: [],
  setSearchResults: (searchResults) => set({ searchResults }),
  isSearching: false,
  setIsSearching: (isSearching) => set({ isSearching }),
  hasSearched: false,
  setHasSearched: (hasSearched) => set({ hasSearched }),
  
  selectedCarrierForOffer: null,
  setSelectedCarrierForOffer: (selectedCarrierForOffer) => set({ selectedCarrierForOffer }),
  
  showProgressModal: false,
  setShowProgressModal: (showProgressModal) => set({ showProgressModal }),
  
  // Auto forwarding
  autoLoads: mockLoads,
  addAutoLoad: (load) =>
    set((state) => ({ autoLoads: [load, ...state.autoLoads] })),
  updateLoadStatus: (id, status) =>
    set((state) => ({
      autoLoads: state.autoLoads.map((l) => (l.id === id ? { ...l, status } : l)),
    })),
  selectedLoadId: 'LF-2241',
  setSelectedLoadId: (selectedLoadId) => set({ selectedLoadId }),
  isAutoPaused: false,
  toggleAutoPause: () => set((state) => ({ isAutoPaused: !state.isAutoPaused })),
  
  negotiations: mockNegotiations,
  updateNegotiationPrice: (id, newPrice) =>
    set((state) => ({
      negotiations: state.negotiations.map((n) =>
        n.id === id ? { ...n, currentOffer: newPrice } : n
      ),
    })),
}))

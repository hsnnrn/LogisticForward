import { useCallback } from 'react'
import { mockCarriers } from '../mock/carriers'
import { useForwardingStore } from '../store/useForwardingStore'
import toast from 'react-hot-toast'

export function useCarrierSearch() {
  const { loadForm, mode, setIsSearching, setSearchResults, setHasSearched } = useForwardingStore()

  const search = useCallback(() => {
    if (!loadForm.from || !loadForm.to || !loadForm.weight) {
      toast.error('Lütfen güzergah ve ağırlık bilgilerini girin')
      return
    }

    setIsSearching(true)
    setHasSearched(false)

    console.log('[API] POST /api/ai/search', {
      mode,
      load: loadForm,
    })

    setTimeout(() => {
      const count = mode === 'emergency' ? 5 : 5
      const results = mockCarriers.slice(0, count).map((c, i) => ({
        ...c,
        matchScore: Math.max(60, 94 - i * 5),
      }))
      setSearchResults(results)
      setIsSearching(false)
      setHasSearched(true)
      toast.success(`${results.length} nakliyeci bulundu`)
    }, 1500)
  }, [loadForm, mode, setIsSearching, setSearchResults, setHasSearched])

  return { search }
}

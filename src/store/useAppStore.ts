import { create } from 'zustand'
import type { Page, ActivityEvent } from '../types'
import { mockActivity } from '../mock/activity'

interface AppStore {
  currentPage: Page
  setCurrentPage: (page: Page) => void
  
  // Notifications / Activity
  activities: ActivityEvent[]
  addActivity: (event: ActivityEvent) => void
  
  // Notification panel
  notificationCount: number
  clearNotifications: () => void
}

export const useAppStore = create<AppStore>((set) => ({
  currentPage: 'overview',
  setCurrentPage: (page) => set({ currentPage: page }),
  
  activities: mockActivity,
  addActivity: (event) =>
    set((state) => ({
      activities: [event, ...state.activities].slice(0, 50),
      notificationCount: state.notificationCount + 1,
    })),
  
  notificationCount: 3,
  clearNotifications: () => set({ notificationCount: 0 }),
}))

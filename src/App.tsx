import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import { Sidebar } from './components/layout/Sidebar'
import { Overview } from './pages/Overview'
import { SemiAuto } from './pages/SemiAuto'
import { AutoForwarding } from './pages/AutoForwarding'
import { Customers } from './pages/Customers'
import { Carriers } from './pages/Carriers'
import { Tasks } from './pages/Tasks'
import { Settings } from './pages/Settings'
import { useAutoNotifications } from './hooks/useAutoRefresh'

const queryClient = new QueryClient()

function AppInner() {
  useAutoNotifications()
  return (
    <div className="flex h-screen bg-[#080810] overflow-hidden">
      <Sidebar />
      <main className="flex-1 ml-[220px] overflow-hidden flex flex-col">
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/semi-auto" element={<SemiAuto />} />
          <Route path="/auto" element={<AutoForwarding />} />
          <Route path="/customers" element={<Customers />} />
              <Route path="/carriers" element={<Carriers />} />
              <Route path="/tasks" element={<Tasks />} />
              <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
    </div>
  )
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppInner />

        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3500,
            style: {
              background: '#1A1A24',
              color: '#F1F1F3',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '12px',
              fontSize: '13px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
            },
            success: {
              iconTheme: { primary: '#22C55E', secondary: '#1A1A24' },
            },
            error: {
              iconTheme: { primary: '#EF4444', secondary: '#1A1A24' },
            },
          }}
        />
      </BrowserRouter>
    </QueryClientProvider>
  )
}

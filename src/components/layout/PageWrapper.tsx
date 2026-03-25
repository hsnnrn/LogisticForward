import { TopBar } from './TopBar'

interface Props {
  title: string
  subtitle?: string
  children: React.ReactNode
  actions?: React.ReactNode
}

export function PageWrapper({ title, subtitle, children, actions }: Props) {
  return (
    <div className="flex flex-col h-full">
      <TopBar title={title} subtitle={subtitle} />
      <main className="flex-1 overflow-auto p-6">
        {actions && <div className="flex items-center justify-end mb-5">{actions}</div>}
        {children}
      </main>
    </div>
  )
}

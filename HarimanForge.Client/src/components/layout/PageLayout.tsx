import type { PropsWithChildren, ReactNode } from 'react'

type PageLayoutProps = PropsWithChildren<{
  title: string
  description: string
  actions?: ReactNode
}>

export function PageLayout({ title, description, actions, children }: PageLayoutProps) {
  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#313a46]">{title}</h1>
          <p className="mt-1 text-sm text-[#8a96a8]">{description}</p>
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
      <div className="min-h-[420px]">{children}</div>
    </section>
  )
}

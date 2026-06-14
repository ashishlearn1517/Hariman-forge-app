import { Plus } from 'lucide-react'
import { Button } from '../components/ui/button'
import { PageLayout } from '../components/layout/PageLayout'
import type { NavItem } from '../components/layout/navigation'

type ShellPlaceholderPageProps = {
  item: NavItem
}

export function ShellPlaceholderPage({ item }: ShellPlaceholderPageProps) {
  const Icon = item.icon

  return (
    <PageLayout
      title={item.label}
      description={item.description}
      actions={
        item.actionLabel ? (
          <Button className="h-9 border-[#126ca8] bg-[#1479bd] text-white hover:bg-[#2da8ff]">
            <Plus size={16} />
            {item.actionLabel}
          </Button>
        ) : undefined
      }
    >
      <div className="grid min-h-[360px] place-items-center rounded-md border border-dashed border-[#3a4655] bg-[#0a0f14] px-5 text-center light:border-slate-200 light:bg-slate-50">
        <div>
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-md border border-[#3a4655] bg-[#111923] text-[#2da8ff] light:border-slate-200 light:bg-white">
            <Icon size={22} />
          </div>
          <h2 className="text-base font-semibold text-[#e7ecef] light:text-[#111923]">Content area</h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-[#8f9ba8] light:text-slate-500">Navigation and page layout are ready. Screen functionality will be added in later phases.</p>
        </div>
      </div>
    </PageLayout>
  )
}

import { ClipboardList, PackageCheck, ShieldCheck, ShoppingCart, Wrench } from 'lucide-react'
import { PageLayout } from '../components/layout/PageLayout'

const summaryCards = [
  { icon: PackageCheck, label: 'Stock Items', value: '1,248', tone: 'bg-[#ede9fe] text-[#6d5dd3]' },
  { icon: ShoppingCart, label: 'Open Purchases', value: '38', tone: 'bg-[#dcf7ef] text-[#56b99d]' },
  { icon: ClipboardList, label: 'Pending GRN', value: '16', tone: 'bg-[#e0f2fe] text-[#38a8d8]' },
  { icon: Wrench, label: 'Due Maintenance', value: '09', tone: 'bg-[#fff4df] text-[#d9a441]' },
]

const analyticsBars = [62, 58, 54, 60, 68, 72, 64, 76, 70, 78, 82, 74]
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function DashboardPage() {
  return (
    <PageLayout title="Dashboard" description="Hariman Forge ERP workspace overview.">
      <div className="space-y-6">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {summaryCards.map((card) => (
            <article key={card.label} className="flex min-h-32 items-center justify-between rounded-md bg-white p-5 shadow-[0_0_35px_rgba(49,58,70,0.08)]">
              <div className={`flex h-16 w-16 items-center justify-center rounded-full ${card.tone}`}>
                <card.icon size={28} />
              </div>
              <div className="text-right">
                <div className="text-3xl font-semibold text-[#4b5360]">{card.value}</div>
                <div className="mt-2 text-sm text-[#98a3b3]">{card.label}</div>
              </div>
            </article>
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-[0.75fr_1.65fr]">
          <section className="rounded-md bg-white p-6 shadow-[0_0_35px_rgba(49,58,70,0.08)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-[#4b5360]">ERP Status</h2>
                <p className="mt-2 max-w-64 text-sm leading-6 text-[#98a3b3]">Foundation modules are ready for master data and transaction screens.</p>
              </div>
              <ShieldCheck className="text-[#6d5dd3]" size={26} />
            </div>

            <div className="mx-auto mt-10 grid h-52 w-52 place-items-center rounded-full bg-[conic-gradient(#6d5dd3_0_48%,#5fc0a5_48%_77%,#dbe3ef_77%_100%)]">
              <div className="grid h-32 w-32 place-items-center rounded-full bg-white shadow-inner">
                <div className="text-center">
                  <div className="text-2xl font-semibold text-[#4b5360]">72%</div>
                  <div className="text-xs text-[#98a3b3]">Ready</div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-3 text-sm text-[#7b8796]">
              <Legend color="bg-[#6d5dd3]" label="Security foundation" />
              <Legend color="bg-[#5fc0a5]" label="Tenant and audit setup" />
              <Legend color="bg-[#dbe3ef]" label="Business screens pending" />
            </div>
          </section>

          <section className="rounded-md bg-white p-6 shadow-[0_0_35px_rgba(49,58,70,0.08)]">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-[#4b5360]">Operations Analytics</h2>
                <p className="mt-2 text-sm text-[#98a3b3]">Placeholder view for inventory, procurement, and maintenance trends.</p>
              </div>
              <button className="text-sm font-medium text-[#4b5360] underline underline-offset-4 hover:text-[#2563eb]">View Reports</button>
            </div>

            <div className="mt-8 flex flex-wrap justify-end gap-5 text-sm text-[#98a3b3]">
              <Legend color="bg-[#6d5dd3]" label="Stock In" />
              <Legend color="bg-[#dbe3ef]" label="Stock Out" />
              <Legend color="bg-[#5fc0a5]" label="Projected Demand" />
            </div>

            <div className="mt-8 h-80 rounded-md bg-[linear-gradient(to_bottom,#eef3fb_1px,transparent_1px)] bg-[length:100%_64px]">
              <div className="flex h-full items-end gap-4 px-4">
                {analyticsBars.map((height, index) => (
                  <div key={months[index]} className="flex min-w-0 flex-1 flex-col items-center gap-3">
                    <div className="flex h-60 w-full max-w-12 items-end overflow-hidden rounded-t-md bg-[#edf1f7]">
                      <div className="w-full rounded-t-md bg-[#6d5dd3]" style={{ height: `${height}%` }} />
                    </div>
                    <div className="text-xs text-[#98a3b3]">{months[index]}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </PageLayout>
  )
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`h-3 w-3 rounded-full ${color}`} />
      <span>{label}</span>
    </div>
  )
}

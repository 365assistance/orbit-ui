import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import {
  Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerBody, DrawerFooter, DrawerTitle,
} from './drawer'
import { Button } from './button'
import { StatusChip } from './status-chip'
import { Pill } from './pill'
import { ArrowLeft, ArrowRight, Receipt } from 'lucide-react'

// RecordDetailDrawer: the canonical READ-oriented record detail panel (Invoices, Bills,
// Credit Notes, etc). Distinct from EntityDrawer (create/edit form shell): this one presents
// an existing record for review, with a back-to-list top row, tabbed body, labelled status
// sections and a right-aligned financial summary. Standardised 2026-12-09 from the Finance
// invoice detail drawer (Sofia). Built on the internal Drawer primitive.

const meta = {
  title: 'Patterns/FinanceRecordDrawer',
  component: Drawer,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'The canonical READ-oriented record detail panel used across Finance (invoice, bill, credit note). A wide right-side drawer with: a top row (back-to-list link left, record id right), a title block (primary entity as title, reference as subheading), a tab strip (Details / Line Items / Audit), labelled status sections (title-case labels, never UPPERCASE, matching FormSection), and a single-line financial summary with amounts right-aligned and the total emphasised bottom-right. Use showClose={false} because the back-to-list link is the close affordance. Distinct from EntityDrawer, which is the create/edit form shell.',
      },
    },
  },
} satisfies Meta<typeof Drawer>

export default meta
type Story = StoryObj<typeof meta>

function Label({ children }: { children: React.ReactNode }) {
  return <p className="m-0 text-[11px] uppercase tracking-wide text-muted-foreground">{children}</p>
}
function SectionLabel({ children }: { children: React.ReactNode }) {
  return <h3 className="m-0 mb-3 text-sm font-medium text-foreground">{children}</h3>
}
function SummaryRow({ label, value, strong, tone }: { label: string; value: string; strong?: boolean; tone?: 'due' | 'ok' }) {
  return (
    <div className={'flex items-center justify-between gap-4 ' + (strong ? 'border-t border-border pt-3 mt-2' : '')}>
      <span className={'text-sm ' + (strong ? 'font-semibold text-foreground' : 'text-muted-foreground')}>{label}</span>
      <span className={(strong ? 'text-lg font-bold ' : 'text-sm ') + 'tabular-nums ' + (tone === 'due' ? 'text-rose-600' : tone === 'ok' ? 'text-emerald-600' : 'text-foreground')}>{value}</span>
    </div>
  )
}

export const InvoiceDetail: Story = {
  name: 'Invoice detail (authorised)',
  render: () => {
    const Demo = () => {
      const [open, setOpen] = useState(false)
      const [tab, setTab] = useState<'details' | 'line-items' | 'audit'>('details')
      return (
        <>
          <Button onClick={() => setOpen(true)}>Open invoice</Button>
          <Drawer open={open} onOpenChange={setOpen}>
            <DrawerContent width="min(920px, 94vw)" showClose={false}>
              <DrawerHeader className="border-0 p-0">
                <div>
                  <div className="flex items-center justify-between gap-4 px-8 py-4">
                    <button type="button" onClick={() => setOpen(false)} className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
                      <ArrowLeft className="size-4" aria-hidden /> Invoices
                    </button>
                    <span className="font-mono text-sm text-muted-foreground">INV-202610-0102</span>
                  </div>
                </div>
                <div className="px-8 pb-5 pt-5">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-9 place-items-center rounded-xl bg-primary/10 text-primary"><Receipt className="size-5" aria-hidden /></span>
                    <div>
                      <DrawerTitle className="text-2xl font-bold tracking-tight">VGA Audi</DrawerTitle>
                      <p className="m-0 mt-0.5 text-sm text-muted-foreground">AUD0005 Oct 2026</p>
                    </div>
                  </div>
                  <div className="mt-5 flex gap-1 border-b border-border">
                    {([['details', 'Details'], ['line-items', 'Line Items'], ['audit', 'Audit Log']] as const).map(([key, lbl]) => (
                      <button key={key} type="button" onClick={() => setTab(key)}
                        className={'px-3 py-2 text-sm font-medium -mb-px border-b-2 ' + (tab === key ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground')}>
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>
              </DrawerHeader>

              <DrawerBody className="px-8 pt-6">
                {tab === 'details' && (
                  <div className="flex flex-col gap-0">
                    {/* Section 1: meta row (no wrap) + invoice status on the right */}
                    <div className="flex items-start justify-between gap-8 pb-6">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap gap-x-8 gap-y-1">
                          <div className="whitespace-nowrap"><Label>Date</Label><p className="m-0 mt-1 text-sm font-medium text-foreground">15/10/2026</p></div>
                          <div className="whitespace-nowrap"><Label>Source</Label><p className="m-0 mt-1 text-sm font-medium text-foreground">Billing advices</p></div>
                          <div className="whitespace-nowrap"><Label>Invoice type</Label><p className="m-0 mt-1 text-sm font-medium text-foreground">Accounts Receivable</p></div>
                          <div className="whitespace-nowrap"><Label>Due</Label><p className="m-0 mt-1 text-sm font-medium text-foreground">14/11/2026</p></div>
                        </div>
                        <div className="mt-3 flex flex-wrap items-center gap-4">
                          <button type="button" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">Go to billing advices <ArrowRight className="size-3.5" aria-hidden /></button>
                          <button type="button" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">Go to credit notes <ArrowRight className="size-3.5" aria-hidden /></button>
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <h3 className="m-0 mb-2 text-sm font-medium text-foreground">Invoice status</h3>
                        <StatusChip variant="live">Authorised</StatusChip>
                      </div>
                    </div>

                    {/* Section 2: Xero status */}
                    <div className="py-6">
                      <SectionLabel>Xero status</SectionLabel>
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between gap-4"><span className="text-sm text-muted-foreground">Status</span><span className="text-sm font-semibold text-emerald-600">Synced</span></div>
                        <div className="flex items-center justify-between gap-4"><span className="text-sm text-muted-foreground">Xero ID</span><span className="font-mono text-xs text-foreground">c3d4e5f6-7a8b-49cd-ef01</span></div>
                        <div className="flex items-center justify-between gap-4"><span className="text-sm text-muted-foreground">Last synced</span><Pill variant="success">09/12/2026, 2:35 pm</Pill></div>
                      </div>
                    </div>

                    {/* Section 3: Financial summary, one line per field, total bottom-right */}
                    <div className="py-6">
                      <SectionLabel>Financial summary</SectionLabel>
                      <div className="flex flex-col gap-2">
                        <SummaryRow label="Subtotal" value="$4,215.06" />
                        <SummaryRow label="Tax" value="$421.51" />
                        <SummaryRow label="Paid" value="$0.00" />
                        <SummaryRow label="Credited" value="$0.00" />
                        <SummaryRow label="Total due" value="$4,636.57" strong />
                      </div>
                    </div>
                  </div>
                )}
                {tab === 'line-items' && (
                  <div className="rounded-xl border border-border p-4">
                    <div className="flex items-start justify-between gap-3">
                      <p className="m-0 font-medium text-foreground">Roadside assistance - October batch</p>
                      <p className="m-0 font-semibold tabular-nums text-foreground">$4,636.57</p>
                    </div>
                  </div>
                )}
                {tab === 'audit' && (
                  <pre className="m-0 overflow-x-auto rounded-lg border border-border bg-muted/40 p-3 font-mono text-xs text-foreground">{'{\n  "status": ["draft", "authorised"]\n}'}</pre>
                )}
              </DrawerBody>

              <DrawerFooter>
                <Button variant="outline" className="bg-white">Create credit note</Button>
                <Button>Sync to Xero <ArrowRight className="size-4" aria-hidden /></Button>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </>
      )
    }
    return <Demo />
  },
}

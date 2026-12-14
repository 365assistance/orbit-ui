import * as React from 'react'
import { Button } from './button'
import { Check } from 'lucide-react'

// SetupChecklist — guided setup checklist with progress. A step list where each
// step shows a numbered/checked circle, title, description, a coloured status and
// a CTA. Pattern: guided onboarding (e.g. plan/program setup). Token-driven.
export type ChecklistStatus = 'done' | 'current' | 'todo'
export interface ChecklistStep {
  key: string
  title: string
  description: string
  status: ChecklistStatus
  actionLabel: string
}

const STATUS: Record<ChecklistStatus, { label: string; fg: string; bg: string }> = {
  done:    { label: 'Done',        fg: 'var(--orbit-success, #16a34a)', bg: 'var(--orbit-success-bg, #dcfce7)' },
  current: { label: 'In progress', fg: 'var(--orbit-warning, #d97706)', bg: 'var(--orbit-warning-bg, #fef3c7)' },
  todo:    { label: 'To do',       fg: 'var(--ink-faint, #8b8798)',     bg: 'var(--muted, #f1f0f4)' },
}

export interface SetupChecklistProps {
  /** Optional heading + sub-line shown above the steps. */
  title?: React.ReactNode
  subtitle?: React.ReactNode
  steps: ChecklistStep[]
  onAction: (key: string) => void
  className?: string
}

export function SetupChecklist({ title = 'Set up', subtitle, steps, onAction, className }: SetupChecklistProps) {
  const done = steps.filter((s) => s.status === 'done').length
  const pct = steps.length ? Math.round((done / steps.length) * 100) : 0

  const chip = (s: ChecklistStatus) => {
    const c = STATUS[s]
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium" style={{ backgroundColor: c.bg, color: c.fg }}>
        <span className="size-1.5 rounded-full" style={{ backgroundColor: c.fg }} aria-hidden />
        {c.label}
      </span>
    )
  }
  const circleStyle = (s: ChecklistStatus): React.CSSProperties =>
    s === 'todo'
      ? { backgroundColor: 'var(--muted, #f1f0f4)', color: 'var(--ink-faint, #8b8798)' }
      : { backgroundColor: STATUS[s].fg, color: '#fff' }

  return (
    <div className={'overflow-hidden rounded-2xl border border-border bg-card ' + (className ?? '')}>
      <div className="border-b border-border p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h2 className="m-0 text-lg font-semibold text-foreground">{title}</h2>
            {subtitle ? <p className="m-0 mt-1 text-[13px] text-muted-foreground">{subtitle}</p> : null}
          </div>
          <span className="shrink-0 text-[13px] font-medium text-muted-foreground">{done} of {steps.length} complete</span>
        </div>
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full rounded-full transition-all" style={{ width: pct + '%', backgroundColor: 'var(--orbit-success, #16a34a)' }} />
        </div>
      </div>
      <ul className="m-0 list-none p-0">
        {steps.map((s, i) => (
          <li key={s.key} className="flex items-center gap-4 border-b border-border p-6 last:border-b-0">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold" style={circleStyle(s.status)}>
              {s.status === 'done' ? <Check className="size-4" aria-hidden /> : i + 1}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-foreground">{s.title}</span>
                {chip(s.status)}
              </div>
              <p className="m-0 mt-0.5 text-[13px] text-muted-foreground">{s.description}</p>
            </div>
            <Button variant={s.status === 'current' ? 'default' : 'outline'} className="shrink-0" onClick={() => onAction(s.key)}>
              {s.actionLabel}
            </Button>
          </li>
        ))}
      </ul>
    </div>
  )
}

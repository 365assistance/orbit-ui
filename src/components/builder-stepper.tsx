import * as React from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * BuilderStepper — horizontal, numbered step indicator for multi-step flows
 * (wizards, builders, guided setup). Completed steps show a check and are
 * clickable to navigate back; the active step is highlighted; future steps are
 * muted and disabled. Labels hide on narrow widths (sm breakpoint).
 */
export interface StepDef {
  key: string
  label: string
}

export interface BuilderStepperProps {
  steps: StepDef[]
  /** Index of the current (active) step. */
  current: number
  /** Called with the step index when a completed/current step is clicked. */
  onStep: (index: number) => void
  className?: string
}

export function BuilderStepper({ steps, current, onStep, className }: BuilderStepperProps) {
  return (
    <nav className={cn("flex items-center justify-center gap-1 px-6 py-3", className)} aria-label="Steps">
      {steps.map((s, i) => {
        const done = i < current
        const active = i === current
        return (
          <React.Fragment key={s.key}>
            <button
              type="button"
              onClick={() => i <= current && onStep(i)}
              disabled={i > current}
              aria-current={active ? "step" : undefined}
              className={cn(
                "flex items-center gap-2 rounded-full px-3 py-1.5 text-sm transition-colors",
                active ? "bg-primary/10 font-medium text-primary" : done ? "text-foreground hover:bg-muted" : "text-muted-foreground",
              )}
            >
              <span className={cn(
                "flex size-6 items-center justify-center rounded-full text-xs font-semibold",
                active ? "bg-primary text-primary-foreground" : done ? "bg-primary/15 text-primary" : "border border-border text-muted-foreground",
              )}>
                {done ? <Check className="size-3.5" aria-hidden /> : i + 1}
              </span>
              <span className="hidden sm:inline">{s.label}</span>
            </button>
            {i < steps.length - 1 && <span className={cn("h-px w-6", done ? "bg-primary/40" : "bg-border")} aria-hidden />}
          </React.Fragment>
        )
      })}
    </nav>
  )
}

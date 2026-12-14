import * as React from "react"

import { Input } from "./input"
import { SingleSelect } from "./single-select"

/**
 * BenefitLimitField — a coverage-limit control: a unit plus an amount, with an
 * optional metro/rural split for distance (km) benefits. Domain control for
 * roadside / assistance cover (e.g. "covered up to 50 km", or "metro 20 km /
 * rural 50 km"). Controlled; emits a LimitValue.
 */
export type LimitUnit = "dollars" | "km" | "days" | "callouts" | "unlimited"

export interface LimitValue {
  unit: LimitUnit
  value: number | null
  split?: boolean
  metro?: number | null
  rural?: number | null
}

const UNIT_OPTIONS: { value: LimitUnit; label: string }[] = [
  { value: "dollars", label: "Dollars ($)" },
  { value: "km", label: "Kilometres (km)" },
  { value: "days", label: "Days" },
  { value: "callouts", label: "Callouts" },
  { value: "unlimited", label: "Unlimited" },
]

export interface BenefitLimitFieldProps {
  value: LimitValue
  onChange: (value: LimitValue) => void
}

export function BenefitLimitField({ value, onChange }: BenefitLimitFieldProps) {
  const set = (patch: Partial<LimitValue>) => onChange({ ...value, ...patch })
  const num = (s: string): number | null => (s === "" ? null : Number(s))
  const canSplit = value.unit === "km"
  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <div className="w-44 shrink-0">
          <SingleSelect fullWidth value={value.unit} options={UNIT_OPTIONS} onChange={(u) => set({ unit: u as LimitUnit, split: u === "km" ? value.split : false })} aria-label="Limit unit" />
        </div>
        {value.unit !== "unlimited" && !(canSplit && value.split) && (
          <Input type="number" min={0} value={value.value == null ? "" : String(value.value)} onChange={(e) => set({ value: num(e.target.value) })} placeholder="Amount" className="flex-1" />
        )}
        {value.unit === "unlimited" && <div className="flex flex-1 items-center text-sm text-muted-foreground">No limit applied</div>}
      </div>
      {canSplit && value.split && (
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="mb-1 block text-xs text-muted-foreground">Metro (km)</label>
            <Input type="number" min={0} value={value.metro == null ? "" : String(value.metro)} onChange={(e) => set({ metro: num(e.target.value) })} placeholder="e.g. 20" />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted-foreground">Rural (km)</label>
            <Input type="number" min={0} value={value.rural == null ? "" : String(value.rural)} onChange={(e) => set({ rural: num(e.target.value) })} placeholder="e.g. 50" />
          </div>
        </div>
      )}
      {canSplit && (
        <button type="button" onClick={() => set({ split: !value.split })} className="text-xs font-medium text-primary hover:underline">
          {value.split ? "Use a single distance limit" : "Set different metro and rural limits"}
        </button>
      )}
    </div>
  )
}

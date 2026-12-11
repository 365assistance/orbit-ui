// ---------------------------------------------------------------------------
// DatePicker - an on-brand date / month picker. Replaces the native
// <input type="date|month"> (whose popup is OS-styled and cannot be themed)
// with a Popover + a token-styled calendar. Supports day and month
// granularity so it is reusable for dates and for period filters.
//
// Controlled: value is 'YYYY-MM-DD' (day) or 'YYYY-MM' (month); onChange
// returns the same format. Self-contained, built on the shared radix Popover.
// ---------------------------------------------------------------------------
import * as React from "react"
import { Popover as PopoverPrimitive } from "radix-ui"
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "../lib/utils"

export type DatePickerGranularity = "day" | "month"

export interface DatePickerProps {
  /** 'YYYY-MM-DD' for day granularity, 'YYYY-MM' for month. */
  value?: string
  onChange?: (value: string) => void
  granularity?: DatePickerGranularity
  placeholder?: string
  disabled?: boolean
  id?: string
  className?: string
  "aria-label"?: string
  /** Popover alignment against the trigger. */
  align?: "start" | "center" | "end"
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"]
const pad2 = (n: number) => String(n).padStart(2, "0")

function parseValue(value: string | undefined, granularity: DatePickerGranularity): { y: number; m: number; d: number } | null {
  if (!value) return null
  const parts = value.split("-").map((p) => parseInt(p, 10))
  if (parts.some((n) => Number.isNaN(n))) return null
  const [y, m, d] = parts
  if (granularity === "month") return { y, m: (m ?? 1) - 1, d: 1 }
  return { y, m: (m ?? 1) - 1, d: d ?? 1 }
}

function formatDisplay(value: string | undefined, granularity: DatePickerGranularity): string | null {
  const p = parseValue(value, granularity)
  if (!p) return null
  if (granularity === "month") return `${MONTHS[p.m]} ${p.y}`
  return `${pad2(p.d)} ${MONTHS_SHORT[p.m]} ${p.y}`
}

export function DatePicker({
  value,
  onChange,
  granularity = "day",
  placeholder = granularity === "month" ? "Select month" : "Select date",
  disabled = false,
  id,
  className,
  align = "start",
  ...rest
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false)
  const selected = parseValue(value, granularity)
  const today = new Date()
  const [viewYear, setViewYear] = React.useState(selected?.y ?? today.getFullYear())
  const [viewMonth, setViewMonth] = React.useState(selected?.m ?? today.getMonth())
  // Mode within the day calendar: 'days' shows the grid, 'months' picks a month.
  const [mode, setMode] = React.useState<"days" | "months">(granularity === "month" ? "months" : "days")

  // Re-sync the view to the selected value whenever the popover opens.
  React.useEffect(() => {
    if (!open) return
    setViewYear(selected?.y ?? today.getFullYear())
    setViewMonth(selected?.m ?? today.getMonth())
    setMode(granularity === "month" ? "months" : "days")
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const display = formatDisplay(value, granularity)

  const commitDay = (day: number) => {
    onChange?.(`${viewYear}-${pad2(viewMonth + 1)}-${pad2(day)}`)
    setOpen(false)
  }
  const commitMonth = (month: number) => {
    if (granularity === "month") {
      onChange?.(`${viewYear}-${pad2(month + 1)}`)
      setOpen(false)
    } else {
      setViewMonth(month)
      setMode("days")
    }
  }

  // Day grid cells (Mon-first, 6 rows x 7).
  const firstDow = (new Date(viewYear, viewMonth, 1).getDay() + 6) % 7
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()
  const cells: (number | null)[] = []
  for (let i = 0; i < 42; i++) {
    const dayNum = i - firstDow + 1
    cells.push(dayNum >= 1 && dayNum <= daysInMonth ? dayNum : null)
  }

  const headerLabel = mode === "months" ? String(viewYear) : `${MONTHS[viewMonth]} ${viewYear}`
  const goPrev = () => {
    if (mode === "months") setViewYear((y) => y - 1)
    else { const m = viewMonth - 1; if (m < 0) { setViewMonth(11); setViewYear((y) => y - 1) } else setViewMonth(m) }
  }
  const goNext = () => {
    if (mode === "months") setViewYear((y) => y + 1)
    else { const m = viewMonth + 1; if (m > 11) { setViewMonth(0); setViewYear((y) => y + 1) } else setViewMonth(m) }
  }

  const isSelectedDay = (day: number) => !!selected && selected.y === viewYear && selected.m === viewMonth && selected.d === day && granularity === "day"
  const isToday = (day: number) => today.getFullYear() === viewYear && today.getMonth() === viewMonth && today.getDate() === day
  const isSelectedMonth = (month: number) => !!selected && selected.y === viewYear && selected.m === month

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger
        id={id}
        type="button"
        disabled={disabled}
        aria-label={rest["aria-label"]}
        data-slot="date-picker-trigger"
        className={cn(
          "inline-flex h-10 w-full items-center gap-2 rounded-md border border-border bg-background px-3 text-sm text-foreground transition-colors",
          "hover:bg-muted/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
      >
        <CalendarIcon className="size-4 shrink-0 text-muted-foreground" aria-hidden />
        <span className={cn("truncate", !display && "text-muted-foreground")}>{display ?? placeholder}</span>
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align={align}
          sideOffset={6}
          data-slot="date-picker-content"
          className="z-50 w-auto rounded-xl border border-border bg-card p-3 text-foreground shadow-lg outline-none"
        >
          <div className="mb-2 flex items-center justify-between gap-2">
            <button type="button" onClick={goPrev} aria-label="Previous" className="grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
              <ChevronLeft className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => granularity === "day" && setMode((m) => (m === "days" ? "months" : "days"))}
              className="rounded-md px-2 py-1 text-sm font-semibold hover:bg-muted"
            >
              {headerLabel}
            </button>
            <button type="button" onClick={goNext} aria-label="Next" className="grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground">
              <ChevronRight className="size-4" aria-hidden />
            </button>
          </div>

          {mode === "days" ? (
            <div className="w-[16rem]">
              <div className="mb-1 grid grid-cols-7 gap-1">
                {WEEKDAYS.map((w) => (
                  <div key={w} className="grid h-8 place-items-center text-[11px] font-medium text-muted-foreground">{w}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {cells.map((day, i) => day === null ? (
                  <div key={i} className="size-8" />
                ) : (
                  <button
                    key={i}
                    type="button"
                    onClick={() => commitDay(day)}
                    className={cn(
                      "grid size-8 place-items-center rounded-md text-sm transition-colors",
                      isSelectedDay(day)
                        ? "bg-primary text-primary-foreground font-semibold"
                        : "hover:bg-muted text-foreground",
                      !isSelectedDay(day) && isToday(day) && "ring-1 ring-inset ring-primary/40 font-semibold",
                    )}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid w-[16rem] grid-cols-3 gap-2">
              {MONTHS_SHORT.map((label, month) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => commitMonth(month)}
                  className={cn(
                    "rounded-md px-2 py-2 text-sm transition-colors",
                    isSelectedMonth(month) ? "bg-primary text-primary-foreground font-semibold" : "hover:bg-muted text-foreground",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

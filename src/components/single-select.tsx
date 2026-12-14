// ---------------------------------------------------------------------------
// SingleSelect — single-value sibling of MultiSelect. Same portalled, searchable
// dropdown and placement/scroll behaviour, but holds one value: the trigger shows
// the selected option's label, picking an option sets the value and closes.
// Intended to replace PortalSelect (fullWidth/minWidth kept for drop-in parity).
// ---------------------------------------------------------------------------
import * as React from "react"
import { createPortal } from "react-dom"
import { ChevronDown, Check } from "lucide-react"

import { cn } from "@/lib/utils"

export interface SingleSelectOption {
  value: string
  label: string
  /** Optional secondary line shown under the label in the dropdown. */
  description?: string
}

export interface SingleSelectProps {
  value: string
  options: SingleSelectOption[]
  onChange: (value: string) => void
  placeholder?: string
  /** Placeholder for the inline search input. Defaults to "Search…". */
  searchPlaceholder?: string
  disabled?: boolean
  /** Match PortalSelect ergonomics for a drop-in replacement. */
  fullWidth?: boolean
  minWidth?: number
  "aria-label"?: string
  className?: string
}

export function SingleSelect({
  value,
  options,
  onChange,
  placeholder = "Select…",
  searchPlaceholder = "Search…",
  disabled = false,
  fullWidth = false,
  minWidth,
  className,
  ...rest
}: SingleSelectProps) {
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const fieldRef = React.useRef<HTMLDivElement>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const menuRef = React.useRef<HTMLDivElement>(null)
  const [rect, setRect] = React.useState<{ left: number; top: number; width: number; maxHeight: number; placement: 'down' | 'up' } | null>(null)

  const byValue = React.useMemo(() => new Map(options.map((o) => [o.value, o])), [options])
  const selected = byValue.get(value) ?? null
  const filtered = options.filter((o) => o.label.toLowerCase().includes(query.trim().toLowerCase()))

  const place = React.useCallback(() => {
    const el = fieldRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const GAP = 4, MARGIN = 8
    const spaceBelow = window.innerHeight - r.bottom - GAP - MARGIN
    const spaceAbove = r.top - GAP - MARGIN
    const flipUp = spaceBelow < 180 && spaceAbove > spaceBelow
    const maxHeight = Math.max(120, Math.min(300, flipUp ? spaceAbove : spaceBelow))
    setRect({ left: r.left, width: r.width, maxHeight, placement: flipUp ? 'up' : 'down', top: flipUp ? r.top - GAP : r.bottom + GAP })
  }, [])

  React.useLayoutEffect(() => { if (open) place() }, [open, place])
  React.useEffect(() => { if (open) inputRef.current?.focus() }, [open])

  React.useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => {
      const t = e.target as Node
      if (fieldRef.current?.contains(t) || menuRef.current?.contains(t)) return
      setOpen(false)
    }
    const onReflow = (e?: Event) => {
      if (e && e.target instanceof Node && menuRef.current?.contains(e.target)) return
      place()
    }
    document.addEventListener("mousedown", onDoc)
    window.addEventListener("resize", onReflow)
    window.addEventListener("scroll", onReflow, true)
    return () => {
      document.removeEventListener("mousedown", onDoc)
      window.removeEventListener("resize", onReflow)
      window.removeEventListener("scroll", onReflow, true)
    }
  }, [open, place])

  React.useEffect(() => {
    if (!open) return
    const el = menuRef.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      if (el.scrollHeight <= el.clientHeight) return
      el.scrollTop += e.deltaY
      e.preventDefault(); e.stopPropagation()
    }
    el.addEventListener("wheel", onWheel, { passive: false })
    return () => el.removeEventListener("wheel", onWheel)
  }, [open, rect])

  const pick = (v: string) => { onChange(v); setQuery(""); setOpen(false) }

  return (
    <div className={cn("relative", fullWidth && "w-full", className)} style={minWidth ? { minWidth } : undefined}>
      <div
        ref={fieldRef}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-label={rest["aria-label"]}
        aria-expanded={open}
        onClick={() => { if (disabled) return; setOpen((o) => !o) }}
        onKeyDown={(e) => { if (disabled) return; if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen((o) => !o) } }}
        className={cn(
          "flex min-h-9 w-full items-center gap-2 rounded-lg border border-input bg-card px-3 py-1.5 text-sm transition-colors",
          "focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 focus:border-ring focus:outline-none",
          disabled && "pointer-events-none cursor-not-allowed bg-muted opacity-100"
        )}
      >
        <span className={cn("min-w-0 flex-1 truncate text-left", selected ? "text-foreground" : "text-muted-foreground")}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown className={cn("size-4 shrink-0 text-muted-foreground transition-transform", open && "rotate-180")} aria-hidden />
      </div>

      {open && rect != null && createPortal(
        <div
          ref={menuRef}
          role="listbox"
          style={{ position: "fixed", left: rect.left, top: rect.top, transform: rect.placement === "up" ? "translateY(-100%)" : undefined, width: rect.width, maxHeight: rect.maxHeight, pointerEvents: "auto", overscrollBehavior: "contain", zIndex: 1001 }}
          className="flex flex-col overflow-hidden rounded-lg border border-border bg-popover shadow-[0_18px_50px_rgba(16,24,40,0.14)]"
        >
          <div className="border-b border-border p-1.5">
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full rounded-md border border-input bg-card px-2 py-1.5 text-sm outline-none placeholder:text-muted-foreground focus:border-ring"
            />
          </div>
          <div className="overflow-y-auto p-1">
            {filtered.length === 0 ? (
              <p className="px-2 py-3 text-center text-xs text-muted-foreground">No matches.</p>
            ) : (
              filtered.map((o) => (
                <button
                  key={o.value}
                  type="button"
                  role="option"
                  aria-selected={o.value === value}
                  onClick={() => pick(o.value)}
                  className="flex w-full items-start gap-2.5 rounded-md px-2.5 py-2 text-left text-sm text-foreground outline-none hover:bg-muted focus-visible:bg-muted"
                >
                  <Check className={cn("mt-0.5 size-4 shrink-0", o.value === value ? "opacity-100 text-primary" : "opacity-0")} aria-hidden />
                  <span className="min-w-0">
                    <span className="block truncate font-medium">{o.label}</span>
                    {o.description && <span className="block truncate text-xs text-muted-foreground">{o.description}</span>}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>,
        document.body
      )}
    </div>
  )
}

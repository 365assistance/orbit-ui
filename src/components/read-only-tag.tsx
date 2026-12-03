import * as React from "react"
import { Lock } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * ReadOnlyTag - the canonical "this entity can't be edited" affordance for a
 * data table's actions column (Sofia 2026-12-03).
 *
 * Use it in place of a RowActions kebab for SYSTEM / managed / externally-owned
 * rows that the user cannot edit or delete (e.g. system variables, system
 * object types, Xero-synced rates). It reads as a quiet lock + label, not an
 * actionable control, so it is obvious the row is locked rather than missing an
 * action.
 *
 * Usage:
 *   {item.is_system
 *     ? <ReadOnlyTag />
 *     : <RowActions label={...} items={[...]} />}
 */
export interface ReadOnlyTagProps {
  /** Label shown next to the lock. Defaults to "Read-only". */
  label?: string
  className?: string
}

export function ReadOnlyTag({ label = "Read-only", className }: ReadOnlyTagProps) {
  return (
    <span
      data-slot="read-only-tag"
      className={cn(
        "inline-flex items-center gap-1 text-xs text-muted-foreground",
        className
      )}
    >
      <Lock className="size-3 shrink-0" aria-hidden />
      {label}
    </span>
  )
}

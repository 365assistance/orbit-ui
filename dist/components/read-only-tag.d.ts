import * as React from "react";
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
    label?: string;
    className?: string;
}
export declare function ReadOnlyTag({ label, className }: ReadOnlyTagProps): React.JSX.Element;

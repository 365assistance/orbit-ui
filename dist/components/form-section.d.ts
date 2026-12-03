import * as React from "react";
/**
 * FormSection — the canonical collapsible config/form section.
 *
 * This is the ONE pattern for a titled, collapsible section of a settings/
 * config form (e.g. Branding and Templates tabs in the client config screen).
 * Standardised 2026-10-07 so those tabs stop drifting apart.
 *
 * USAGE RULES (keep every FormSection consistent):
 *  - Title: bold, title case (handled here). Do NOT also add a per-section
 *    summary line unless every sibling section has one — mixing summary/no-
 *    summary across sibling sections is the drift we are removing.
 *  - Field labels inside the body: use the `Label` primitive in TITLE CASE
 *    (bold), not UPPERCASE. Keep all sections' field labels identical.
 *  - Footer: when a section saves independently, pass a `footer` with the
 *    canonical Save + Cancel (Save = primary, Cancel = outline), both disabled
 *    until the section is dirty. If a whole tab saves together, give EVERY
 *    section the same footer (do not mix per-section + a page-level footer).
 *  - headerAccessory: optional element left of the chevron (e.g. a StatusChip).
 *    If you use it, use it on all sibling sections, not just some.
 */
export interface FormSectionProps {
    title: string;
    /** Optional sub-line under the title. Use consistently across siblings or not at all. */
    summary?: string;
    /** Collapsible (default). When false, the body is always shown and the header
     *  is static (no toggle button, no chevron); `open`/`onToggle` are ignored. */
    collapsible?: boolean;
    /** Card chrome (default true). When false, the section drops its outer border,
     *  radius, background and header band — just a titled group of fields. Use in
     *  modals where the modal is already the container, to avoid nested borders. */
    bordered?: boolean;
    open?: boolean;
    onToggle?: () => void;
    children: React.ReactNode;
    /** Bottom-of-panel actions (canonical Save + Cancel). */
    footer?: React.ReactNode;
    /** Element shown left of the chevron (e.g. a StatusChip). Use on all siblings or none. */
    headerAccessory?: React.ReactNode;
}
export declare function FormSection({ title, summary, collapsible, bordered, open: openProp, onToggle, children, footer, headerAccessory, }: FormSectionProps): React.JSX.Element;
/**
 * FormSectionGroup — the standard vertical rhythm between sibling FormSections
 * in a DETAIL / EDIT view (drawer or panel). Standardised 2026-12-03 so detail
 * views stop setting their own ad-hoc `gap-*` and drift apart.
 *
 * Wrap the sibling `FormSection`s (borderless) of a detail/edit view in this,
 * instead of a hand-rolled `flex flex-col gap-N`, to get the canonical 32px gap
 * between groups. `gap` can be overridden in rare cases but default is the
 * standard.
 */
export interface FormSectionGroupProps {
    children: React.ReactNode;
    /** Gap between sibling sections. Default "lg" (32px) is the detail-view standard. */
    gap?: "md" | "lg";
    className?: string;
}
export declare function FormSectionGroup({ children, gap, className }: FormSectionGroupProps): React.JSX.Element;

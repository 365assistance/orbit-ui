import * as React from "react";
export type DatePickerGranularity = "day" | "month";
export interface DatePickerProps {
    /** 'YYYY-MM-DD' for day granularity, 'YYYY-MM' for month. */
    value?: string;
    onChange?: (value: string) => void;
    granularity?: DatePickerGranularity;
    placeholder?: string;
    disabled?: boolean;
    id?: string;
    className?: string;
    "aria-label"?: string;
    /** Popover alignment against the trigger. */
    align?: "start" | "center" | "end";
}
export declare function DatePicker({ value, onChange, granularity, placeholder, disabled, id, className, align, ...rest }: DatePickerProps): React.JSX.Element;

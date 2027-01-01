import { Children, isValidElement, type CSSProperties, type ReactNode } from "react";

export const getHeaderLabels = (headerCells: ReactNode): string[] =>
    Children.toArray(headerCells)
        .filter(cell => isValidElement<{ text?: string }>(cell))
        .map(cell => cell.props.text ?? '');

export const getColumnLabelVars = (labels: string[]): CSSProperties =>
    Object.fromEntries(labels.map((label, index) => [`--col-${index + 1}`, JSON.stringify(label)]));

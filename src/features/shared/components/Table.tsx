import { Children, isValidElement, type ReactNode } from "react";
import { getColumnLabelVars, getHeaderLabels } from "@/features/shared/infrastructure/utils/stackedTable";
import { Thead } from "./Thead";

type Props = {
    children: ReactNode;
}

export function Table({ children }: Props) {
    const head = Children.toArray(children).find(child => isValidElement<{ children: ReactNode }>(child) && child.type === Thead);
    const labels = isValidElement<{ children: ReactNode }>(head) ? getHeaderLabels(head.props.children) : [];

    return (
        <div className="table-wrapper">
            <table className="table stacked-table" style={getColumnLabelVars(labels)}>
                {children}
            </table>
        </div>
    )
}

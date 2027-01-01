import type { ReactNode } from "react";
import { getColumnLabelVars } from "@/features/shared/shared";

export type DashboardTableHeader = {
    label: string;
    align?: 'left' | 'right' | 'center';
};

type Props = {
    headers: DashboardTableHeader[];
    children: ReactNode;
};

export function DashboardTable({ headers, children }: Props) {
    return (
        <div className="overflow-x-auto">
            <table className="table stacked-table" style={getColumnLabelVars(headers.map(header => header.label))}>
                <thead className="thead">
                    <tr>
                        {headers.map(header => (
                            <th key={header.label} className={`thead-th text-center`}>{header.label}</th>
                        ))}
                    </tr>
                </thead>
                <tbody className="tbody">
                    {children}
                </tbody>
            </table>
        </div>
    );
}

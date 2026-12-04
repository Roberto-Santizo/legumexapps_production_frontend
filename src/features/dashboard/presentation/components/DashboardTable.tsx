import type { ReactNode } from "react";

export type DashboardTableHeader = {
    label: string;
    align?: 'left' | 'right';
};

type Props = {
    headers: DashboardTableHeader[];
    children: ReactNode;
};

export function DashboardTable({ headers, children }: Props) {
    return (
        <div className="overflow-x-auto">
            <table className="table">
                <thead className="thead">
                    <tr>
                        {headers.map(header => (
                            <th key={header.label} className={`thead-th ${header.align === 'right' ? 'text-right' : 'text-left'}`}>{header.label}</th>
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

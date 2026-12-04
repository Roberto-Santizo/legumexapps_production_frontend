import { Link } from "react-router-dom";
import { usePermissions } from "@/features/shared/shared";
import { WEEKLY_PLAN_TASKS_PERMISSION, getTaskPath } from "@/features/dashboard/dashboard";

type Props = {
    taskId: number;
    skuCode: string;
    productName: string;
    clientName: string | null;
};

export function TaskProductLabel({ taskId, skuCode, productName, clientName }: Props) {
    const { hasPermission } = usePermissions();
    const content = (
        <>
            <span className="block font-mono text-[12px] font-semibold text-ink transition-colors group-hover:text-brand-strong">{skuCode}</span>
            <span className="block max-w-64 truncate text-xs text-ink-muted">{productName}</span>
            <span className="block max-w-64 truncate text-xs text-ink-subtle">{clientName ?? 'Sin cliente'}</span>
        </>
    );

    if (!hasPermission(WEEKLY_PLAN_TASKS_PERMISSION)) return <div className="min-w-0">{content}</div>;

    return (
        <Link to={getTaskPath(taskId)} className="group block min-w-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
            {content}
        </Link>
    );
}

import { buildStatusSegments, formatInteger, type DashboardStatusCount } from "@/features/dashboard/dashboard";

type Props = {
    statuses: DashboardStatusCount[];
};

export function TaskStatusBar({ statuses }: Props) {
    const segments = buildStatusSegments(statuses);

    return (
        <div className="space-y-3">
            <div className="flex h-2 w-full gap-0.5 overflow-hidden rounded-full bg-canvas" aria-hidden="true">
                {segments.filter(segment => segment.width > 0).map(segment => (
                    <span
                        key={segment.status}
                        className="h-full motion-safe:transition-[width] motion-safe:duration-700"
                        style={{ width: `${segment.width}%`, backgroundColor: segment.color }}
                    />
                ))}
            </div>

            <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
                {segments.map(segment => (
                    <li key={segment.status} className="flex items-center gap-2 text-[13px]">
                        <span className="size-2 rounded-sm" style={{ backgroundColor: segment.color }} aria-hidden="true" />
                        <span className="text-ink-muted">{segment.status_message}</span>
                        <span className="font-semibold text-ink tabular-nums">{formatInteger(segment.tasks_count)}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

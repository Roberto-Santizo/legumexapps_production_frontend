import { getTaskStatusTone } from "@/features/weekly-plans/weekly-plans";

type Props = {
    status: number;
    message: string;
}

export function TaskStatusIcon({ status, message }: Props) {
    const { badge, icon: Icon } = getTaskStatusTone(status);

    return (
        <span className={`flex size-9 shrink-0 items-center justify-center rounded-lg ring-1 ring-inset ${badge}`} title={message}>
            <Icon className="size-4" />
        </span>
    )
}

import { EmployeePhoto } from "@/features/shared/shared";
import { getPunchLabel } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

type Props = {
    code: string;
    name: string;
    hasTransaction?: boolean;
}

export function BoardCardPhoto({ code, name, hasTransaction }: Props) {
    return (
        <span className="relative shrink-0">
            <EmployeePhoto code={code} name={name} className="pointer-events-none aspect-[3/4] w-14 rounded-md border border-line" />

            {hasTransaction !== undefined && (
                <span
                    title={getPunchLabel(hasTransaction)}
                    className={`absolute -bottom-1 -right-1 size-3 rounded-full ring-2 ring-surface ${hasTransaction ? 'bg-green-500' : 'bg-red-500'}`}
                    aria-hidden="true"
                />
            )}
        </span>
    )
}

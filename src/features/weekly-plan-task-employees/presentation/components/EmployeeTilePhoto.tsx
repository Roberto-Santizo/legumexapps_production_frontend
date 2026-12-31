import { EmployeePhoto } from "@/features/shared/shared";

type Props = {
    code: string;
    name: string;
    hasTransaction?: boolean;
}

export function EmployeeTilePhoto({ code, name, hasTransaction }: Props) {
    return (
        <span className="pointer-events-none relative shrink-0">
            <EmployeePhoto code={code} name={name} className="aspect-[3/4] w-14 rounded-md border border-line" />

            {hasTransaction !== undefined && (
                <span
                    className={`absolute -bottom-1 -right-1 size-3.5 rounded-full ring-2 ring-surface ${hasTransaction ? 'bg-green-500' : 'bg-red-500'}`}
                    aria-hidden="true"
                />
            )}
        </span>
    )
}

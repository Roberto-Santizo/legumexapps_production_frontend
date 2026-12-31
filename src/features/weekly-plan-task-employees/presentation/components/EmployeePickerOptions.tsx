import { EmployeeTile, StaffListEmpty, StaffListLoading, type EmployeeOption } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

type Props = {
    options: EmployeeOption[];
    query: string;
    isLoading: boolean;
    picked: string[];
    multiple: boolean;
    onPress: (value: string) => void;
}

export function EmployeePickerOptions({ options, query, isLoading, picked, multiple, onPress }: Props) {
    if (isLoading) return <StaffListLoading />;

    if (options.length === 0) {
        return (
            <StaffListEmpty
                title={query.trim() === '' ? 'No hay personal disponible' : `Nadie coincide con «${query.trim()}»`}
                description={query.trim() === '' ? 'No quedan personas por elegir en esta lista.' : 'Revisa el nombre o busca por código.'}
            />
        )
    }

    return (
        <ul className="grid gap-2 @lg:grid-cols-2 @4xl:grid-cols-3">
            {options.map(({ value, name, code, position, hasTransaction }) => (
                <li key={value}>
                    <EmployeeTile
                        name={name}
                        code={code}
                        position={position}
                        hasTransaction={hasTransaction}
                        selected={picked.includes(value)}
                        showMark={multiple}
                        onPress={() => onPress(value)}
                    />
                </li>
            ))}
        </ul>
    )
}

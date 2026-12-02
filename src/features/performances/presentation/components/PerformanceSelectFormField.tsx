import { AsyncSelectFormField, type Option } from "@/features/shared/shared";
import { searchPerformanceOptions } from "@/features/performances/performances";
import type { Control, FieldValues, Path, RegisterOptions } from "react-hook-form";

type Props<T extends FieldValues> = {
    name: Path<T>;
    control: Control<T>;
    validation: RegisterOptions<T, Path<T>>;
    label?: string;
    selectedOption?: Option | null;
    errorMessage?: string;
    disabled?: boolean;
};

export function PerformanceSelectFormField<T extends FieldValues>({ label = 'SKU · Línea', ...props }: Props<T>) {
    return (
        <AsyncSelectFormField<T>
            {...props}
            label={label}
            queryKey="searchPerformanceOptions"
            requiredPermission="performances.view"
            search={searchPerformanceOptions}
            placeholder="Buscar por SKU"
            noOptionsMessage="Ningún rendimiento coincide con ese SKU"
        />
    );
}

import { useController, type Control } from "react-hook-form";
import type { LineCaptureFormValues, LineField } from "@/features/line-fields/line-fields";
import { PermissionNotice } from "@/features/shared/shared";
import { RAW_MATERIAL_REQUIRED_MESSAGE, RAW_MATERIALS_PERMISSION, type RawMaterialOption } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

type Props = {
    field: LineField;
    control: Control<LineCaptureFormValues>;
    options: RawMaterialOption[];
    isLoading: boolean;
    allowed: boolean;
}

export function RawMaterialFieldControl({ field, control, options, isLoading, allowed }: Props) {
    const { field: { ref, name, value, onChange, onBlur }, fieldState } = useController({
        control,
        name: field.key,
        rules: { validate: (current) => (typeof current === 'string' && current !== '') || RAW_MATERIAL_REQUIRED_MESSAGE }
    });

    const id = `capture-${field.key}`;
    const error = fieldState.error?.message;
    const availableCount = options.filter(option => !option.disabled).length;

    return (
        <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor={id} className="flex items-center gap-1.5 text-sm font-medium text-gray-700">
                {field.label}
                <span className="text-ink-muted" aria-hidden="true">*</span>
            </label>

            <select
                id={id}
                name={name}
                ref={ref}
                onChange={onChange}
                onBlur={onBlur}
                value={typeof value === 'string' ? value : ''}
                disabled={!allowed || isLoading}
                aria-invalid={Boolean(error)}
                className={error ? 'text_form_field_error' : 'text_form_field'}
            >
                <option value="">{isLoading ? 'Cargando materias primas…' : 'Seleccione la materia prima recortada'}</option>
                {options.map(option => (
                    <option key={option.id} value={String(option.id)} disabled={option.disabled}>
                        {option.disabled ? `${option.label} (ya registrada en el GRN)` : option.label}
                    </option>
                ))}
            </select>

            {!allowed && <PermissionNotice permission={RAW_MATERIALS_PERMISSION} />}

            {allowed && !isLoading && availableCount === 0 && (
                <p className="text-xs text-ink-muted">
                    {options.length === 0
                        ? 'No hay materias primas marcadas como recorte en el catálogo.'
                        : 'Todas las materias primas recortadas ya están registradas en este GRN.'}
                </p>
            )}

            {error && <p className="text-xs text-red-400">{error}</p>}
        </div>
    )
}

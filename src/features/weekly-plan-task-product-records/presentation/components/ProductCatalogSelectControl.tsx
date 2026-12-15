import { useController, type Control } from "react-hook-form";
import type { LineCaptureFormValues, LineField } from "@/features/line-fields/line-fields";
import { PermissionNotice, type PermissionRequirement } from "@/features/shared/shared";
import { isFilledCatalogValue, type ProductCaptureCatalog, type ProductCatalogOption } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

type Props = {
    field: LineField;
    control: Control<LineCaptureFormValues>;
    options: ProductCatalogOption[];
    catalog: Pick<ProductCaptureCatalog<unknown>, 'isLoading' | 'allowed'>;
    permission: PermissionRequirement;
    required: boolean;
    requiredMessage: string;
    placeholder: string;
    loadingLabel: string;
    emptyMessage: string;
    wide?: boolean;
}

export function ProductCatalogSelectControl({ field, control, options, catalog, permission, required, requiredMessage, placeholder, loadingLabel, emptyMessage, wide = false }: Props) {
    const { field: { ref, name, value, onChange, onBlur }, fieldState } = useController({
        control,
        name: field.key,
        rules: { validate: (current) => !required || isFilledCatalogValue(current) || requiredMessage }
    });

    const id = `capture-${field.key}`;
    const error = fieldState.error?.message;

    return (
        <div className={`flex flex-col gap-2 ${wide ? 'sm:col-span-2' : ''}`}>
            <label htmlFor={id} className="flex items-center gap-1.5 text-sm font-medium text-gray-700">
                {field.label}
                {required && <span className="text-ink-muted" aria-hidden="true">*</span>}
            </label>

            <select
                id={id}
                name={name}
                ref={ref}
                onChange={onChange}
                onBlur={onBlur}
                value={typeof value === 'string' ? value : ''}
                disabled={!catalog.allowed || catalog.isLoading}
                aria-invalid={Boolean(error)}
                className={error ? 'text_form_field_error' : 'text_form_field'}
            >
                <option value="">{catalog.isLoading ? loadingLabel : placeholder}</option>
                {options.map(option => (
                    <option key={option.id} value={String(option.id)}>{option.label}</option>
                ))}
            </select>

            {!catalog.allowed && <PermissionNotice permission={permission} />}

            {catalog.allowed && !catalog.isLoading && options.length === 0 && (
                <p className="text-xs text-ink-muted">{emptyMessage}</p>
            )}

            {error && <p className="text-xs text-red-400">{error}</p>}
        </div>
    )
}

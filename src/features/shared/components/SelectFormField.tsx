import { Controller, type Control, type FieldValues, type Path, type RegisterOptions } from "react-hook-form";
import Select from "react-select";
import { brandSelectTheme, type Option, type PermissionRequirement } from "@/features/shared/shared";
import { usePermissions } from "@/features/shared/hooks/usePermission";
import { PermissionNotice } from "./PermissionNotice";

type Props<T extends FieldValues> = {
    label: string;
    name: Path<T>;
    options: Option[];
    errorMessage?: string;
    control: Control<T>;
    validation: RegisterOptions<T, Path<T>>;
    disabled?: boolean;
    requiredPermission?: PermissionRequirement;
};

export function SelectFormField<T extends FieldValues>({
    label,
    name,
    options,
    errorMessage,
    control,
    validation,
    disabled = false,
    requiredPermission
}: Props<T>) {
    const { hasPermission } = usePermissions();
    const locked = requiredPermission ? !hasPermission(requiredPermission) : false;
    const visibleOptions = locked ? [] : options;

    return (
        <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-ink">
                {label}
            </label>

            <Controller
                name={name}
                control={control}
                rules={validation}
                render={({ field }) => (
                    <Select
                        {...field}
                        options={visibleOptions}
                        isSearchable
                        isDisabled={disabled || locked}
                        placeholder="Seleccione un opción"
                        noOptionsMessage={() => 'Sin opciones'}
                        classNamePrefix="react-select "
                        theme={brandSelectTheme}
                        value={visibleOptions.find((opt) => opt.value === field.value) || null}
                        onChange={(selected) => field.onChange(selected?.value)}

                    />
                )}
            />

            {locked && requiredPermission && <PermissionNotice permission={requiredPermission} />}

            <p className="text-red-400 text-xs">{errorMessage}</p>
        </div>
    );
}

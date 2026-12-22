import { SelectFormField, type Option } from "@/features/shared/shared";
import type { AssignLineActivityForm } from "@/features/line-activities/line-activities";
import type { Control, FieldErrors } from "react-hook-form";

type Props = {
    control: Control<AssignLineActivityForm>;
    errors: FieldErrors<AssignLineActivityForm>;
    options: Option[];
}

export function AssignLineActivityFormComponent({ control, errors, options }: Props) {
    return (
        <SelectFormField<AssignLineActivityForm>
            name="activity_id"
            label="Actividad"
            options={options}
            control={control}
            validation={{ required: 'La actividad es obligatoria.' }}
            errorMessage={errors.activity_id?.message}
        />
    )
}

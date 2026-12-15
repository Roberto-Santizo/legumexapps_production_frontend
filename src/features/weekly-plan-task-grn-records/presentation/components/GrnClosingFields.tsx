import type { Control, FieldErrors, UseFormRegister } from "react-hook-form";
import { TextFormField } from "@/features/shared/shared";
import { APPLIED_REQUIRED_MESSAGE, GRN_MIN_POUNDS_RULE, GrnClosingPreview, REJECTED_REQUIRED_MESSAGE, validateAppliedRawLbs, validateRejectedLbs, type GrnRecordForm } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

type Props = {
    register: UseFormRegister<GrnRecordForm>;
    control: Control<GrnRecordForm>;
    errors: FieldErrors<GrnRecordForm>;
    usedLbs: number;
}

export function GrnClosingFields({ register, control, errors, usedLbs }: Props) {
    return (
        <>
            <TextFormField<GrnRecordForm>
                label="MP aplicada *"
                name="applied_raw_lbs"
                type="number"
                step="any"
                min={0}
                placeholder="0"
                register={register}
                validation={{
                    required: APPLIED_REQUIRED_MESSAGE,
                    min: GRN_MIN_POUNDS_RULE,
                    validate: (value, form) => validateAppliedRawLbs(value, form, usedLbs),
                    deps: ['rejected_lbs']
                }}
                errorMessage={errors.applied_raw_lbs?.message}
            />

            <TextFormField<GrnRecordForm>
                label="Rechazo *"
                name="rejected_lbs"
                type="number"
                step="any"
                min={0}
                placeholder="0"
                register={register}
                validation={{
                    required: REJECTED_REQUIRED_MESSAGE,
                    min: GRN_MIN_POUNDS_RULE,
                    validate: validateRejectedLbs
                }}
                errorMessage={errors.rejected_lbs?.message}
            />

            <div className="sm:col-span-2">
                <GrnClosingPreview control={control} usedLbs={usedLbs} />
            </div>
        </>
    )
}

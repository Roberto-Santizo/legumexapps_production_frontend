import { SignatureFormField } from "@/features/shared/shared";
import type { Control } from "react-hook-form";
import { DeliveryStepSection, packingMaterialReturnSignatures, type PackingMaterialReturnForm } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

type Props = {
    control: Control<PackingMaterialReturnForm>;
    disabled: boolean;
}

export function PackingMaterialReturnSignaturesSection({ control, disabled }: Props) {
    return (
        <DeliveryStepSection step={3} title="Firmas" hint="Quien devuelve y bodega firman para confirmar la devolución.">
            <div className="grid gap-4 sm:grid-cols-2">
                {packingMaterialReturnSignatures.map(signature => (
                    <SignatureFormField<PackingMaterialReturnForm>
                        key={signature.name}
                        name={signature.name}
                        label={signature.label}
                        fileName={signature.fileName}
                        control={control}
                        disabled={disabled}
                        validation={{ required: signature.requiredMessage }}
                    />
                ))}
            </div>
        </DeliveryStepSection>
    )
}

import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { DeliveryStepSection, PackingMaterialReturnItemRow, type PackingMaterialReturnForm, type PackingMaterialReturnItem, type PackingMaterialReturnItemForm } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

type Props = {
    items: PackingMaterialReturnItem[];
    values: PackingMaterialReturnItemForm[];
    returnableCount: number;
    register: UseFormRegister<PackingMaterialReturnForm>;
    errors: FieldErrors<PackingMaterialReturnForm>;
    disabled: boolean;
}

export function PackingMaterialReturnItemsSection({ items, values, returnableCount, register, errors, disabled }: Props) {
    return (
        <DeliveryStepSection
            step={2}
            title="Materiales a devolver"
            hint="La cantidad viene sugerida según las cajas no producidas. Ajústala a lo que regresa físicamente; las filas en 0 no se registran."
            aside={
                <span className="shrink-0 rounded-full bg-canvas px-2.5 py-0.5 font-mono text-[11.5px] tabular-nums text-ink-muted">
                    {returnableCount}/{items.length}
                </span>
            }
        >
            <div className="space-y-3">
                {items.length === 0 && (
                    <p className="rounded-lg border border-dashed border-line bg-surface py-6 text-center text-[13px] text-ink-muted">
                        La tarea no tiene material entregado para devolver
                    </p>
                )}

                {items.map((item, index) => (
                    <PackingMaterialReturnItemRow
                        key={item.pm_transaction_item_id}
                        item={item}
                        index={index}
                        quantity={values[index]?.quantity ?? 0}
                        register={register}
                        error={errors.items?.[index]?.quantity}
                        disabled={disabled}
                    />
                ))}
            </div>
        </DeliveryStepSection>
    )
}

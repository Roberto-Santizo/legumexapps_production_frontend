import { formatNumber } from "@/features/shared/shared";
import type { FieldError, UseFormRegister } from "react-hook-form";
import { getReturnRatio, type PackingMaterialReturnForm, type PackingMaterialReturnItem } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

type Props = {
    item: PackingMaterialReturnItem;
    index: number;
    quantity: number;
    register: UseFormRegister<PackingMaterialReturnForm>;
    error?: FieldError;
    disabled: boolean;
}

export function PackingMaterialReturnItemRow({ item, index, quantity, register, error, disabled }: Props) {
    const ratio = getReturnRatio(Number(quantity) || 0, item.delivered_quantity);
    const inputId = `return-item-${item.pm_transaction_item_id}`;

    return (
        <div className={`rounded-xl border bg-surface p-4 transition-colors ${error ? "border-red-300" : "border-line hover:border-line-strong"}`}>
            <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto_9rem] sm:items-end">
                <div className="min-w-0">
                    <h4 className="truncate text-sm font-semibold text-ink" title={item.packing_material_name ?? undefined}>
                        {item.packing_material_name ?? "Material sin nombre"}
                    </h4>
                    <p className="mt-1 truncate text-xs text-ink-muted">
                        <span className="font-mono">{item.packing_material_code ?? "—"}</span>
                        <span className="mx-1.5 text-ink-subtle">·</span>
                        Lote <span className="font-mono">{item.lote}</span>
                        {item.destination && (
                            <>
                                <span className="mx-1.5 text-ink-subtle">·</span>
                                {item.destination}
                            </>
                        )}
                    </p>
                </div>

                <div className="sm:text-right">
                    <p className="text-[11px] font-medium uppercase tracking-wide text-ink-subtle">Entregado</p>
                    <p className="mt-0.5 font-mono text-sm tabular-nums text-ink">{formatNumber(item.delivered_quantity)}</p>
                </div>

                <div className="flex flex-col gap-1">
                    <label htmlFor={inputId} className="text-[11px] font-medium uppercase tracking-wide text-ink-subtle">A devolver</label>
                    <input
                        id={inputId}
                        type="number"
                        inputMode="decimal"
                        step="0.01"
                        min={0}
                        max={item.delivered_quantity}
                        disabled={disabled}
                        aria-invalid={!!error}
                        className={`h-10 w-full rounded-lg border bg-surface px-3 text-right font-mono text-sm tabular-nums text-ink outline-none transition-colors focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/30 disabled:bg-canvas ${error ? "border-red-400" : "border-line"}`}
                        {...register(`items.${index}.quantity`, {
                            valueAsNumber: true,
                            required: 'La cantidad es requerida',
                            min: { value: 0, message: 'No puede ser negativa' },
                            max: { value: item.delivered_quantity, message: 'Supera lo entregado' }
                        })}
                    />
                </div>
            </div>

            <div className="mt-3 flex items-center gap-3">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-canvas">
                    <div className="h-full rounded-full bg-brand transition-[width] duration-200 motion-reduce:transition-none" style={{ width: `${ratio * 100}%` }} />
                </div>
                <p className="shrink-0 text-[11.5px] tabular-nums text-ink-muted">
                    {error ? <span className="font-medium text-red-600">{error.message}</span> : `Sugerido ${formatNumber(item.quantity)}`}
                </p>
            </div>
        </div>
    );
}

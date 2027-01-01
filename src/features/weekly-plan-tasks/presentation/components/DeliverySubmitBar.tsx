type Props = {
    isPending: boolean;
    disabled: boolean;
    label?: string;
    pendingLabel?: string;
    hint?: string;
}

export function DeliverySubmitBar({ isPending, disabled, label = "Registrar entrega", pendingLabel = "Registrando…", hint = "Al registrar se genera la boleta de la transacción." }: Props) {
    return (
        <div className="sticky bottom-0 -mx-4 -mb-4 flex flex-col gap-3 border-t border-line bg-surface px-4 py-3 sm:-mx-6 sm:-mb-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4">
            <p className="text-[12.5px] text-ink-muted">{hint}</p>

            <button
                type="submit"
                disabled={disabled}
                className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-brand px-5 text-[14px] font-semibold text-white transition-colors hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:bg-brand/40"
            >
                {isPending ? pendingLabel : label}
            </button>
        </div>
    )
}

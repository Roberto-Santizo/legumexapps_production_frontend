import type { ReactNode } from "react";

type Props = {
    step: number;
    title: string;
    hint: string;
    aside?: ReactNode;
    children: ReactNode;
}

export function DeliveryStepSection({ step, title, hint, aside, children }: Props) {
    return (
        <section className="rounded-xl border border-line bg-surface p-5">
            <header className="mb-4 flex items-start gap-3">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-soft font-mono text-[12px] font-semibold text-brand-ink">
                    {step}
                </span>

                <div className="min-w-0 flex-1">
                    <h3 className="text-[14px] font-semibold text-ink">{title}</h3>
                    <p className="mt-0.5 text-[12.5px] text-ink-muted">{hint}</p>
                </div>

                {aside}
            </header>

            {children}
        </section>
    )
}

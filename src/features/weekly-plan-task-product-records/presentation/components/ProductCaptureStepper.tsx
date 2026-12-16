import { CheckIcon } from "lucide-react";
import { PRODUCT_CAPTURE_STAGES, productCaptureStageIndex, type ProductCaptureStep } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

type Props = {
    step: ProductCaptureStep;
}

export function ProductCaptureStepper({ step }: Props) {
    const current = productCaptureStageIndex(step);

    return (
        <ol className="flex items-center gap-3" aria-label="Pasos de la captura">
            {PRODUCT_CAPTURE_STAGES.map((stage, index) => {
                const done = index < current;
                const active = index === current;

                return (
                    <li key={stage.key} className={`flex items-center gap-3 ${index < PRODUCT_CAPTURE_STAGES.length - 1 ? 'flex-1' : ''}`} aria-current={active ? 'step' : undefined}>
                        <span
                            className={`flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold transition-colors ${done ? 'bg-brand text-white' : active ? 'bg-brand-soft text-brand-ink ring-1 ring-brand' : 'bg-canvas text-ink-subtle ring-1 ring-line'}`}
                        >
                            {done ? <CheckIcon className="size-3.5" aria-hidden="true" /> : index + 1}
                        </span>
                        <span className={`text-sm ${active ? 'font-semibold text-ink' : 'text-ink-muted'}`}>{stage.label}</span>
                        {index < PRODUCT_CAPTURE_STAGES.length - 1 && (
                            <span className={`h-px flex-1 ${done ? 'bg-brand' : 'bg-line'}`} aria-hidden="true" />
                        )}
                    </li>
                );
            })}
        </ol>
    )
}

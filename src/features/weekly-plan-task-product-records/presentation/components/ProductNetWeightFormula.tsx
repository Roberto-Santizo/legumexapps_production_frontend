import { describeTare, ProductWeightTerm, type ProductNetWeightEstimate } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

type Props = {
    estimate: ProductNetWeightEstimate;
}

const operatorClass = "mt-4 font-mono text-lg leading-7 text-ink-subtle";

export function ProductNetWeightFormula({ estimate }: Props) {
    return (
        <div role="group" aria-label="Cálculo del peso neto en libras" className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-x-1.5 sm:gap-x-4">
            <ProductWeightTerm label="Bruto" value={estimate.grossWeight} />
            <span className={operatorClass} aria-hidden="true">−</span>
            <ProductWeightTerm label="Tara" value={estimate.tare} detail={describeTare(estimate)} />
            <span className={operatorClass} aria-hidden="true">=</span>
            <div className="-my-1 rounded-lg bg-surface px-1.5 py-1 sm:px-2.5 ring-1 ring-brand/40">
                <ProductWeightTerm label="Neto" value={estimate.netWeight} detail="lbs" emphasis />
            </div>
        </div>
    )
}

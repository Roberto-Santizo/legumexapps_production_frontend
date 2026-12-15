import { useWatch, type Control } from "react-hook-form";
import type { LineCaptureFormValues } from "@/features/line-fields/line-fields";
import type { Recipient } from "@/features/recipients/recipients";
import { toNullableNumber } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { estimateProductNetWeight, getNetWeightPreviewHint, getProductGrnUsage, GROSS_WEIGHT_FIELD_KEY, ProductGrnUsageBar, ProductNetWeightFormula, RECIPIENT_FIELD_KEY, RECIPIENT_QTY_FIELD_KEY, toProductNetWeightInput, type ProductGrnContext } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

type Props = {
    control: Control<LineCaptureFormValues>;
    recipients: Recipient[];
    grn: ProductGrnContext | null;
}

export function ProductRecordEstimate({ control, recipients, grn }: Props) {
    const [grossWeight, recipientId, recipientQty] = useWatch({ control, name: [GROSS_WEIGHT_FIELD_KEY, RECIPIENT_FIELD_KEY, RECIPIENT_QTY_FIELD_KEY] });

    const input = toProductNetWeightInput(toNullableNumber(grossWeight), toNullableNumber(recipientId), toNullableNumber(recipientQty), recipients);
    const estimate = estimateProductNetWeight(input);
    const usage = estimate && grn ? getProductGrnUsage({ ...grn, netWeight: estimate.netWeight }) : null;

    return (
        <section aria-labelledby="product-net-weight-title" className="space-y-4 rounded-xl border border-line bg-canvas/60 p-4">
            <h4 id="product-net-weight-title" className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-subtle">Peso neto · vista previa</h4>

            {estimate && <ProductNetWeightFormula estimate={estimate} />}

            {usage && <ProductGrnUsageBar usage={usage} />}

            <p className="text-xs text-ink-subtle">{getNetWeightPreviewHint(input)}</p>
        </section>
    )
}

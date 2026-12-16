import { formatNumber } from "@/features/shared/shared";
import { formatPounds } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import { formatPercent } from "@/features/weekly-plan-task-lot-records/weekly-plan-task-lot-records";
import type { ProductGrnUsage, ProductNetWeightEstimate } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

export function describeTare({ recipientId, recipientQty, recipientWeight }: ProductNetWeightEstimate): string {
    if (recipientId === null && recipientQty === null) return 'Sin recipiente';
    if (recipientId === null) return 'Falta el recipiente';
    if (recipientQty === null || recipientWeight === null) return 'Falta la cantidad';
    return `${formatNumber(recipientQty)} × ${formatPounds(recipientWeight)}`;
}

export const describeGrnRemaining = ({ remainingLbs, exceeds }: ProductGrnUsage): string =>
    exceeds ? `Excede por ${formatPounds(Math.abs(remainingLbs))} lbs` : `Quedan ${formatPounds(Math.max(remainingLbs, 0))} lbs`;

export const describeGrnUsageSegments = ({ segments }: ProductGrnUsage): string =>
    segments.map(segment => `${segment.label} ${formatPercent(segment.percent)}`).join(', ');

import { usedLbsOfGrn, type WeeklyPlanTaskGrnRecord } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";
import { exceedsWeight, type ProductGrnContext, type ProductGrnUsage, type ProductGrnUsageSegment, type WeeklyPlanTaskProductRecord } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

type UsageInput = ProductGrnContext & {
    netWeight: number;
}

type SegmentTone = {
    bar: string;
    dot: string;
}

const OVERFLOW_TONE: SegmentTone = { bar: 'bg-[#a3402f]', dot: 'bg-[#a3402f]' };

const SEGMENT_TONES: Record<ProductGrnUsageSegment['key'], SegmentTone> = {
    registered: { bar: 'bg-brand/40', dot: 'bg-brand/40' },
    current: { bar: 'bg-brand', dot: 'bg-brand' },
    available: { bar: 'bg-transparent', dot: 'border border-line-strong bg-canvas' }
};

const clampPercent = (value: number): number => Math.min(Math.max(value, 0), 100);

export const toProductGrnContext = (grnRecord: WeeklyPlanTaskGrnRecord, excludedProductId?: number): ProductGrnContext => ({
    appliedRawLbs: grnRecord.applied_raw_lbs,
    usedLbs: usedLbsOfGrn(grnRecord, excludedProductId)
});

export function getProductGrnUsage({ appliedRawLbs, usedLbs, netWeight }: UsageInput): ProductGrnUsage | null {
    if (appliedRawLbs === null || appliedRawLbs <= 0) return null;

    const registered = clampPercent((usedLbs / appliedRawLbs) * 100);
    const current = Math.min(clampPercent((netWeight / appliedRawLbs) * 100), 100 - registered);
    const remainingLbs = appliedRawLbs - usedLbs - netWeight;

    return {
        segments: [
            { key: 'registered', label: 'Otros pesajes', percent: registered },
            { key: 'current', label: 'Este pesaje', percent: current },
            { key: 'available', label: 'Disponible', percent: Math.max(100 - registered - current, 0) },
        ],
        remainingLbs,
        exceeds: exceedsWeight(usedLbs + netWeight, appliedRawLbs)
    };
}

export const productUsageSegmentTone = (segment: ProductGrnUsageSegment, exceeds: boolean): SegmentTone =>
    exceeds && segment.key === 'current' ? OVERFLOW_TONE : SEGMENT_TONES[segment.key];

export const toRecordGrnContext = (grnRecords: WeeklyPlanTaskGrnRecord[], record: WeeklyPlanTaskProductRecord): ProductGrnContext | null => {
    const grnRecord = grnRecords.find(item => item.id === record.weekly_plan_task_grn_record_id);
    return grnRecord ? toProductGrnContext(grnRecord, record.id) : null;
};

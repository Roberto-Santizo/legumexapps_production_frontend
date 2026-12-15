import { WeeklyPlanTaskProductRecordSchema } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";
import type { PerformanceRecordValues } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import type { RawMaterialItem } from "@/features/raw-materials/raw-materials";
import type { Recipient } from "@/features/recipients/recipients";
import type { z } from "zod";

export type WeeklyPlanTaskProductRecord = z.infer<typeof WeeklyPlanTaskProductRecordSchema>;

export type WeeklyPlanTaskProductRecordForm = {
    values: PerformanceRecordValues;
}

export type WeeklyPlanTaskProductRecordCreateForm = WeeklyPlanTaskProductRecordForm & {
    weekly_plan_task_grn_record_id: number;
}

export type ProductRecordsTotals = {
    gross_weight: number;
    net_weight: number;
}

export type WeeklyPlanTaskProductRecordsSummary = {
    count: number;
    totals: ProductRecordsTotals;
}

export type ProductNetWeightInput = {
    grossWeight: number | null;
    recipientId: number | null;
    recipientQty: number | null;
    recipientWeight: number | null;
}

export type ProductNetWeightEstimate = ProductNetWeightInput & {
    grossWeight: number;
    tare: number;
    netWeight: number;
}

export type ProductGrnContext = {
    appliedRawLbs: number | null;
    usedLbs: number;
}

export type ProductGrnUsageSegmentKey = 'registered' | 'current' | 'available';

export type ProductGrnUsageSegment = {
    key: ProductGrnUsageSegmentKey;
    label: string;
    percent: number;
}

export type ProductGrnUsage = {
    segments: ProductGrnUsageSegment[];
    remainingLbs: number;
    exceeds: boolean;
}

export type ProductRecordRuleContext = {
    recipients: Recipient[];
    grn: ProductGrnContext | null;
    hasNetWeightField: boolean;
}

export type ProductCaptureCatalog<T> = {
    items: T[];
    isLoading: boolean;
    allowed: boolean;
}

export type ProductCaptureCatalogs = {
    rawMaterials: ProductCaptureCatalog<RawMaterialItem>;
    recipients: ProductCaptureCatalog<Recipient>;
}

export type ProductCatalogOption = {
    id: number;
    label: string;
}

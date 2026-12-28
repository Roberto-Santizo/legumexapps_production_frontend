import { BarChartDatumSchema, FileResponseSchema } from '@/features/shared/shared';
import z, { type ZodSchema } from 'zod';

export type Option = {
    label: string;
    value: number | string;
};

export type FileForm = {
    file: File
}

export type DynamicFormValues = Record<string, number | string>;
export type FileResponse = z.infer<typeof FileResponseSchema>;
export type BarChartDatum = z.infer<typeof BarChartDatumSchema>;

export type ToastVariant = "success" | "error" | "warning" | "info" | "question";

export type ToastAction = {
    label: string;
    onClick: () => void;
};

export type ToastItem = {
    id: string;
    variant: ToastVariant;
    message: string;
    description?: string;
    action?: ToastAction;
    duration: number;
};


export type UseFiltersProps<T> = {
    schema: ZodSchema<T>;
    defaults: T;
}

export type UseUrlFiltersProps<T> = UseFiltersProps<T>;

export type FilterField<T> = {
    name: Extract<keyof T, string>;
    label: string;
    type: 'text' | 'number' | 'select';
    placeholder?: string;
    options?: Option[];
};

type Column<T> = {
    header: string;
    key: keyof T;
    width?: number;
};

export interface ExportExcelOptions<T> {
    fileName: string;
    sheetName: string;
    columns: Column<T>[];
    data: T[];
}
export type BulkUploadColumn = {
    header: string;
    description: string;
    optional?: boolean;
}

export type BulkUploadForm = {
    file: File | null;
}

export type Permission =
    | 'lines.view' | 'lines.manage'
    | 'positions.view' | 'positions.manage'
    | 'line-dependencies.view' | 'line-dependencies.manage'
    | 'capture-fields.view' | 'capture-fields.manage'
    | 'activities.view' | 'activities.manage'
    | 'clients.view' | 'clients.manage'
    | 'skus.view' | 'skus.manage'
    | 'sku-packing-materials.manage' | 'sku-raw-materials.manage'
    | 'performances.view' | 'performances.manage'
    | 'packing-materials.view' | 'packing-materials.manage'
    | 'raw-materials.view' | 'raw-materials.manage'
    | 'packing-material-transactions.view' | 'packing-material-transactions.manage'
    | 'timeouts.view' | 'timeouts.manage'
    | 'recipients.view' | 'recipients.manage'
    | 'biometric-queries.view'
    | 'weekly-plans.view' | 'weekly-plans.manage' | 'weekly-plans.update'
    | 'draft-weekly-plans.view' | 'draft-weekly-plans.manage' | 'draft-weekly-plans.confirm'
    | 'weekly-plan-tasks.view' | 'weekly-plan-tasks.manage' | 'weekly-plan-tasks.execute' | 'weekly-plan-tasks.production-control' | 'weekly-plan-tasks.update-status'
    | 'weekly-plan-task-grn-records.update'
    | 'weekly-plan-task-assistant.use'
    | 'dashboards.view';

export type PermissionRequirement = Permission | Permission[];

export type AccessRule = {
    permission?: PermissionRequirement;
    adminOnly?: boolean;
};

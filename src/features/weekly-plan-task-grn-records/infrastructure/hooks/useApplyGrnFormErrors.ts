import { useEffect } from "react";
import type { UseFormSetError } from "react-hook-form";
import type { PerformanceRecordFormErrors } from "@/features/weekly-plan-task-performance-records/weekly-plan-task-performance-records";
import type { GrnRecordForm } from "@/features/weekly-plan-task-grn-records/weekly-plan-task-grn-records";

export function useApplyGrnFormErrors(formErrors: PerformanceRecordFormErrors | null, setError: UseFormSetError<GrnRecordForm>) {
    useEffect(() => {
        Object.entries(formErrors?.byField ?? {}).forEach(([key, message]) => setError(key as keyof GrnRecordForm, { message }));
    }, [formErrors, setError]);
}

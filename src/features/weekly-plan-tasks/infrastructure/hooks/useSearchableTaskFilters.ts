import { useState } from "react";
import type { Option } from "@/features/shared/shared";
import { useWeeklyPlanTaskFilters } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

export function useSearchableTaskFilters(onFiltersChange?: () => void) {
    const { filters, setFilters, clearFilters } = useWeeklyPlanTaskFilters();
    const [selectedLine, setSelectedLine] = useState<Option | null>(null);
    const [selectedSku, setSelectedSku] = useState<Option | null>(null);

    const hasFilters = selectedLine !== null || selectedSku !== null || filters.status !== '';

    const handleLineChange = (option: Option | null) => {
        setSelectedLine(option);
        setFilters({ lineId: option ? String(option.value) : '' });
        onFiltersChange?.();
    }

    const handleSkuChange = (option: Option | null) => {
        setSelectedSku(option);
        setFilters({ skuCode: option ? String(option.value) : '' });
        onFiltersChange?.();
    }

    const handleStatusChange = (status: string) => {
        setFilters({ status });
        onFiltersChange?.();
    }

    const handleClearFilters = () => {
        setSelectedLine(null);
        setSelectedSku(null);
        clearFilters();
        onFiltersChange?.();
    }

    return { filters, selectedLine, selectedSku, hasFilters, handleLineChange, handleSkuChange, handleStatusChange, handleClearFilters };
}

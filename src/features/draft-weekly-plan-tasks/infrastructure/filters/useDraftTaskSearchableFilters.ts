import { useEffect, useState } from "react";
import type { Option } from "@/features/shared/shared";
import { useDraftWeeklyPlanTaskFilters } from "./useDraftWeeklyPlanTaskFilters";

export function useDraftTaskSearchableFilters() {
    const { filters, setFilters, clearFilters } = useDraftWeeklyPlanTaskFilters();
    const [selectedLine, setSelectedLine] = useState<Option | null>(null);
    const [selectedSku, setSelectedSku] = useState<Option | null>(null);
    const [destinationSearch, setDestinationSearch] = useState('');

    useEffect(() => {
        const timeout = setTimeout(() => {
            const destination = destinationSearch.trim();
            if (destination === filters.destination) return;
            setFilters({ destination });
        }, 400);

        return () => clearTimeout(timeout);
    }, [destinationSearch, filters.destination, setFilters]);

    const hasFilters = selectedLine !== null || selectedSku !== null || destinationSearch !== '';

    const handleLineChange = (option: Option | null) => {
        setSelectedLine(option);
        setFilters({ line: option ? String(option.value) : '' });
    }

    const handleSkuChange = (option: Option | null) => {
        setSelectedSku(option);
        setFilters({ sku: option ? String(option.value) : '' });
    }

    const handleClearFilters = () => {
        setSelectedLine(null);
        setSelectedSku(null);
        setDestinationSearch('');
        clearFilters();
    }

    return { filters, selectedLine, selectedSku, destinationSearch, setDestinationSearch, hasFilters, handleLineChange, handleSkuChange, handleClearFilters };
}

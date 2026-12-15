import { useQuery } from "@tanstack/react-query";
import { defaultRawMaterialFilters, rawMaterialProvider } from "@/features/raw-materials/raw-materials";
import { usePermissions } from "@/features/shared/shared";
import { trimmedRawMaterialsQueryKey } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

export const RAW_MATERIALS_PERMISSION = 'raw-materials.view';

export function useTrimmedRawMaterials(enabled = true) {
    const { hasPermission } = usePermissions();
    const allowed = hasPermission(RAW_MATERIALS_PERMISSION);

    const query = useQuery({
        queryKey: trimmedRawMaterialsQueryKey,
        queryFn: () => rawMaterialProvider.getRawMaterialItems('', '', { ...defaultRawMaterialFilters, is_trimmed: 'true' }),
        enabled: enabled && allowed,
        retry: false
    });

    return {
        rawMaterials: (query.data?.data ?? []).filter(item => item.is_trimmed),
        isLoading: query.isLoading,
        allowed
    };
}

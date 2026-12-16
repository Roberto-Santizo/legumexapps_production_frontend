import { useQuery } from "@tanstack/react-query";
import { defaultRawMaterialFilters, rawMaterialProvider, type RawMaterialItem } from "@/features/raw-materials/raw-materials";
import { usePermissions } from "@/features/shared/shared";
import { trimmedRawMaterialsQueryKey, type ProductCaptureCatalog } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

export const RAW_MATERIALS_PERMISSION = 'raw-materials.view';

export function useTrimmedRawMaterials(enabled = true): ProductCaptureCatalog<RawMaterialItem> {
    const { hasPermission } = usePermissions();
    const allowed = hasPermission(RAW_MATERIALS_PERMISSION);

    const query = useQuery({
        queryKey: trimmedRawMaterialsQueryKey,
        queryFn: () => rawMaterialProvider.getRawMaterialItems('', '', { ...defaultRawMaterialFilters, is_trimmed: 'true' }),
        enabled: enabled && allowed,
        retry: false
    });

    return {
        items: (query.data?.data ?? []).filter(item => item.is_trimmed),
        isLoading: query.isLoading,
        allowed
    };
}

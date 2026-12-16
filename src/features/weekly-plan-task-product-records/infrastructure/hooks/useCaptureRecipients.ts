import { useQuery } from "@tanstack/react-query";
import { defaultRecipientFilters, recipientProvider, type Recipient } from "@/features/recipients/recipients";
import { usePermissions } from "@/features/shared/shared";
import { captureRecipientsQueryKey, type ProductCaptureCatalog } from "@/features/weekly-plan-task-product-records/weekly-plan-task-product-records";

export const RECIPIENTS_PERMISSION = 'recipients.view';

export function useCaptureRecipients(enabled = true): ProductCaptureCatalog<Recipient> {
    const { hasPermission } = usePermissions();
    const allowed = hasPermission(RECIPIENTS_PERMISSION);

    const query = useQuery({
        queryKey: captureRecipientsQueryKey,
        queryFn: () => recipientProvider.getRecipients('', '', defaultRecipientFilters),
        enabled: enabled && allowed,
        retry: false
    });

    return {
        items: query.data?.data ?? [],
        isLoading: query.isLoading,
        allowed
    };
}

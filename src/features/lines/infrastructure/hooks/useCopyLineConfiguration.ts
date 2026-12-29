import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNotification } from "@/features/shared/shared";
import { invalidateLineActivityQueries } from "@/features/line-activities/line-activities";
import { invalidateLineFieldQueries } from "@/features/line-fields/line-fields";
import { copyLineConfigurationMessage, linesRepositoryProvider, type CopyLineConfigurationForm, type Line } from "@/features/lines/lines";

type Options = {
    line: Line;
    onSuccess?: () => void;
}

export function useCopyLineConfiguration({ line, onSuccess }: Options) {
    const notification = useNotification();
    const queryClient = useQueryClient();

    const { mutate, isPending } = useMutation({
        mutationFn: ({ source_line_id }: CopyLineConfigurationForm) =>
            linesRepositoryProvider.copyLineConfiguration({ source_line_id, target_line_id: line.id }),
        onSuccess: (response) => {
            notification.success(copyLineConfigurationMessage(response));
            invalidateLineFieldQueries(queryClient, line.code);
            invalidateLineActivityQueries(queryClient, line.code);
            onSuccess?.();
        },
        onError: (err) => notification.error(err.message)
    });

    return { copyConfiguration: mutate, isCopying: isPending };
}

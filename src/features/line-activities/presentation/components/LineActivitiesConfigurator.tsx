import { LineActivitiesEmptyState, LineActivitiesHeader, lineActivitiesProvider, lineActivitiesQueryKey, LineActivityRow, ModalAssignLineActivity, useRemoveLineActivity } from "@/features/line-activities/line-activities";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

type Props = {
    lineCode: string;
}

export function LineActivitiesConfigurator({ lineCode }: Props) {
    const [assign, setAssign] = useState(false);
    const { handleRemoveActivity, isRemoving } = useRemoveLineActivity(lineCode);

    const { data, isLoading, isError, error } = useQuery({
        queryKey: lineActivitiesQueryKey(lineCode),
        queryFn: () => lineActivitiesProvider.getLineActivities(lineCode),
        retry: false
    });

    const activities = data ?? [];

    return (
        <section className="overflow-hidden rounded-2xl border border-line bg-surface">
            <LineActivitiesHeader count={activities.length} onAdd={() => setAssign(true)} />

            {isLoading && (
                <div className="space-y-px">
                    {[0, 1, 2].map(index => (
                        <div key={index} className="flex animate-pulse gap-6 px-5 py-4 motion-reduce:animate-none">
                            <span className="h-2.5 flex-1 rounded-full bg-canvas" />
                            <span className="h-2.5 w-16 rounded-full bg-canvas" />
                        </div>
                    ))}
                </div>
            )}

            {isError && <p className="px-5 py-10 text-center text-sm text-ink-muted">{error.message}</p>}

            {data && activities.length === 0 && (
                <div className="p-5">
                    <LineActivitiesEmptyState onAdd={() => setAssign(true)} />
                </div>
            )}

            {activities.length > 0 && (
                <ul className="divide-y divide-line">
                    {activities.map(item => (
                        <LineActivityRow
                            key={item.id}
                            item={item}
                            busy={isRemoving}
                            onRemove={() => handleRemoveActivity(item)}
                        />
                    ))}
                </ul>
            )}

            <ModalAssignLineActivity open={assign} close={() => setAssign(false)} lineCode={lineCode} assigned={activities} />
        </section>
    )
}

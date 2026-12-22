import type { LineActivity } from "@/features/line-activities/line-activities";
import type { ActivitySlot } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

type ActivityId = number | null | undefined;

export const countByActivity = (activityIds: ActivityId[]): Map<number, number> =>
    activityIds.reduce<Map<number, number>>(
        (counts, id) => (id == null ? counts : counts.set(id, (counts.get(id) ?? 0) + 1)),
        new Map()
    );

export const buildActivitySlots = (activities: LineActivity[], activityIds: ActivityId[]): ActivitySlot[] => {
    const counts = countByActivity(activityIds);

    return activities.map((item) => ({
        id: item.id,
        activity: item.activity,
        unit: item.unit,
        used: counts.get(item.id) ?? 0,
    }));
};

export const formatSlotPeople = (used: number): string => {
    if (used === 0) return 'Sin personal';

    return `${used} ${used === 1 ? 'persona' : 'personas'}`;
};

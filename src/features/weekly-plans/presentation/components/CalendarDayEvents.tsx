import type { CalendarEventItem } from "@/features/weekly-plans/weekly-plans";

type Props = {
    events: CalendarEventItem[];
}

const MAX_VISIBLE_EVENTS = 2;

export function CalendarDayEvents({ events }: Props) {
    if (events.length === 0) return null;

    const hiddenCount = events.length - MAX_VISIBLE_EVENTS;

    return (
        <>
            <span
                aria-label={`${events.length} ${events.length === 1 ? 'tarea' : 'tareas'}`}
                className="mt-1 rounded-full bg-brand px-1.5 text-[11px] font-semibold leading-[18px] tabular-nums text-white sm:hidden"
            >
                {events.length}
            </span>

            <div className="mt-1 hidden w-full space-y-0.5 sm:block">
                {events.slice(0, MAX_VISIBLE_EVENTS).map((event, index) => (
                    <div
                        key={event.id ?? index}
                        title={event.title}
                        className="truncate rounded-md bg-brand px-1.5 py-0.5 text-[11px] text-white"
                    >
                        {event.title}
                    </div>
                ))}
                {hiddenCount > 0 && <div className="text-[11px] text-ink-subtle">+{hiddenCount} más</div>}
            </div>
        </>
    );
}

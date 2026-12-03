import { parseDateValue } from "@/features/shared/shared";

const WEEK_DAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

type Props = {
    dates: string[];
    today: string;
}

export function WeekDaysStrip({ dates, today }: Props) {
    return (
        <ol className="grid grid-cols-7 border-b border-line">
            {dates.map((date, index) => {
                const isToday = date === today;

                return (
                    <li key={date} className={`flex flex-col items-center gap-0.5 py-2 ${index > 0 ? 'border-l border-line' : ''} ${isToday ? 'bg-brand-soft' : ''}`}>
                        <span className={`text-[10.5px] font-semibold uppercase tracking-[0.08em] ${isToday ? 'text-brand-ink' : 'text-ink-subtle'}`}>{WEEK_DAYS[index]}</span>
                        <span className={`font-mono text-[13px] tabular-nums ${isToday ? 'font-semibold text-brand-ink' : 'text-ink-muted'}`}>{parseDateValue(date).getDate()}</span>
                    </li>
                );
            })}
        </ol>
    )
}

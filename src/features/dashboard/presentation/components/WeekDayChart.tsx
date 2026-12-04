import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { WEEK_DAY_BAR_COLOR, WeekDayTooltip, formatInteger, type WeekDayDatum } from "@/features/dashboard/dashboard";

type Props = {
    data: WeekDayDatum[];
};

const AXIS_TICK = { fill: 'var(--color-ink-subtle)', fontSize: 11 };

export function WeekDayChart({ data }: Props) {
    return (
        <div className="border-b border-line px-2 pb-4 pt-5">
            <p className="mb-3 px-4 text-xs font-medium uppercase tracking-[0.08em] text-ink-subtle">Cajas producidas por día</p>
            <div className="h-56">
                <ResponsiveContainer>
                    <BarChart data={data} margin={{ top: 4, right: 12, left: 4, bottom: 0 }}>
                        <CartesianGrid vertical={false} stroke="var(--color-line)" />
                        <XAxis
                            dataKey="label"
                            axisLine={{ stroke: 'var(--color-line-strong)' }}
                            tickLine={false}
                            tick={AXIS_TICK}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={AXIS_TICK}
                            width={56}
                            allowDecimals={false}
                            tickFormatter={value => formatInteger(Number(value))}
                        />
                        <Tooltip cursor={{ fill: 'var(--color-canvas)' }} content={props => <WeekDayTooltip {...props} />} />
                        <Bar dataKey="boxes" name="Cajas producidas" fill={WEEK_DAY_BAR_COLOR} radius={[3, 3, 0, 0]} maxBarSize={32} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

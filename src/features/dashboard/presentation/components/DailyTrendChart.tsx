import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { TREND_COLORS, TrendTooltip, formatInteger, type TrendChartDatum } from "@/features/dashboard/dashboard";

type Props = {
    data: TrendChartDatum[];
    unit: string;
};

const AXIS_TICK = { fill: 'var(--color-ink-subtle)', fontSize: 11 };

export function DailyTrendChart({ data, unit }: Props) {
    return (
        <div className="h-72 px-2 pb-4 pt-5">
            <ResponsiveContainer>
                <BarChart data={data} barGap={2} margin={{ top: 4, right: 12, left: 4, bottom: 0 }}>
                    <CartesianGrid vertical={false} stroke="var(--color-line)" />
                    <XAxis
                        dataKey="label"
                        axisLine={{ stroke: 'var(--color-line-strong)' }}
                        tickLine={false}
                        tick={AXIS_TICK}
                        interval="preserveStartEnd"
                        minTickGap={8}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={AXIS_TICK}
                        width={56}
                        tickFormatter={value => formatInteger(Number(value))}
                    />
                    <Tooltip
                        cursor={{ fill: 'var(--color-canvas)' }}
                        content={props => <TrendTooltip {...props} unit={unit} />}
                    />
                    <Bar dataKey="planned" name="Planificado" fill={TREND_COLORS.planned} radius={[3, 3, 0, 0]} maxBarSize={18} />
                    <Bar dataKey="produced" name="Registrado" fill={TREND_COLORS.produced} radius={[3, 3, 0, 0]} maxBarSize={18} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}

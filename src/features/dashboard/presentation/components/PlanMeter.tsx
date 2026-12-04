import { getOvershootClass, getPendingPattern, getPlanMeterGeometry, type PlanMeterTone } from "@/features/dashboard/dashboard";

type Props = {
    produced: number;
    planned: number;
    label: string;
    size?: 'sm' | 'lg';
    tone?: PlanMeterTone;
};

export function PlanMeter({ produced, planned, label, size = 'sm', tone = 'gain' }: Props) {
    const { planPosition, fillWidth, overshootWidth, hasPlan } = getPlanMeterGeometry(produced, planned);
    const trackHeight = size === 'lg' ? 'h-3.5' : 'h-2';
    const markerOffset = size === 'lg' ? '-inset-y-1.5' : '-inset-y-1';

    return (
        <div className={`relative w-full ${trackHeight}`} role="img" aria-label={label}>
            <div className="absolute inset-0 overflow-hidden rounded-full bg-canvas">
                <span
                    className="absolute inset-y-0 left-0"
                    style={{ width: `${planPosition}%`, backgroundImage: getPendingPattern(6) }}
                />
                <span
                    className="absolute inset-y-0 left-0 bg-brand motion-safe:transition-[width] motion-safe:duration-700 motion-safe:ease-out"
                    style={{ width: `${fillWidth}%` }}
                />
                <span
                    className={`absolute inset-y-0 motion-safe:transition-[width] motion-safe:duration-700 motion-safe:ease-out ${getOvershootClass(tone)}`}
                    style={{ left: `${planPosition}%`, width: `${overshootWidth}%` }}
                />
            </div>

            {hasPlan && (
                <span
                    className={`absolute ${markerOffset} w-0.5 -translate-x-1/2 rounded-full bg-ink`}
                    style={{ left: `${planPosition}%` }}
                    aria-hidden="true"
                />
            )}
        </div>
    );
}

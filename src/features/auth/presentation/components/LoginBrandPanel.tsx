import { formatLongDate, getIsoWeek, getProductionWeekDays, LoginBrandMark, LoginWeekStrip } from "@/features/auth/auth";

type Props = {
    today: Date;
};

export function LoginBrandPanel({ today }: Props) {
    const { week } = getIsoWeek(today);
    const days = getProductionWeekDays(today);

    return (
        <div className="flex flex-col gap-12 lg:gap-24">
            <LoginBrandMark />

            <div className="flex flex-col gap-4">
                <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
                    Iniciar sesión<br />en tu planta
                </h1>
                <p className="max-w-sm text-base text-canvas/70">
                    Ingresa con el usuario y la contraseña que te asignó administración.
                </p>
            </div>

            <div className="hidden max-w-sm flex-col gap-3 sm:flex">
                <p className="flex items-center gap-2 text-sm text-canvas/60">
                    <span>{formatLongDate(today)}</span>
                    <span aria-hidden="true" className="size-1 rounded-full bg-canvas/30" />
                    <span className="font-mono tabular-nums">Semana {`${week}`.padStart(2, '0')}</span>
                </p>
                <LoginWeekStrip days={days} />
            </div>
        </div>
    );
}

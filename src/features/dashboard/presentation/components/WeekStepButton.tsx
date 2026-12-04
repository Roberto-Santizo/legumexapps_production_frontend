import { ChevronLeft, ChevronRight } from "lucide-react";
import type { WeekStep } from "@/features/dashboard/dashboard";

type Props = {
    step: WeekStep;
    disabled: boolean;
    onClick: () => void;
};

export function WeekStepButton({ step, disabled, onClick }: Props) {
    const Icon = step === 'previous' ? ChevronLeft : ChevronRight;

    return (
        <button
            type="button"
            disabled={disabled}
            onClick={onClick}
            aria-label={step === 'previous' ? 'Semana anterior' : 'Semana siguiente'}
            className="rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-canvas hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
        >
            <Icon className="size-4" aria-hidden="true" />
        </button>
    );
}

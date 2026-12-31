import { Loader2Icon, type LucideIcon } from "lucide-react";

type Props = {
    icon: LucideIcon;
    title: string;
    description: string;
    caution?: boolean;
    isPending: boolean;
    disabled: boolean;
    onClick: () => void;
}

export function StaffShortcutButton({ icon: Icon, title, description, caution = false, isPending, disabled, onClick }: Props) {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled || isPending}
            aria-busy={isPending}
            className={`flex min-h-18 w-full cursor-pointer touch-manipulation items-center gap-3 rounded-xl border bg-surface px-3.5 py-2.5 text-left transition-colors active:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none ${caution ? 'border-amber-300' : 'border-line-strong'}`}
        >
            <span className={`flex size-11 shrink-0 items-center justify-center rounded-lg ${caution ? 'bg-amber-50 text-amber-700' : 'bg-brand-soft text-brand-ink'}`}>
                {isPending
                    ? <Loader2Icon className="size-5 animate-spin motion-reduce:animate-none" aria-hidden="true" />
                    : <Icon className="size-5" aria-hidden="true" />}
            </span>

            <span className="min-w-0">
                <span className="block text-sm font-semibold text-ink">{title}</span>
                <span className={`mt-0.5 block text-xs ${caution ? 'text-amber-800' : 'text-ink-muted'}`}>{description}</span>
            </span>
        </button>
    )
}

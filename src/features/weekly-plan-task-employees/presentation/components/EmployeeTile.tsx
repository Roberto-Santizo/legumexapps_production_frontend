import { useState, type DragEvent, type KeyboardEvent } from "react";
import { FingerprintIcon } from "lucide-react";
import { EmployeePhotoLightbox, useLongPress } from "@/features/shared/shared";
import { EmployeeTileMark, EmployeeTilePhoto, formatPosition, getEmployeeTileLabel, MISSING_PUNCH_LABEL } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

type Props = {
    name: string;
    code: string;
    position: string | null;
    hasTransaction?: boolean;
    tag?: string;
    selected?: boolean;
    pending?: boolean;
    showMark?: boolean;
    onPress?: () => void;
    onDragStart?: (event: DragEvent) => void;
    onDragEnd?: () => void;
}

const PRESS_KEYS = new Set(['Enter', ' ']);

export function EmployeeTile({ name, code, position, hasTransaction, tag, selected = false, pending = false, showMark = true, onPress, onDragStart, onDragEnd }: Props) {
    const [photoOpen, setPhotoOpen] = useState(false);
    const { isTouch, longPressHandlers } = useLongPress(() => setPhotoOpen(true));
    const interactive = onPress !== undefined && !pending;
    const draggable = interactive && !isTouch && onDragStart !== undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
        if (!PRESS_KEYS.has(event.key)) return;
        event.preventDefault();
        onPress?.();
    };

    return (
        <>
            <div
                {...longPressHandlers}
                role={interactive ? 'button' : undefined}
                tabIndex={interactive ? 0 : undefined}
                aria-pressed={interactive && showMark ? selected : undefined}
                aria-label={interactive ? getEmployeeTileLabel(name, code, hasTransaction) : undefined}
                draggable={draggable}
                onDragStart={draggable ? onDragStart : undefined}
                onDragEnd={draggable ? onDragEnd : undefined}
                onClick={interactive ? onPress : undefined}
                onKeyDown={interactive ? handleKeyDown : undefined}
                className={`flex h-full min-h-24 select-none items-center gap-3 rounded-xl border p-2.5 pr-3 transition-colors [-webkit-touch-callout:none] motion-reduce:transition-none ${selected ? 'border-brand bg-brand-soft ring-1 ring-brand' : 'border-line bg-surface'} ${interactive ? 'cursor-pointer touch-manipulation active:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand' : ''} ${pending ? 'opacity-60' : ''}`}
            >
                <EmployeeTilePhoto code={code} name={name} hasTransaction={hasTransaction} />

                <span className="min-w-0 flex-1">
                    <span className="line-clamp-2 text-[15px] font-semibold leading-snug text-ink">{name}</span>
                    <span className="mt-1 block break-words font-mono text-xs text-ink-muted">{code} · {formatPosition(position)}</span>

                    {hasTransaction === false && (
                        <span className="mt-1 flex items-center gap-1 text-xs font-medium text-red-700">
                            <FingerprintIcon className="size-3.5 shrink-0" aria-hidden="true" />
                            {MISSING_PUNCH_LABEL}
                        </span>
                    )}

                    {tag && <span className="mt-1 line-clamp-2 text-xs text-ink-muted">{tag}</span>}
                </span>

                {(pending || (interactive && showMark)) && <EmployeeTileMark selected={selected} pending={pending} />}
            </div>

            <EmployeePhotoLightbox
                open={photoOpen}
                onClose={() => setPhotoOpen(false)}
                code={code}
                name={name}
                detail={`${code} · ${formatPosition(position)}`}
            />
        </>
    )
}

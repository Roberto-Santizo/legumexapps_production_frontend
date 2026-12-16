import { LoaderCircleIcon, PencilIcon, Trash2Icon } from "lucide-react";

type Props = {
    label: string;
    isDeleting: boolean;
    onEdit: () => void;
    onDelete: () => void;
}

const ACTION_CLASS = 'flex size-9 cursor-pointer items-center justify-center rounded-lg text-ink-muted transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50';

export function GrnRecordOptionActions({ label, isDeleting, onEdit, onDelete }: Props) {
    return (
        <div className="flex flex-col items-center justify-center gap-1 border-l border-line px-1.5 py-2">
            <button
                type="button"
                onClick={onEdit}
                disabled={isDeleting}
                aria-label={`Editar ${label}`}
                title="Editar GRN"
                className={`${ACTION_CLASS} hover:bg-brand-soft hover:text-brand-ink`}
            >
                <PencilIcon className="size-4" aria-hidden="true" />
            </button>

            <button
                type="button"
                onClick={onDelete}
                disabled={isDeleting}
                aria-label={`Eliminar ${label}`}
                title="Eliminar GRN"
                className={`${ACTION_CLASS} hover:bg-[#a3402f]/10 hover:text-[#a3402f]`}
            >
                {isDeleting
                    ? <LoaderCircleIcon className="size-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
                    : <Trash2Icon className="size-4" aria-hidden="true" />}
            </button>
        </div>
    )
}

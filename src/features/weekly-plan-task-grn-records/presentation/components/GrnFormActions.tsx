import { CustomFilledButton } from "@/features/shared/shared";

type Props = {
    submitLabel: string;
    isPending: boolean;
    onCancel: () => void;
}

export function GrnFormActions({ submitLabel, isPending, onCancel }: Props) {
    return (
        <div className="flex flex-col-reverse gap-3 sm:flex-row">
            <button
                type="button"
                onClick={onCancel}
                className="cursor-pointer rounded-lg border border-line-strong px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:w-40"
            >
                Volver
            </button>
            <CustomFilledButton type="submit" label={submitLabel} disabled={isPending} className="flex-1" />
        </div>
    )
}

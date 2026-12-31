import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { XIcon } from "lucide-react";
import { EmployeePhoto } from "@/features/shared/shared";

type Props = {
    open: boolean;
    onClose: () => void;
    code: string;
    name: string;
    detail?: string;
}

export function EmployeePhotoLightbox({ open, onClose, code, name, detail }: Props) {
    return (
        <Dialog open={open} onClose={onClose} onContextMenu={(event) => event.preventDefault()} className="relative z-[70]">
            <DialogBackdrop
                transition
                className="fixed inset-0 bg-ink/85 backdrop-blur-sm motion-safe:transition-opacity motion-safe:duration-200 data-closed:opacity-0"
            />

            <div className="fixed inset-0 flex items-center justify-center p-4">
                <DialogPanel
                    transition
                    className="relative w-[min(100%,36rem,56dvh)] motion-safe:transition motion-safe:duration-200 motion-safe:ease-out data-closed:scale-95 data-closed:opacity-0"
                >
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Cerrar foto"
                        className="absolute right-2 top-2 z-10 flex size-12 cursor-pointer touch-manipulation items-center justify-center rounded-full bg-ink/70 text-surface transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-surface"
                    >
                        <XIcon className="size-6" />
                    </button>

                    <div className="overflow-hidden rounded-xl bg-surface shadow-2xl">
                        <EmployeePhoto code={code} name={name} className="aspect-[3/4] w-full" />

                        <div className="border-t border-line px-4 py-3">
                            <DialogTitle className="line-clamp-2 text-base font-semibold leading-snug text-ink">{name}</DialogTitle>
                            <p className="mt-0.5 font-mono text-xs text-ink-muted">{detail ?? code}</p>
                        </div>
                    </div>
                </DialogPanel>
            </div>
        </Dialog>
    )
}

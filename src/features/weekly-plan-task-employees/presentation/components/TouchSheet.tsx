import type { ReactNode } from "react";
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { XIcon } from "lucide-react";

type Props = {
    open: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
}

export function TouchSheet({ open, onClose, title, children }: Props) {
    return (
        <Dialog open={open} onClose={onClose} className="relative z-50">
            <DialogBackdrop transition className="fixed inset-0 bg-ink/50 transition-opacity duration-200 data-closed:opacity-0 motion-reduce:transition-none" />

            <div className="fixed inset-x-0 bottom-0 flex justify-center">
                <DialogPanel
                    transition
                    className="flex h-[88dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl bg-canvas shadow-2xl transition duration-200 ease-out data-closed:translate-y-full motion-reduce:transition-none"
                >
                    <header className="flex items-center justify-between gap-3 border-b border-line bg-surface py-2 pl-4 pr-2">
                        <DialogTitle className="line-clamp-2 text-lg font-semibold leading-snug text-ink">{title}</DialogTitle>

                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Cerrar"
                            className="flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-xl text-ink-muted active:bg-canvas focus-visible:outline-2 focus-visible:outline-brand"
                        >
                            <XIcon className="size-6" />
                        </button>
                    </header>

                    {children}
                </DialogPanel>
            </div>
        </Dialog>
    )
}

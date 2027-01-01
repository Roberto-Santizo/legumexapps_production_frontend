import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import { XIcon } from "lucide-react";
import { SidebarContent } from "./SidebarContent";

type Props = {
    open: boolean;
    onClose: () => void;
}

export function SidebarDrawer({ open, onClose }: Props) {
    return (
        <Dialog open={open} onClose={onClose} aria-label="Menú principal" className="relative z-50">
            <DialogBackdrop
                transition
                className="fixed inset-0 bg-ink/50 transition-opacity duration-200 ease-out data-closed:opacity-0 motion-reduce:transition-none"
            />

            <div className="fixed inset-0 flex">
                <DialogPanel
                    transition
                    className="relative flex h-dvh w-72 max-w-[85vw] flex-col overflow-hidden bg-surface shadow-2xl transition duration-200 ease-out data-closed:-translate-x-full motion-reduce:transition-none"
                >
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Cerrar menú"
                        className="absolute right-1.5 top-1.5 z-10 flex size-11 cursor-pointer touch-manipulation items-center justify-center rounded-lg text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
                    >
                        <XIcon className="size-5" />
                    </button>

                    <SidebarContent onNavigate={onClose} />
                </DialogPanel>
            </div>
        </Dialog>
    );
}

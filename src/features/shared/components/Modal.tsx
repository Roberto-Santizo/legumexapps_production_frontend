import { Dialog, Transition } from "@headlessui/react";
import { Fragment, type ReactNode } from "react";
import { XIcon } from "lucide-react";

type Props = {
  modal: boolean;
  closeModal: () => void;
  title: string;
  children: ReactNode;
  width?: string;
};

export function Modal({
  modal,
  closeModal,
  title,
  children,
  width = "sm:max-w-2xl",
}: Props) {
  return (
    <Transition appear show={modal} as={Fragment}>
      <Dialog
        as="div"
        className="relative z-50"
        onClose={closeModal}
      >
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-3 sm:p-4">

            <Transition.Child
              as={Fragment}
              enter="ease-out duration-200"
              enterFrom="opacity-0 scale-95 translate-y-2"
              enterTo="opacity-100 scale-100 translate-y-0"
              leave="ease-in duration-150"
              leaveFrom="opacity-100 scale-100 translate-y-0"
              leaveTo="opacity-0 scale-95 translate-y-2"
            >
              <Dialog.Panel className={`w-full ${width} transform overflow-hidden rounded-xl bg-surface shadow-[0_24px_48px_-12px_rgba(35,60,56,0.28)] ring-1 ring-line transition-all`}>
                <div className="flex items-center justify-between gap-4 px-4 pb-3 pt-4 sm:px-6 sm:pb-4 sm:pt-5">
                  <Dialog.Title className="text-[18px] font-semibold tracking-tight text-ink">{title}</Dialog.Title>
                  <button type="button" onClick={closeModal} aria-label="Cerrar" className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line text-ink-muted transition-colors hover:border-line-strong hover:bg-canvas hover:text-ink focus-visible:outline-2 focus-visible:outline-brand">
                    <XIcon className="size-[18px]" />
                  </button>
                </div>
                <div className="max-h-[78dvh] overflow-y-auto border-t border-line bg-canvas/50 p-4 sm:p-6">
                  {children}
                </div>
              </Dialog.Panel>
            </Transition.Child>

          </div>
        </div>
      </Dialog>
    </Transition>
  );
}

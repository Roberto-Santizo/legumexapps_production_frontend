import { Fragment } from "react";
import { Menu, Transition } from "@headlessui/react";
import { Bell, LogOut, PanelLeft } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/features/auth/auth";
import { getBreadcrumb } from "@/features/shared/shared";
import type { AppDispatch, RootState } from "@/config/config";
import { useQueryClient } from "@tanstack/react-query";
import { clearAssistantCache } from "@/features/weekly-plan-task-assistant/infrastructure/utils/assistantConversations";

type Props = {
    onToggleSidebar: () => void;
}

export function CustomHeader({ onToggleSidebar }: Props) {
    const { pathname } = useLocation();
    const user = useSelector((state: RootState) => state.auth.user);
    const dispatch = useDispatch<AppDispatch>();
    const queryClient = useQueryClient();

    const crumbs = getBreadcrumb(pathname);

    const onLogout = () => {
        clearAssistantCache(queryClient);
        dispatch(logout());
    }

    return (
        <header className="flex h-14 shrink-0 items-center gap-2 border-b border-line bg-surface px-4">
            <button
                type="button"
                onClick={onToggleSidebar}
                className="flex shrink-0 items-center justify-center rounded-md p-1.5 text-ink-muted transition-colors hover:bg-brand-soft hover:text-brand-ink"
            >
                <PanelLeft className="size-4" />
            </button>

            <nav className="flex min-w-0 items-center gap-1.5 text-[13px]">
                {crumbs.map((crumb, index) => (
                    <span key={crumb} className="flex items-center gap-1.5">
                        {index > 0 && <span className="text-ink-subtle">/</span>}
                        <span className={index === crumbs.length - 1 ? "font-medium text-ink" : "text-ink-subtle"}>
                            {crumb}
                        </span>
                    </span>
                ))}
            </nav>

            <div className="ml-auto flex shrink-0 items-center gap-1">
                <button
                    type="button"
                    className="flex items-center justify-center rounded-md p-1.5 text-ink-muted transition-colors hover:bg-brand-soft hover:text-brand-ink"
                >
                    <Bell className="size-4" />
                </button>

                {user && (
                    <Menu as="div" className="relative">
                        <Menu.Button className="flex size-8 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white ring-2 ring-brand-soft transition-colors hover:bg-brand-strong">
                            {user.name[0]}
                        </Menu.Button>

                        <Transition
                            as={Fragment}
                            enter="transition ease-out duration-100"
                            enterFrom="transform opacity-0 scale-95"
                            enterTo="transform opacity-100 scale-100"
                            leave="transition ease-in duration-75"
                            leaveFrom="transform opacity-100 scale-100"
                            leaveTo="transform opacity-0 scale-95"
                        >
                            <Menu.Items className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-xl border border-line bg-surface p-1 shadow-lg focus:outline-none">
                                <div className="px-3 py-2">
                                    <p className="truncate text-sm font-medium text-ink">
                                        {user.name}
                                    </p>
                                    <p className="truncate text-xs text-ink-muted">
                                        {user.role}
                                    </p>
                                </div>

                                <div className="my-1 h-px bg-line" />

                                <Menu.Item>
                                    {({ active }) => (
                                        <button
                                            type="button"
                                            onClick={onLogout}
                                            className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-[13px] text-ink transition-colors ${active ? "bg-brand-soft text-brand-ink" : ""
                                                }`}
                                        >
                                            <LogOut className="size-4 text-ink-muted" />
                                            Cerrar sesión
                                        </button>
                                    )}
                                </Menu.Item>
                            </Menu.Items>
                        </Transition>
                    </Menu>
                )}
            </div>
        </header>
    );
}

import { LogOut } from "lucide-react";
import { useLogout } from "@/features/shared/shared";

export function SidebarLogoutButton() {
    const onLogout = useLogout();

    return (
        <button
            type="button"
            onClick={onLogout}
            title="Cerrar sesión"
            aria-label="Cerrar sesión"
            className="flex size-9 shrink-0 items-center justify-center rounded-lg text-brand-ink/80 transition-colors hover:bg-surface hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
            <LogOut className="size-[18px]" />
        </button>
    );
}

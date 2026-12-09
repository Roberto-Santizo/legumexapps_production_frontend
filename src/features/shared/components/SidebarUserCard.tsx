import { useSelector } from "react-redux";
import type { RootState } from "@/config/config";
import { getInitials, SidebarLogoutButton } from "@/features/shared/shared";
import { getUserRoleLabel } from "@/features/users/users";

export function SidebarUserCard() {
    const user = useSelector((state: RootState) => state.auth.user);

    if (!user) return null;

    return (
        <div className="flex shrink-0 items-center gap-3 border-t border-line bg-brand-soft px-4 py-3.5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white ring-2 ring-surface">
                {getInitials(user.name)}
            </span>

            <div className="min-w-0 flex-1 leading-tight">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-brand-ink/80">Sesión activa</p>
                <p className="mt-0.5 truncate text-[14px] font-semibold text-brand-ink">{user.name}</p>
                <p className="truncate text-[12px] text-brand-ink/75">{getUserRoleLabel(user.role)}</p>
            </div>

            <SidebarLogoutButton />
        </div>
    );
}

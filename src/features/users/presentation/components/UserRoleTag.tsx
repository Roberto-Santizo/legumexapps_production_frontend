import { getUserRoleLabel, isAdminRole } from "@/features/users/users";
import { ShieldCheck, User } from "lucide-react";

type Props = {
    role: string;
}

export function UserRoleTag({ role }: Props) {
    const admin = isAdminRole(role);
    const Icon = admin ? ShieldCheck : User;
    const tone = admin
        ? 'bg-brand text-white ring-brand'
        : 'bg-canvas text-ink-muted ring-line-strong';

    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium tracking-wide ring-1 ring-inset whitespace-nowrap ${tone}`}>
            <Icon className="size-3.5" aria-hidden />
            {getUserRoleLabel(role)}
        </span>
    )
}

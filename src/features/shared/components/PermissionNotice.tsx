import { LockIcon } from "lucide-react";
import type { PermissionRequirement } from "@/features/shared/domain/types/types";
import { toPermissionList } from "@/features/shared/infrastructure/utils/permissions";

type Props = {
    permission: PermissionRequirement;
    message?: string;
};

export function PermissionNotice({ permission, message = 'No tienes permiso para consultar esta lista.' }: Props) {
    const required = toPermissionList(permission);

    return (
        <p className="flex flex-wrap items-center gap-1.5 text-xs text-ink-muted">
            <LockIcon className="size-3.5 shrink-0 text-ink-subtle" aria-hidden="true" />
            <span>{message}</span>
            {required.map(item => (
                <span key={item} className="rounded border border-line bg-canvas px-1.5 py-px font-mono text-[11px] text-ink-muted">
                    {item}
                </span>
            ))}
        </p>
    );
}

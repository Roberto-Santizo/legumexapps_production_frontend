import type { UserPermission } from "@/features/user-permissions/user-permissions";
import { KeyRound, XIcon } from "lucide-react";

type Props = {
    userPermission: UserPermission;
    onRemove: (userPermission: UserPermission) => void;
    disabled: boolean;
}

export function UserPermissionRow({ userPermission, onRemove, disabled }: Props) {
    return (
        <li className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-canvas/60">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-line bg-canvas text-ink-muted">
                <KeyRound className="size-4" aria-hidden />
            </span>

            <span className="min-w-0 flex-1 truncate font-mono text-sm text-ink" title={userPermission.permission}>
                {userPermission.permission}
            </span>

            <button
                type="button"
                onClick={() => onRemove(userPermission)}
                disabled={disabled}
                aria-label={`Quitar permiso ${userPermission.permission}`}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:bg-red-50 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            >
                <XIcon className="size-3.5" aria-hidden />
                Quitar
            </button>
        </li>
    )
}

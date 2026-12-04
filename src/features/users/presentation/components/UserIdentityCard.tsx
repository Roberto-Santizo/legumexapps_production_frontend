import { InformationField } from "@/features/shared/shared";
import { UserRoleTag, getUserInitials, getUserRoleLabel, type User } from "@/features/users/users";

type Props = {
    user: User;
}

export function UserIdentityCard({ user }: Props) {
    return (
        <aside className="rounded-2xl border border-line bg-surface p-5 lg:sticky lg:top-6">
            <div className="flex items-center gap-4">
                <span
                    className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-brand font-mono text-lg font-semibold tracking-wider text-white"
                    aria-hidden
                >
                    {getUserInitials(user.name)}
                </span>

                <div className="min-w-0">
                    <p className="truncate text-lg font-semibold text-ink" title={user.name}>{user.name}</p>
                    <p className="truncate font-mono text-sm text-ink-muted">@{user.username}</p>
                </div>
            </div>

            <div className="mt-4">
                <UserRoleTag role={user.role} />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4 border-t border-line pt-4">
                <InformationField label="Usuario" value={user.username} mono />
                <InformationField label="Rol" value={getUserRoleLabel(user.role)} />
            </div>
        </aside>
    )
}

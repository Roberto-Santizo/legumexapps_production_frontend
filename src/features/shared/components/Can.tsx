import type { ReactNode } from "react";
import type { AccessRule } from "@/features/shared/domain/types/types";
import { usePermissions } from "@/features/shared/hooks/usePermission";

type Props = AccessRule & {
    children: ReactNode;
    fallback?: ReactNode;
};

export function Can({ permission, adminOnly, children, fallback = null }: Props) {
    const { canAccess } = usePermissions();

    if (!canAccess({ permission, adminOnly })) return <>{fallback}</>;

    return <>{children}</>;
}

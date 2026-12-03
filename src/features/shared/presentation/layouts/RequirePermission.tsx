import { Outlet } from "react-router-dom";
import type { AccessRule } from "@/features/shared/domain/types/types";
import { usePermissions } from "@/features/shared/hooks/usePermission";
import { Forbidden } from "@/features/shared/presentation/screens/Forbidden";

type Props = AccessRule;

export function RequirePermission({ permission, adminOnly }: Props) {
    const { canAccess } = usePermissions();

    if (!canAccess({ permission, adminOnly })) {
        return <Forbidden permission={permission} adminOnly={adminOnly} />;
    }

    return <Outlet />;
}

import { CustomSideBar, DESKTOP_QUERY, MobileNavigation, useMediaQuery } from "@/features/shared/shared";
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "@/config/config";

type Props = {
    focused?: boolean;
}

export function ProtectedLayout({ focused = false }: Props) {
    const isSignedIn = useSelector((state: RootState) => state.auth.isSignedIn);
    const isDesktop = useMediaQuery(DESKTOP_QUERY);

    if (!isSignedIn) {
        return <Navigate to={'/login'} replace />
    }

    if (focused) {
        return (
            <main className="h-dvh overflow-y-auto bg-canvas text-ink">
                <div className="p-4">
                    <Outlet />
                </div>
            </main>
        );
    }

    return (
        <div className="flex h-dvh overflow-hidden bg-canvas text-ink">
            {isDesktop && <CustomSideBar />}

            <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
                {!isDesktop && <MobileNavigation />}

                <main className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 lg:px-8 lg:py-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

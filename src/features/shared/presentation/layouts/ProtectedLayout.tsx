import { useState } from "react";
import { CustomSideBar } from "@/features/shared/shared";
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "@/config/config";

type Props = {
    focused?: boolean;
}

export function ProtectedLayout({ focused = false }: Props) {
    const isSignedIn = useSelector((state: RootState) => state.auth.isSignedIn);
    const [collapsed ] = useState(false);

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
        <div className="flex h-screen overflow-hidden bg-canvas text-ink">
            <CustomSideBar collapsed={collapsed} />

            <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
                <main className="flex-1 overflow-y-auto px-8 py-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

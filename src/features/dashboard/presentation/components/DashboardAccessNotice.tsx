import { PermissionNotice } from "@/features/shared/shared";
import { DASHBOARD_PERMISSION } from "@/features/dashboard/dashboard";

export function DashboardAccessNotice() {
    return (
        <section className="rounded-2xl border border-line bg-surface px-6 py-10 text-center">
            <h2 className="text-[15px] font-semibold text-ink">Indicadores de operación no disponibles</h2>
            <p className="mx-auto mt-1 max-w-md text-sm text-ink-muted">
                Pide a un administrador que te asigne el permiso para ver el avance de producción.
            </p>
            <div className="mt-4 flex justify-center">
                <PermissionNotice permission={DASHBOARD_PERMISSION} message="Permiso requerido:" />
            </div>
        </section>
    );
}

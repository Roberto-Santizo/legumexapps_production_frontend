import { LockKeyhole } from "lucide-react";

export function UserPermissionsEmptyState() {
    return (
        <div className="flex flex-col items-center justify-center gap-2 px-6 py-12 text-center">
            <LockKeyhole className="size-6 text-ink-subtle" aria-hidden />
            <p className="text-sm font-medium text-ink">Este usuario aún no tiene permisos</p>
            <p className="max-w-xs text-sm text-ink-muted">
                Agrega el primero desde el selector de arriba para darle acceso a los módulos que necesita.
            </p>
        </div>
    )
}

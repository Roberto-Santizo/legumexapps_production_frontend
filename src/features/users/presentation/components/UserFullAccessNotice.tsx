import { ShieldCheck } from "lucide-react";

export function UserFullAccessNotice() {
    return (
        <section className="overflow-hidden rounded-2xl border border-line bg-surface">
            <header className="border-b border-line px-5 py-4">
                <h2 className="text-base font-semibold text-ink">Permisos</h2>
                <p className="mt-0.5 text-sm text-ink-muted">Define a qué módulos puede acceder este usuario</p>
            </header>

            <div className="flex items-start gap-4 px-5 py-6">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                    <ShieldCheck className="size-5" aria-hidden />
                </span>

                <div className="space-y-1">
                    <p className="text-sm font-semibold text-ink">Acceso total</p>
                    <p className="max-w-prose text-sm text-ink-muted">
                        Los administradores tienen todos los permisos del sistema, por eso no se les asignan permisos individuales.
                        Para limitar su acceso, cambia su rol a Usuario y asígnale solo los permisos que necesita.
                    </p>
                </div>
            </div>
        </section>
    )
}

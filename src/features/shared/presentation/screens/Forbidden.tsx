import { Link } from "react-router-dom";
import { ArrowLeft, Lock } from "lucide-react";
import type { AccessRule } from "@/features/shared/domain/types/types";
import { toPermissionList } from "@/features/shared/infrastructure/utils/permissions";

type Props = AccessRule;

export function Forbidden({ permission, adminOnly }: Props) {
    const required = permission ? toPermissionList(permission) : [];

    return (
        <section className="flex min-h-[60vh] items-center justify-center">
            <div className="w-full max-w-md text-center">
                <div className="mx-auto flex size-12 items-center justify-center rounded-xl border border-line bg-canvas text-ink-muted">
                    <Lock className="size-5" />
                </div>

                <h1 className="mt-6 text-lg font-semibold tracking-tight text-ink">
                    No tienes acceso a esta sección
                </h1>

                <p className="mt-2 text-sm leading-6 text-ink-muted">
                    {adminOnly
                        ? "Solo un administrador puede entrar aquí."
                        : "Tu usuario no tiene el permiso que exige esta pantalla. Pide a un administrador que te lo asigne."}
                </p>

                {required.length > 0 && (
                    <div className="mt-5 flex flex-wrap justify-center gap-1.5">
                        {required.map(item => (
                            <span
                                key={item}
                                className="rounded-md border border-line bg-canvas px-2 py-0.5 font-mono text-xs text-ink-muted"
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                )}

                <Link
                    to="/dashboard"
                    className="mt-8 inline-flex items-center gap-2 rounded-lg border border-line-strong px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-black/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                    <ArrowLeft className="size-4" />
                    Ir al dashboard
                </Link>
            </div>
        </section>
    );
}

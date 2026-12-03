import { Can } from "@/features/shared/shared";
import { PackageOpen, PlusIcon } from "lucide-react";
import { Link } from "react-router-dom";

export function ClientSkusEmptyState() {
    return (
        <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-line px-6 py-10 text-center">
            <PackageOpen className="size-8 text-ink-subtle" aria-hidden="true" />
            <div className="space-y-1">
                <p className="text-[14px] font-medium text-ink">Este cliente no tiene SKUs registrados</p>
                <p className="text-[13px] text-ink-muted">Crea un SKU y asígnalo a este cliente para verlo aquí.</p>
            </div>
            <Can permission="skus.manage">
                <Link
                    to="/skus/crear"
                    className="inline-flex h-9 items-center gap-2 rounded-lg border border-line bg-surface px-3.5 text-[13px] font-medium text-ink transition-colors hover:border-line-strong hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                    <PlusIcon className="size-4 text-ink-muted" />
                    Crear SKU
                </Link>
            </Can>
        </div>
    )
}

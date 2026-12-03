import { Can, DetailRow } from "@/features/shared/shared";
import type { Sku } from "@/features/skus/skus";
import { Boxes, Building2, Layers, PencilLine } from "lucide-react";
import { Link } from "react-router-dom";

type Props = {
    sku: Sku;
}

export function SkuInfoCard({ sku }: Props) {
    return (
        <aside className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface lg:sticky lg:top-0 lg:h-[calc(100dvh-3rem)]">
            <div className="space-y-2 bg-brand px-5 pb-5 pt-4">
                <p className="font-mono text-[12px] font-semibold tracking-wide text-white/80">{sku.code}</p>
                <h1 className="text-[20px] font-semibold leading-snug tracking-tight text-white [text-wrap:balance]">{sku.product_name}</h1>
            </div>

            <dl className="divide-y divide-line px-5 text-[13px]">
                <DetailRow icon={<Building2 />} label="Cliente" value={sku.client} />
                <DetailRow icon={<Layers />} label="Presentación" value={sku.presentation} mono />
                <DetailRow icon={<Boxes />} label="Cajas por tarima" value={sku.boxes_per_pallet} mono />
            </dl>

            <Can permission="skus.manage">
                <div className="mt-auto border-t border-line bg-canvas/60 p-4">
                    <Link
                        to={`/skus/${sku.code}/editar`}
                        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-line bg-surface text-[13px] font-medium text-ink transition-colors hover:border-line-strong hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&_svg]:text-ink-muted"
                    >
                        <PencilLine className="size-4" />
                        Editar SKU
                    </Link>
                </div>
            </Can>
        </aside>
    )
}

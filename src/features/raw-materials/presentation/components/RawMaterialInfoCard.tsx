import { Can, DetailRow } from "@/features/shared/shared";
import { rawMaterialTrimmedLabel, type RawMaterialItem } from "@/features/raw-materials/raw-materials";
import { Hash, Package, PencilLine, Scissors } from "lucide-react";
import { Link } from "react-router-dom";

type Props = {
    item: RawMaterialItem;
}

export function RawMaterialInfoCard({ item }: Props) {
    return (
    <aside className="flex max-w-sm flex-col overflow-hidden rounded-xl border border-line bg-surface">
        <div className="space-y-2 bg-brand px-5 pb-5 pt-4">
            <p className="font-mono text-[12px] font-semibold tracking-wide text-white/80">{item.code}</p>
            <h1 className="text-[20px] font-semibold leading-snug tracking-tight text-white [text-wrap:balance]">{item.product_name}</h1>
        </div>
        <dl className="divide-y divide-line px-5 text-[13px]">
            <DetailRow icon={<Hash />} label="Código" value={item.code} mono />
            <DetailRow icon={<Package />} label="Producto" value={item.product_name} />
            <DetailRow icon={<Scissors />} label="Recortada" value={rawMaterialTrimmedLabel(item.is_trimmed)} />
        </dl>
        <Can permission="raw-materials.manage">
            <div className="border-t border-line bg-canvas/60 p-4">
                <Link to={`/items-materia-prima/${item.code}/editar`} className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-line bg-surface px-3.5 text-[13px] font-medium text-ink transition-colors hover:border-line-strong hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&_svg]:text-ink-muted w-full">
                    <PencilLine className="size-4" />
                    Editar
                </Link>
            </div>
        </Can>
    </aside>
    )
}

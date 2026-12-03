import { Can, DetailRow, StatusTag } from "@/features/shared/shared";
import type { PackingMaterialItem } from "@/features/packing-materials/packing-materials";
import { Hash, PencilLine, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

type Props = {
    item: PackingMaterialItem;
}

export function PackingMaterialInfoCard({ item }: Props) {
    return (
        <aside className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface lg:sticky lg:top-0">
            <div className="space-y-2 bg-brand px-5 pb-5 pt-4">
                <p className="font-mono text-[12px] font-semibold tracking-wide text-white/80">{item.code}</p>
                <h1 className="text-[20px] font-semibold leading-snug tracking-tight text-white [text-wrap:balance]">{item.name}</h1>
            </div>

            <dl className="divide-y divide-line px-5 text-[13px]">
                <DetailRow icon={<Hash />} label="Código" value={item.code} mono />
                <DetailRow icon={<ShieldCheck />} label="Estado" value={<StatusTag flag={!item.blocked} />} />
            </dl>

            <Can permission="packing-materials.manage">
                <div className="border-t border-line bg-canvas/60 p-4">
                    <Link
                        to={`/items-material-empaque/${item.code}/editar`}
                        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-line bg-surface text-[13px] font-medium text-ink transition-colors hover:border-line-strong hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&_svg]:text-ink-muted"
                    >
                        <PencilLine className="size-4" />
                        Editar
                    </Link>
                </div>
            </Can>
        </aside>
    )
}

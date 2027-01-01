import { Loading } from "@/features/shared/shared";
import { PackingMaterialInfoCard, packingMaterialProvider } from "@/features/packing-materials/packing-materials";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

export function ShowPackingMaterial() {
    const { id } = useParams();

    const { data, isLoading } = useQuery({
        queryKey: ['getPackingMaterialItemByCode', id],
        queryFn: () => packingMaterialProvider.getPackingMaterialItemByCode(id!)
    });

    if (isLoading) return <Loading />
    if (data) return (
        <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:items-start">
            <PackingMaterialInfoCard item={data} />

            <section className="min-w-0 rounded-xl border border-line bg-surface p-4 sm:p-6">
                <h2 className="text-[13px] font-semibold text-ink">Descripción</h2>
                <p className="mt-2 max-w-[70ch] text-[14px] leading-relaxed text-ink-muted">
                    {data.description || <span className="text-ink-subtle">Sin descripción</span>}
                </p>
            </section>
        </div>
    )
}

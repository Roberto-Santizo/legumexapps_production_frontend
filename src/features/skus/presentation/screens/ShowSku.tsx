import { Loading } from "@/features/shared/shared";
import { ItemsBySku } from "@/features/sku-packing-materials/sku-packing-materials";
import { RawMaterialsBySku } from "@/features/skus-raw-materials/skus-raw-materials";
import { SkuInfoCard, skuProvider } from "@/features/skus/skus";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

export function ShowSku() {
    const { id } = useParams();

    const { data, isLoading } = useQuery({
        queryKey: ['getSkuByCode', id],
        queryFn: () => skuProvider.getSkuByCode(id!)
    });

    if (isLoading) return <Loading />
    if (data) return (
        <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:items-start">
            <SkuInfoCard sku={data} />

            <div className="min-w-0 space-y-10">
                <ItemsBySku />
                <RawMaterialsBySku />
            </div>
        </div>
    )
}

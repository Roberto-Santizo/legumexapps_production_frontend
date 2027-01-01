import { buildClientSkuFilters, ClientSkusEmptyState, ClientSkusTable, type Client } from "@/features/clients/clients";
import { LoadingData, Pagination, PermissionNotice, usePagination, usePermissions } from "@/features/shared/shared";
import { skuProvider } from "@/features/skus/skus";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";

type Props = {
    client: Client;
}

export function ClientSkusPanel({ client }: Props) {
    const { hasPermission } = usePermissions();
    const canViewSkus = hasPermission('skus.view');
    const [searchParams, setSearchParams] = useSearchParams();
    const { page, rowsPerPage } = usePagination(searchParams);
    const filters = buildClientSkuFilters(client);

    const { data, isLoading, error } = useQuery({
        queryKey: ['getSkus', page + 1, rowsPerPage, filters],
        queryFn: () => skuProvider.getSkus(`${rowsPerPage}`, `${page + 1}`, filters),
        enabled: canViewSkus
    });

    return (
        <section className="min-w-0 space-y-4 rounded-xl border border-line bg-surface p-4 sm:p-6">
            <header className="flex items-baseline justify-between gap-3">
                <h2 className="text-[13px] font-semibold text-ink">SKUs del cliente</h2>
                {data && <span className="text-[12px] text-ink-subtle">{data.total ?? data.data.length} registrados</span>}
            </header>

            {!canViewSkus && <PermissionNotice permission="skus.view" />}
            {canViewSkus && isLoading && <LoadingData />}
            {error && <p className="text-[13px] text-red-600">{error.message}</p>}
            {data && data.data.length === 0 && <ClientSkusEmptyState />}
            {data && data.data.length > 0 && (
                <>
                    <ClientSkusTable skus={data.data} />
                    <Pagination
                        count={data.total!}
                        page={page}
                        rowsPerPage={rowsPerPage}
                        setSearchParams={setSearchParams}
                    />
                </>
            )}
        </section>
    )
}

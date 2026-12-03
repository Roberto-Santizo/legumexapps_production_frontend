import { Loading } from "@/features/shared/shared";
import { ClientInfoCard, ClientSkusPanel, clientProvider } from "@/features/clients/clients";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

export function ShowClient() {
    const { id } = useParams();

    const { data, isLoading } = useQuery({
        queryKey: ['getClientById', id],
        queryFn: () => clientProvider.getClientById(id!)
    });

    if (isLoading) return <Loading />
    if (data) return (
        <div className="grid items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
            <ClientInfoCard client={data} />
            <ClientSkusPanel client={data} />
        </div>
    )
}

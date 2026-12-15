import { Loading } from "@/features/shared/shared";
import { RecipientInfoCard, recipientProvider } from "@/features/recipients/recipients";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

export function ShowRecipient() {
    const { id } = useParams();

    const { data, isLoading } = useQuery({
        queryKey: ['getRecipientById', id],
        queryFn: () => recipientProvider.getRecipientById(id!)
    });

    if (isLoading) return <Loading />
    if (data) return (
        <RecipientInfoCard recipient={data} />
    )
}

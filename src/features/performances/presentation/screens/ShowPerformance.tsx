import { ErrorComponent, Loading } from "@/features/shared/shared";
import { PerformanceHeader, usePerformanceById } from "@/features/performances/performances";
import { useParams } from "react-router-dom";

export function ShowPerformance() {
    const { id } = useParams();
    const { data, isLoading, isError, error } = usePerformanceById(id ?? '');

    if (isLoading) return <Loading />
    if (isError) return <ErrorComponent message={error.message} />
    if (data) return <PerformanceHeader performance={data} />
}

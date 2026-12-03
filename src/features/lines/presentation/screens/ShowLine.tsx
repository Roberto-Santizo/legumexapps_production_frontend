import { ErrorComponent, Loading } from "@/features/shared/shared";
import { LineDependenciesByLine } from "@/features/line-dependencies/line-dependencies";
import { LineFieldsConfigurator } from "@/features/line-fields/line-fields";
import { hasLineSectionTab, LineHeader, LineSectionTabs, linesRepositoryProvider, useLineSectionTab } from "@/features/lines/lines";
import { LinePerformances } from "@/features/performances/performances";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

export function ShowLine() {
    const { id } = useParams();
    const { tabs, tab, changeTab } = useLineSectionTab();

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['getLineByCode', id],
        queryFn: () => linesRepositoryProvider.getLineByCode(id!),
        retry: false
    });

    if (isLoading) return <Loading />
    if (isError) return <ErrorComponent message={error.message} />
    if (data) {

        return (
            <div className="space-y-6">
                <LineHeader line={data} />

                <LineSectionTabs tabs={tabs} value={tab} onChange={changeTab} />

                <div role="tabpanel">
                    {hasLineSectionTab(tabs, 'fields') && (
                        <div className={tab === 'fields' ? '' : 'hidden'}><LineFieldsConfigurator lineCode={data.code} captureType={data.capture_type} /></div>
                    )}
                    {hasLineSectionTab(tabs, 'configurations') && (
                        <div className={tab === 'configurations' ? '' : 'hidden'}><LinePerformances lineCode={data.code} /></div>
                    )}
                    {hasLineSectionTab(tabs, 'dependencies') && (
                        <div className={tab === 'dependencies' ? '' : 'hidden'}><LineDependenciesByLine id={data.id} /></div>
                    )}
                </div>
            </div>
        )
    }
}

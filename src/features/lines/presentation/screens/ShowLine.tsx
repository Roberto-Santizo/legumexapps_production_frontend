import { ErrorComponent, Loading } from "@/features/shared/shared";
import { LineActivitiesConfigurator } from "@/features/line-activities/line-activities";
import { LineDependenciesByLine } from "@/features/line-dependencies/line-dependencies";
import { LineFieldsConfigurator } from "@/features/line-fields/line-fields";
import { CopyLineConfigurationAction, hasLineSectionTab, LineHeader, LineSectionTabs, linesRepositoryProvider, useLineSectionTab } from "@/features/lines/lines";
import { LinePerformances } from "@/features/performances/performances";
import { PositionsByLine } from "@/features/positions/positions";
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

                <LineSectionTabs tabs={tabs} value={tab} onChange={changeTab} action={<CopyLineConfigurationAction line={data} />} />

                <div role="tabpanel">
                    {hasLineSectionTab(tabs, 'fields') && (
                        <div className={tab === 'fields' ? '' : 'hidden'}><LineFieldsConfigurator lineCode={data.code} captureType={data.capture_type} /></div>
                    )}
                    {hasLineSectionTab(tabs, 'activities') && (
                        <div className={tab === 'activities' ? '' : 'hidden'}><LineActivitiesConfigurator lineCode={data.code} /></div>
                    )}
                    {hasLineSectionTab(tabs, 'positions') && (
                        <div className={tab === 'positions' ? '' : 'hidden'}><PositionsByLine lineId={data.id} lineCode={data.code} /></div>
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

import { EmployeeSearchField, SegmentedTabs, type StaffBoardTab } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

type Props = {
    tab: StaffBoardTab;
    onTabChange: (tab: StaffBoardTab) => void;
    showPool: boolean;
    poolTitle: string;
    poolCount: number;
    placedCount: number;
    query: string;
    onQueryChange: (query: string) => void;
}

export function BoardToolbar({ tab, onTabChange, showPool, poolTitle, poolCount, placedCount, query, onQueryChange }: Props) {
    return (
        <div className="sticky top-0 z-20 -mx-4 grid gap-2 bg-canvas px-4 py-2 md:auto-cols-fr md:grid-flow-col md:items-center">
            {showPool && (
                <SegmentedTabs
                    label="Vista del personal"
                    options={[
                        { id: 'pool', label: poolTitle, count: poolCount },
                        { id: 'activities', label: 'En actividades', count: placedCount },
                    ]}
                    value={tab}
                    onChange={onTabChange}
                />
            )}

            <EmployeeSearchField value={query} onChange={onQueryChange} label="Buscar personal de la tarea" />
        </div>
    )
}

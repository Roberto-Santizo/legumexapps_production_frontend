import { MotionConfig } from "framer-motion";
import { ErrorComponent, FadeSwitch, Loading, usePermissions } from "@/features/shared/shared";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { AssignPersonelHeader, TaskBackButton, weeklyPlanTaskProvider } from "@/features/weekly-plan-tasks/weekly-plan-tasks";
import { useLineByCode } from "@/features/lines/lines";
import { getStaffMode, hasTaskPositions, WeeklyPlanTaskEmployeesConfirm, WeeklyPlanTaskEmployeesRoster, WeeklyPlanTaskStaffHeader } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

export function WeeklyPlanTaskAssignPersonel() {
  const { id } = useParams();
  const { hasPermission } = usePermissions();
  const canExecute = hasPermission('weekly-plan-tasks.execute');

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['getWeeklyPlanTaskById', id],
    queryFn: () => weeklyPlanTaskProvider.getWeeklyPlanTaskById(id!),
    retry: false
  });

  const lineQuery = useLineByCode(data?.line_code ?? '', Boolean(data));

  if (isLoading || lineQuery.isLoading) return <Loading />
  if (isError) return (
    <>
      <TaskBackButton fallback="/planes-semanales" />
      <ErrorComponent message={error.message} />
    </>
  )
  if (data) {
    const mode = getStaffMode(data.status);
    const isWildcard = lineQuery.data?.is_wildcard ?? false;
    const showCandidates = !isWildcard && hasTaskPositions(data.positions);

    return (
      <MotionConfig reducedMotion="user">
        <div className="space-y-4">
          <AssignPersonelHeader task={data} />

          <FadeSwitch switchKey={mode} className="space-y-4">
            <WeeklyPlanTaskStaffHeader status={data.status} />

            {mode === 'confirm'
              ? <WeeklyPlanTaskEmployeesConfirm taskId={id!} lineCode={data.line_code} showCandidates={showCandidates} canConfirmByPosition={showCandidates && canExecute} allowUnassigned={isWildcard} />
              : <WeeklyPlanTaskEmployeesRoster taskId={id!} lineCode={data.line_code} editable={mode === 'edit' && canExecute} />}
          </FadeSwitch>
        </div>
      </MotionConfig>
    )
  }
}

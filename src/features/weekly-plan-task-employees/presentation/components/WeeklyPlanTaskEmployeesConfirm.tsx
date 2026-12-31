import { useQuery } from "@tanstack/react-query";
import { useNotification } from "@/features/shared/shared";
import { biometricQueryProvider } from "@/features/biometric-queries/biometric-queries";
import { buildActivitySlots, buildConfirmBoardCards, buildConfirmBody, ConfirmByPositionPanel, ConfirmSummaryBar, getCardOwnerId, getConfirmBlockReason, getConfirmQuestion, getConfirmSummary, getDiscardQuestion, getPreviousConfigurationQuestion, getRemovedCandidates, getSelectedActivityIds, getTakenEmployeeIds, LoadPreviousConfigurationPanel, RemovedCandidatesList, REPLACEMENT_LINE_CODE, StaffActivityBoard, taskAvailableEmployeesQueryKey, TaskEmployeeErrorList, toEmployeeOptions, UnavailableEmployeesAlert, useCandidateRows, useConfirmTaskEmployees, useLoadPreviousConfiguration, useTaskLineActivities, weeklyPlanTaskEmployeeProvider, type BoardCardActions } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

type Props = {
    taskId: string;
    lineCode: string;
    showCandidates: boolean;
    canConfirmByPosition: boolean;
    allowUnassigned?: boolean;
}

export function WeeklyPlanTaskEmployeesConfirm({ taskId, lineCode, showCandidates, canConfirmByPosition, allowUnassigned = false }: Props) {
    const notification = useNotification();

    const candidatesQuery = useQuery({
        queryKey: taskAvailableEmployeesQueryKey(taskId),
        queryFn: () => weeklyPlanTaskEmployeeProvider.getAvailableEmployeesByTaskId(taskId),
        enabled: showCandidates,
        retry: false
    });

    const replacementEmployeesQuery = useQuery({
        queryKey: ['getBiometricEmployeesByLineCode', REPLACEMENT_LINE_CODE],
        queryFn: () => biometricQueryProvider.getEmployeesByLineCode(REPLACEMENT_LINE_CODE),
        retry: false
    });

    const activitiesQuery = useTaskLineActivities(lineCode);
    const { confirm, isPending, errors, clearErrors } = useConfirmTaskEmployees(taskId);

    const replacementEmployees = replacementEmployeesQuery.data ?? [];
    const candidates = showCandidates ? candidatesQuery.data ?? [] : [];
    const activities = activitiesQuery.data ?? [];
    const { rows, additions, hasChanges, addAddition, assignCards, replaceCard, undoReplaceCard, removeCard, restoreCandidate, applyDistribution, reset } = useCandidateRows(candidates);
    const slots = buildActivitySlots(activities, getSelectedActivityIds(rows, additions));
    const cards = buildConfirmBoardCards(rows, additions, replacementEmployees);
    const summary = getConfirmSummary(rows, additions);
    const isLoadingData = candidatesQuery.isLoading || activitiesQuery.isLoading;
    const blockReason = isLoadingData ? 'Cargando candidatos y actividades' : getConfirmBlockReason(summary, slots, allowUnassigned);

    const canLoadPrevious = replacementEmployeesQuery.isSuccess && activitiesQuery.isSuccess && (!showCandidates || candidatesQuery.isSuccess);

    const previousConfiguration = useLoadPreviousConfiguration({
        lineCode,
        sources: { candidates, replacementEmployees, activityIds: activities.map((activity) => activity.id) },
        onLoad: (distribution) => {
            clearErrors();
            applyDistribution(distribution);
        },
    });

    const cardActions: BoardCardActions = {
        onRemove: removeCard,
        onReplace: replaceCard,
        onUndoReplace: undoReplaceCard,
        getReplacementOptions: (key) => toEmployeeOptions(replacementEmployees, getTakenEmployeeIds(rows, additions, getCardOwnerId(key))),
        isLoadingOptions: replacementEmployeesQuery.isLoading,
    };

    const handleConfirm = () => {
        const { title, description } = getConfirmQuestion(summary.finalCount);
        notification.question(title, 'Confirmar', description, () => confirm(buildConfirmBody(rows, additions, replacementEmployees, allowUnassigned)));
    };

    const discardChanges = () => {
        reset();
        clearErrors();
        previousConfiguration.clearUnavailable();
    };

    const handleReset = () => {
        const { title, description } = getDiscardQuestion();
        notification.question(title, 'Descartar', description, discardChanges);
    };

    const handleLoadPrevious = () => {
        if (!hasChanges) return previousConfiguration.load();

        const { title, description } = getPreviousConfigurationQuestion();
        notification.question(title, 'Sí, cargar', description, previousConfiguration.load);
    };

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-start gap-3">
                <LoadPreviousConfigurationPanel
                    isPending={previousConfiguration.isPending}
                    disabled={!canLoadPrevious || isPending}
                    onLoad={handleLoadPrevious}
                />

                {canConfirmByPosition && <ConfirmByPositionPanel taskId={taskId} />}
            </div>

            <UnavailableEmployeesAlert employees={previousConfiguration.unavailable} />

            <TaskEmployeeErrorList title="No se pudo confirmar el personal" errors={errors} />

            <StaffActivityBoard
                slots={slots}
                cards={cards}
                isLoading={isLoadingData}
                errorMessage={activitiesQuery.error?.message ?? candidatesQuery.error?.message}
                poolTitle="Por asignar"
                poolDescription={allowUnassigned
                    ? "Empleados sin actividad. En líneas de comodines pueden confirmarse sin actividad asignada."
                    : "Candidatos de la línea que aún no tienen actividad. Toca a una persona para asignarla, reemplazarla o quitarla."}
                showPool
                allowUnassign
                onMove={assignCards}
                actions={cardActions}
                addEmployee={{
                    options: toEmployeeOptions(replacementEmployees, getTakenEmployeeIds(rows, additions)),
                    isLoading: replacementEmployeesQuery.isLoading,
                    onAdd: addAddition,
                }}
                poolFooter={<RemovedCandidatesList rows={getRemovedCandidates(rows)} onRestore={restoreCandidate} />}
                summaryBar={
                    <ConfirmSummaryBar
                        summary={summary}
                        blockReason={blockReason}
                        hasChanges={hasChanges}
                        isPending={isPending}
                        onConfirm={handleConfirm}
                        onReset={handleReset}
                    />
                }
            />
        </div>
    )
}

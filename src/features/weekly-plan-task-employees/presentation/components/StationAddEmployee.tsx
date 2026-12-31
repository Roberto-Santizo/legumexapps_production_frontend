import { useState } from "react";
import { UserPlusIcon } from "lucide-react";
import { buildStationPickerGroups, EmployeePicker, formatAddToActivity, splitPickedValues, TouchSheet, type ActivityBoardControls, type ActivitySlot, type BoardCard, type StationAddConfig } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

type Props = {
    slot: ActivitySlot;
    poolCards: BoardCard[];
    poolTitle: string;
    board: ActivityBoardControls;
    addEmployee?: StationAddConfig;
}

export function StationAddEmployee({ slot, poolCards, poolTitle, board, addEmployee }: Props) {
    const [open, setOpen] = useState(false);
    const groups = buildStationPickerGroups(poolCards, poolTitle, addEmployee?.options);

    const handleSubmit = (values: string[]) => {
        const { cardKeys, employeeIds } = splitPickedValues(values, poolCards);

        setOpen(false);
        board.placeKeys(cardKeys, slot.id);
        employeeIds.forEach((employeeId) => addEmployee?.onAdd(employeeId, slot.id));
    };

    return (
        <>
            {groups.length > 0 && (
                <button
                    type="button"
                    onClick={() => setOpen(true)}
                    aria-label={`Agregar personal a ${slot.activity}`}
                    className="inline-flex min-h-12 shrink-0 cursor-pointer touch-manipulation items-center gap-2 rounded-xl border border-line-strong bg-surface px-4 text-sm font-semibold text-brand-ink transition-colors active:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none"
                >
                    <UserPlusIcon className="size-5" aria-hidden="true" />
                    Agregar
                </button>
            )}

            <TouchSheet open={open} onClose={() => setOpen(false)} title={`Agregar personal a ${slot.activity}`}>
                <EmployeePicker
                    groups={groups}
                    isLoading={addEmployee?.isLoading ?? false}
                    formatSubmit={(count) => formatAddToActivity(count, slot.activity)}
                    onSubmit={handleSubmit}
                />
            </TouchSheet>
        </>
    )
}

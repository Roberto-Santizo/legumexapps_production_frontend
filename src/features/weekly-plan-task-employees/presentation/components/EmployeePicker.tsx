import { useState } from "react";
import { EmployeePickerOptions, EmployeeSearchField, filterEmployeeOptions, SegmentedTabs, toggleValue, type EmployeePickerGroup } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

type Props = {
    groups: EmployeePickerGroup[];
    isLoading: boolean;
    formatSubmit?: (count: number) => string;
    onSubmit: (values: string[]) => void;
}

export function EmployeePicker({ groups, isLoading, formatSubmit, onSubmit }: Props) {
    const [query, setQuery] = useState('');
    const [picked, setPicked] = useState<string[]>([]);
    const [groupId, setGroupId] = useState(groups[0]?.id ?? '');

    const group = groups.find((item) => item.id === groupId) ?? groups[0];
    const multiple = formatSubmit !== undefined;

    const handlePress = (value: string) => {
        if (multiple) setPicked((prev) => toggleValue(prev, value));
        else onSubmit([value]);
    };

    return (
        <>
            <div className="grid gap-2 border-b border-line bg-surface px-4 py-3 md:grid-flow-col md:auto-cols-fr md:items-center">
                {groups.length > 1 && (
                    <SegmentedTabs
                        label="Origen del personal"
                        options={groups.map(({ id, label, options }) => ({ id, label, count: options.length }))}
                        value={group.id}
                        onChange={setGroupId}
                    />
                )}

                <EmployeeSearchField value={query} onChange={setQuery} label="Buscar personal" />
            </div>

            <div className="@container min-h-0 flex-1 overflow-y-auto overscroll-contain p-4">
                <EmployeePickerOptions
                    options={filterEmployeeOptions(group?.options ?? [], query)}
                    query={query}
                    isLoading={isLoading && group?.id !== 'pool'}
                    picked={picked}
                    multiple={multiple}
                    onPress={handlePress}
                />
            </div>

            {formatSubmit && (
                <footer className="border-t border-line bg-surface px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
                    <button
                        type="button"
                        onClick={() => onSubmit(picked)}
                        disabled={picked.length === 0}
                        className="min-h-13 w-full cursor-pointer touch-manipulation rounded-xl bg-brand px-4 py-2 text-base font-semibold text-surface transition-colors active:bg-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:bg-line disabled:text-ink-muted motion-reduce:transition-none"
                    >
                        {formatSubmit(picked.length)}
                    </button>
                </footer>
            )}
        </>
    )
}

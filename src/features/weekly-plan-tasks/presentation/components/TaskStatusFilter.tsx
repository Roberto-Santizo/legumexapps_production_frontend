import Select from "react-select";
import { brandSelectTheme, compactSelectStyles, type Option } from "@/features/shared/shared";
import { TASK_STATUS_OPTIONS } from "@/features/weekly-plan-tasks/weekly-plan-tasks";

type Props = {
    status: string;
    onChange: (status: string) => void;
}

export function TaskStatusFilter({ status, onChange }: Props) {
    const selected = TASK_STATUS_OPTIONS.find(option => String(option.value) === status) ?? null;

    return (
        <Select<Option, false>
            aria-label="Estado"
            options={TASK_STATUS_OPTIONS}
            value={selected}
            onChange={option => onChange(option ? String(option.value) : '')}
            isClearable
            isSearchable
            placeholder="Todos los estados"
            noOptionsMessage={() => 'Ningún estado coincide con ese nombre'}
            menuPortalTarget={document.body}
            styles={compactSelectStyles}
            theme={brandSelectTheme}
        />
    );
}

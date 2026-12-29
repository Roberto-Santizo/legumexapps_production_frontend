import type { Option } from "@/features/shared/shared";
import type { CopyLineConfigurationResponse, Line } from "@/features/lines/lines";

export const copySourceLineOptions = (lines: Line[], target: Line): Option[] =>
    lines
        .filter(line => line.id !== target.id && line.capture_type === target.capture_type)
        .map(line => ({ value: line.id, label: `${line.code} · ${line.name}` }));

export const copyLineConfigurationMessage = ({ message, data }: CopyLineConfigurationResponse): string => {
    const fields = `${data.fields} ${data.fields === 1 ? 'campo' : 'campos'}`;
    const activities = `${data.activities} ${data.activities === 1 ? 'actividad' : 'actividades'}`;

    return `${message}: ${fields} y ${activities}`;
}

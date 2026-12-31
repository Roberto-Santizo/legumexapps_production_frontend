import { HistoryIcon } from "lucide-react";
import { StaffShortcutButton } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

type Props = {
    isPending: boolean;
    disabled: boolean;
    onLoad: () => void;
}

export function LoadPreviousConfigurationPanel({ isPending, disabled, onLoad }: Props) {
    return (
        <div className="flex-1 basis-60">
            <StaffShortcutButton
                icon={HistoryIcon}
                title="Cargar configuración anterior"
                description="Coloca al personal de la última tarea finalizada. Puedes ajustarlo antes de confirmar."
                isPending={isPending}
                disabled={disabled}
                onClick={onLoad}
            />
        </div>
    )
}

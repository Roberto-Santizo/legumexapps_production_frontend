import { FingerprintIcon } from "lucide-react";
import { MISSING_PUNCH_LABEL } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

export function BoardCardMissingPunch() {
    return (
        <span className="mt-1 flex items-center gap-1 text-xs font-medium text-red-700">
            <FingerprintIcon className="size-3.5 shrink-0" aria-hidden="true" />
            {MISSING_PUNCH_LABEL}
        </span>
    )
}

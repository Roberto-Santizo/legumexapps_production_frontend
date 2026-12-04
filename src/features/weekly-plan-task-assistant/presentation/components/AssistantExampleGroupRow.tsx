import { ArrowUpRight } from "lucide-react";
import { getAssistantFamilyIcon, type AssistantExampleGroup } from "@/features/weekly-plan-task-assistant/weekly-plan-task-assistant";

type Props = {
    group: AssistantExampleGroup;
    onPick: (question: string) => void;
    disabled: boolean;
    first: boolean;
};

export function AssistantExampleGroupRow({ group, onPick, disabled, first }: Props) {
    const Icon = getAssistantFamilyIcon(group.family);

    return (
        <div className={`grid sm:grid-cols-[150px_1fr] ${first ? '' : 'border-t border-line'}`}>
            <div className="flex items-center gap-2 bg-canvas/60 px-4 py-3 text-[12.5px] font-semibold text-ink sm:border-r sm:border-line">
                <Icon className="size-4 text-ink-subtle" />
                {group.family}
            </div>

            <div className="divide-y divide-line">
                {group.questions.map(question => (
                    <button
                        key={question}
                        type="button"
                        disabled={disabled}
                        onClick={() => onPick(question)}
                        className="group/q flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left text-[13.5px] text-ink transition-colors hover:bg-brand-soft/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <span>{question}</span>
                        <ArrowUpRight className="size-4 shrink-0 text-ink-subtle transition-colors group-hover/q:text-brand" />
                    </button>
                ))}
            </div>
        </div>
    )
}

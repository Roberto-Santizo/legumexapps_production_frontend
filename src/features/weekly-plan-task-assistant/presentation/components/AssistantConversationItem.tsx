import { Trash2 } from "lucide-react";
import type { AssistantConversation } from "@/features/weekly-plan-task-assistant/weekly-plan-task-assistant";

type Props = {
    conversation: AssistantConversation;
    active: boolean;
    onSelect: (id: string) => void;
    onDelete: (conversation: AssistantConversation) => void;
};

export function AssistantConversationItem({ conversation, active, onSelect, onDelete }: Props) {
    return (
        <li className={`group relative transition-colors ${active ? 'bg-brand-soft/70' : 'hover:bg-canvas/70'}`}>
            <button
                type="button"
                onClick={() => onSelect(conversation.id)}
                aria-current={active ? 'true' : undefined}
                className="flex w-full cursor-pointer items-start py-2.5 pr-10 pl-3 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand"
            >
                <span className="min-w-0">
                    <span className={`line-clamp-2 text-[13px] leading-snug ${active ? 'font-medium text-brand-ink' : 'text-ink'}`}>
                        {conversation.title ?? 'Conversación sin título'}
                    </span>
                    {conversation.updated_at && (
                        <span className="mt-0.5 block font-mono text-[10.5px] tabular-nums text-ink-subtle">{conversation.updated_at}</span>
                    )}
                </span>
            </button>

            <button
                type="button"
                onClick={() => onDelete(conversation)}
                aria-label="Eliminar conversación"
                title="Eliminar conversación"
                className={`absolute top-1 right-0.5 flex size-10 md:top-2 md:right-1.5 md:size-7 cursor-pointer items-center justify-center rounded-md text-ink-subtle transition hover:bg-red-50 hover:text-red-600 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-brand group-hover:opacity-100 ${active ? 'opacity-100' : 'opacity-0 pointer-coarse:opacity-100'}`}
            >
                <Trash2 className="size-3.5" />
            </button>
        </li>
    )
}

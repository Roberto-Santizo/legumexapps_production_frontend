import { useState } from "react";
import { ChevronDown, History, Plus } from "lucide-react";
import { AssistantConversationItem, type AssistantConversation } from "@/features/weekly-plan-task-assistant/weekly-plan-task-assistant";

type Props = {
    conversations: AssistantConversation[];
    activeId: string | null;
    isLoading: boolean;
    hasMore: boolean;
    isLoadingMore: boolean;
    onNew: () => void;
    onSelect: (id: string) => void;
    onDelete: (conversation: AssistantConversation) => void;
    onLoadMore: () => void;
};

export function AssistantConversationList({ conversations, activeId, isLoading, hasMore, isLoadingMore, onNew, onSelect, onDelete, onLoadMore }: Props) {
    const [expanded, setExpanded] = useState(false);

    const handleNew = () => {
        setExpanded(false);
        onNew();
    }

    const handleSelect = (id: string) => {
        setExpanded(false);
        onSelect(id);
    }

    return (
        <aside className="flex max-h-[50dvh] w-full shrink-0 flex-col border-b border-line bg-surface md:max-h-none md:w-64 md:border-r md:border-b-0">
            <div className="flex items-center gap-3 px-4 py-2 md:border-b md:border-line md:py-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    <History className="size-4" />
                </span>
                <h2 className="flex-1 text-[13px] font-semibold text-ink">Historial</h2>
                <button
                    type="button"
                    onClick={() => setExpanded(!expanded)}
                    aria-expanded={expanded}
                    aria-controls="assistant-history"
                    aria-label={expanded ? 'Ocultar historial' : 'Mostrar historial'}
                    className="flex size-10 cursor-pointer items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-canvas focus-visible:outline-2 focus-visible:outline-brand md:hidden"
                >
                    <ChevronDown className={`size-4 transition-transform motion-reduce:transition-none ${expanded ? 'rotate-180' : ''}`} />
                </button>
                <button
                    type="button"
                    onClick={handleNew}
                    aria-label="Nueva consulta"
                    title="Nueva consulta"
                    className="flex size-10 cursor-pointer md:size-8 items-center justify-center rounded-lg bg-brand text-white transition-colors hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                    <Plus className="size-4" />
                </button>
            </div>

            <div id="assistant-history" className={`min-h-0 flex-1 overflow-y-auto border-t border-line md:block md:border-t-0 ${expanded ? '' : 'hidden'}`}>
                {isLoading && <p className="px-4 py-3 text-[13px] text-ink-subtle">Cargando conversaciones…</p>}

                {!isLoading && conversations.length === 0 && (
                    <p className="px-4 py-6 text-[12.5px] leading-snug text-ink-muted">Tus preguntas aparecerán aquí para que puedas retomarlas.</p>
                )}

                <ul className="divide-y divide-line">
                    {conversations.map((conversation) => (
                        <AssistantConversationItem
                            key={conversation.id}
                            conversation={conversation}
                            active={conversation.id === activeId}
                            onSelect={handleSelect}
                            onDelete={onDelete}
                        />
                    ))}
                </ul>

                {hasMore && (
                    <div className="px-2">
                        <button
                            type="button"
                            onClick={onLoadMore}
                            disabled={isLoadingMore}
                            className="mt-2 w-full cursor-pointer rounded-lg px-3 py-2 text-[12.5px] font-medium text-ink-muted transition-colors hover:bg-canvas hover:text-ink focus-visible:outline-2 focus-visible:outline-brand disabled:cursor-wait"
                        >
                            {isLoadingMore ? 'Cargando…' : 'Ver anteriores'}
                        </button>
                    </div>
                )}
            </div>
        </aside>
    )
}

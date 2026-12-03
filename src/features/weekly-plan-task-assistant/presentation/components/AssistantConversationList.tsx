import { History, Plus } from "lucide-react";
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
    return (
        <aside className="flex max-h-56 w-full shrink-0 flex-col border-b border-line bg-surface md:max-h-none md:w-64 md:border-r md:border-b-0">
            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    <History className="size-4" />
                </span>
                <h2 className="flex-1 text-[13px] font-semibold text-ink">Historial</h2>
                <button
                    type="button"
                    onClick={onNew}
                    aria-label="Nueva consulta"
                    title="Nueva consulta"
                    className="flex size-8 cursor-pointer items-center justify-center rounded-lg bg-brand text-white transition-colors hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                    <Plus className="size-4" />
                </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto">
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
                            onSelect={onSelect}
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

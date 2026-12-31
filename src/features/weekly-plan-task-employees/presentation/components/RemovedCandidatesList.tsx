import { Collapse } from "@/features/shared/shared";
import { RotateCcwIcon } from "lucide-react";
import type { CandidateRow } from "@/features/weekly-plan-task-employees/weekly-plan-task-employees";

type Props = {
    rows: CandidateRow[];
    onRestore: (candidateId: string) => void;
}

export function RemovedCandidatesList({ rows, onRestore }: Props) {
    return (
        <Collapse show={rows.length > 0}>
            <section className="rounded-xl border border-line bg-surface px-4 py-3">
                <h3 className="text-sm font-semibold text-ink">Bajas <span className="font-mono text-ink-muted">{rows.length}</span></h3>

                <ul className="mt-1 divide-y divide-line">
                    {rows.map(({ candidate }) => (
                        <li key={candidate.id} className="flex items-center justify-between gap-3 py-1.5">
                            <span className="min-w-0">
                                <span className="block truncate text-sm text-ink-muted line-through">{candidate.name}</span>
                                <span className="block font-mono text-xs text-ink-muted">{candidate.code}</span>
                            </span>

                            <button
                                type="button"
                                onClick={() => onRestore(candidate.id)}
                                aria-label={`Restaurar a ${candidate.name}`}
                                className="inline-flex min-h-11 shrink-0 cursor-pointer touch-manipulation items-center gap-2 rounded-xl px-3 text-sm font-semibold text-brand-ink active:bg-brand-soft focus-visible:outline-2 focus-visible:outline-brand"
                            >
                                <RotateCcwIcon className="size-4" aria-hidden="true" />
                                Restaurar
                            </button>
                        </li>
                    ))}
                </ul>
            </section>
        </Collapse>
    )
}

import { ChevronLeft, ChevronRight } from "lucide-react";
import type { SetURLSearchParams } from "react-router-dom";
import { getTotalPages, PAGE_SIZE_OPTIONS } from "@/features/shared/shared";

interface PaginationProps {
    page: number;
    rowsPerPage: number;
    count: number;
    setSearchParams: SetURLSearchParams;
}

export function Pagination({ page, rowsPerPage, count, setSearchParams }: PaginationProps) {
    const totalPages = getTotalPages(count, rowsPerPage);

    const goTo = (target: number) => setSearchParams((params) => {
        params.set('page', Math.min(Math.max(target, 0), totalPages - 1).toString());
        return params;
    });

    const changeLimit = (value: string) => setSearchParams((params) => {
        params.set('limit', value);
        params.set('page', '0');
        return params;
    });

    return (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center gap-2 text-[12px] text-ink-subtle">
                <select value={rowsPerPage} onChange={e => changeLimit(e.target.value)} className="h-8 cursor-pointer rounded-md border border-line bg-surface px-2 text-[13px] text-ink outline-none transition-colors hover:border-line-strong focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/20">
                    {PAGE_SIZE_OPTIONS.map(option => <option key={option} value={option}>{option}</option>)}
                </select>
                por página · {count} registros
            </label>
            <div className="flex w-full items-center justify-between gap-2 sm:w-auto">
                <button type="button" disabled={page === 0} onClick={() => goTo(page - 1)} className="flex h-10 items-center gap-1.5 rounded-lg border border-line bg-surface px-3.5 text-[13px] font-medium text-ink transition-colors hover:border-line-strong hover:bg-canvas focus-visible:outline-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:border-line disabled:bg-transparent disabled:text-ink-subtle"><ChevronLeft className="size-4" /><span className="max-[400px]:sr-only">Anterior</span></button>
                <span className="min-w-24 text-center text-[13px] text-ink-muted">Página <span className="font-semibold text-ink">{page + 1}</span> de {totalPages}</span>
                <button type="button" disabled={page >= totalPages - 1} onClick={() => goTo(page + 1)} className="flex h-10 items-center gap-1.5 rounded-lg border border-line bg-surface px-3.5 text-[13px] font-medium text-ink transition-colors hover:border-line-strong hover:bg-canvas focus-visible:outline-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:border-line disabled:bg-transparent disabled:text-ink-subtle"><span className="max-[400px]:sr-only">Siguiente</span><ChevronRight className="size-4" /></button>
            </div>
        </div>
    )
}

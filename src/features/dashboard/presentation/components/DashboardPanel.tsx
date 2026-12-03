import type { ReactNode } from "react";
import { AlertCircle } from "lucide-react";
import { DashboardPanelSkeleton } from "@/features/dashboard/dashboard";

type Props = {
    title: string;
    description?: string;
    aside?: ReactNode;
    isLoading: boolean;
    isRefreshing?: boolean;
    error: Error | null;
    isEmpty?: boolean;
    emptyMessage?: string;
    skeletonRows?: number;
    className?: string;
    children: ReactNode;
};

export function DashboardPanel({ title, description, aside, isLoading, isRefreshing = false, error, isEmpty = false, emptyMessage = 'Sin registros en este rango.', skeletonRows = 4, className = '', children }: Props) {
    return (
        <section className={`relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_2px_12px_rgba(35,60,56,0.05)] ${className}`}>
            {isRefreshing && (
                <span className="absolute inset-x-0 top-0 h-0.5 overflow-hidden" aria-hidden="true">
                    <span className="loading-sweep" />
                </span>
            )}

            <header className="flex flex-wrap items-start justify-between gap-3 border-b border-line px-5 py-4">
                <div className="min-w-0">
                    <h2 className="text-[15px] font-semibold tracking-tight text-ink">{title}</h2>
                    {description && <p className="mt-0.5 text-xs text-ink-muted">{description}</p>}
                </div>
                {aside}
            </header>

            <div className="flex-1">
                {isLoading && <DashboardPanelSkeleton rows={skeletonRows} />}

                {!isLoading && error && (
                    <p className="flex items-center gap-2 px-5 py-10 text-sm text-red-600" role="alert">
                        <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                        {error.message || 'No se pudo cargar la información.'}
                    </p>
                )}

                {!isLoading && !error && isEmpty && (
                    <p className="px-5 py-12 text-center text-sm text-ink-muted">{emptyMessage}</p>
                )}

                {!isLoading && !error && !isEmpty && children}
            </div>
        </section>
    );
}

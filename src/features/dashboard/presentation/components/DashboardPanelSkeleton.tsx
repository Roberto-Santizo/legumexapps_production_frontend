type Props = {
    rows: number;
};

export function DashboardPanelSkeleton({ rows }: Props) {
    return (
        <div className="space-y-4 px-5 py-5 motion-safe:animate-pulse" aria-busy="true" aria-label="Cargando">
            {Array.from({ length: rows }, (_, index) => (
                <div key={index} className="flex items-center gap-4">
                    <span className="h-3 w-24 rounded-full bg-canvas" />
                    <span className="h-3 flex-1 rounded-full bg-canvas" />
                    <span className="h-3 w-12 rounded-full bg-canvas" />
                </div>
            ))}
        </div>
    );
}

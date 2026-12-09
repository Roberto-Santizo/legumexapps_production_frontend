export function PackingMaterialReturnItemsSkeleton() {
    return (
        <div className="space-y-3" aria-busy="true">
            {[0, 1, 2].map(row => (
                <div key={row} className="h-24 animate-pulse rounded-xl border border-line bg-canvas motion-reduce:animate-none" />
            ))}
        </div>
    )
}

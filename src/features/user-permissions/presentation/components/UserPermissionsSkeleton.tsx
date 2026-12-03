const ROWS = [0, 1, 2, 3];

export function UserPermissionsSkeleton() {
    return (
        <ul className="divide-y divide-line" aria-busy="true" aria-label="Cargando permisos">
            {ROWS.map(row => (
                <li key={row} className="flex items-center gap-3 px-4 py-3">
                    <span className="size-8 rounded-lg bg-canvas motion-safe:animate-pulse" />
                    <span className="h-3 w-40 rounded-full bg-canvas motion-safe:animate-pulse" />
                </li>
            ))}
        </ul>
    )
}

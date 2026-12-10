export function LoginBrandMark() {
    return (
        <div className="flex items-center gap-3">
            <span aria-hidden="true" className="grid size-8 place-items-center rounded-full border-[3px] border-brand-soft">
                <span className="size-3 rounded-full bg-brand" />
            </span>
            <p className="text-2xl font-semibold tracking-tight">Legumex</p>
            <span className="rounded-full border border-canvas/20 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.18em] text-canvas/70">
                Producción
            </span>
        </div>
    );
}

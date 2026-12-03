const LOGO_URL = "https://legumexappsapi-storage.s3.us-east-1.amazonaws.com/resources/LOGO_LX_V2.png";

export function SidebarBrand() {
    return (
        <div className="relative flex h-14 shrink-0 items-center gap-3 overflow-hidden whitespace-nowrap border-b border-brand-strong bg-linear-to-r from-brand to-brand-strong px-4">
            <span aria-hidden className="sidebar-brand-rows pointer-events-none absolute inset-0" />

            <span className="relative flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-surface shadow-[0_1px_2px_rgb(0_0_0/0.12),0_4px_10px_-4px_rgb(0_0_0/0.25)] ring-1 ring-white/40">
                <img src={LOGO_URL} alt="Legumex" className="size-6 object-contain" />
            </span>

            <span className="relative flex min-w-0 flex-col leading-none">
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">
                    Legumex
                </span>
                <span className="mt-1 truncate text-[16px] font-bold tracking-tight text-white">
                    Producción
                </span>
            </span>
        </div>
    );
}

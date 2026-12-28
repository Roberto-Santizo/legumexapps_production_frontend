import logoUrl from "@/assets/images/legumex-logo.png";

export function LoginCardHeader() {
    return (
        <div className="flex flex-col items-center text-center">
            <img src={logoUrl} alt="Agroindustria Legumex" width={640} height={449} className="h-28 w-auto" />
            <h1 className="mt-8 text-2xl font-bold tracking-tight text-ink">Iniciar Sesión</h1>
            <p className="mt-1 text-sm text-ink-muted">Plataforma Producción</p>
        </div>
    );
}

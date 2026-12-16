type Props = {
    year: number;
};

export function LoginFooter({ year }: Props) {
    return (
        <p className="relative px-6 pb-6 text-center text-xs text-canvas/50 sm:pb-8">
            © {year} Legumex · Sistema interno de planta. Acceso exclusivo para personal autorizado.
        </p>
    );
}

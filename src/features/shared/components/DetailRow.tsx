type Props = {
    icon: React.ReactNode;
    label: string;
    value: React.ReactNode;
    mono?: boolean;
}

export function DetailRow({ icon, label, value, mono = false }: Props) {
    return (
        <div className="flex items-center justify-between gap-4 py-3.5">
            <dt className="flex items-center gap-2 text-ink-muted [&_svg]:size-4 [&_svg]:text-ink-subtle">
                {icon}
                {label}
            </dt>
            <dd className={`text-right font-medium text-ink ${mono ? "font-mono tabular-nums" : ""}`}>{value}</dd>
        </div>
    )
}

type Props = {
    icon: React.ReactNode;
    label: string;
    value: React.ReactNode;
    mono?: boolean;
}

export function DetailRow({ icon, label, value, mono = false }: Props) {
    return (
        <div className="flex items-center justify-between gap-4 py-3.5">
            <dt className="flex shrink-0 items-center gap-2 text-ink-muted [&_svg]:size-4 [&_svg]:text-ink-subtle">
                {icon}
                {label}
            </dt>
            <dd className={`min-w-0 text-right font-medium wrap-break-word text-ink ${mono ? "font-mono tabular-nums" : ""}`}>{value}</dd>
        </div>
    )
}

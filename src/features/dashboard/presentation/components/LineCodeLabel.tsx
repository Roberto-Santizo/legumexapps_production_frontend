import { Link } from "react-router-dom";
import { usePermissions } from "@/features/shared/shared";

type Props = {
    code: string;
    name: string;
};

export function LineCodeLabel({ code, name }: Props) {
    const { hasPermission } = usePermissions();
    const content = (
        <>
            <span className="block font-mono text-[12.5px] font-semibold text-ink transition-colors group-hover:text-brand-strong">{code}</span>
            <span className="block max-w-52 truncate text-xs text-ink-muted">{name}</span>
        </>
    );

    if (!hasPermission('lines.view')) return <div>{content}</div>;

    return (
        <Link to={`/lineas/${code}`} className="group block rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
            {content}
        </Link>
    );
}

import { NavLink } from "react-router-dom";

type Props = {
    to: string;
    text: string;
    icon: React.ReactNode;
}

export function CustomNavLink({ text, icon, to }: Props) {
    return (
        <li>
            <NavLink
                to={to}
                className={({ isActive }) =>
                    `group flex items-center gap-2.5 rounded-md px-3 py-2 text-[13px] font-medium transition-colors [&>svg]:size-4 ${isActive
                        ? "bg-brand-soft text-brand-ink [&_svg]:text-brand"
                        : "text-ink-muted hover:bg-canvas hover:text-ink [&_svg]:text-ink-subtle hover:[&_svg]:text-brand"
                    }`
                }
            >
                <span className="flex shrink-0 [&>svg]:size-4">
                    {icon}
                </span>

                <span>{text}</span>
            </NavLink>
        </li>
    )
}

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
                    `group flex min-h-[38px] items-center gap-2.5 rounded-lg px-3 text-[13px] transition-colors duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${isActive
                        ? "bg-brand font-semibold text-white shadow-[0_1px_2px_rgba(17,96,77,0.25),0_4px_10px_-4px_rgba(17,96,77,0.35)] [&_svg]:text-white"
                        : "font-medium text-ink-muted hover:bg-brand-soft hover:text-brand-ink [&_svg]:text-ink-subtle hover:[&_svg]:text-brand"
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

import { CustomNavLink } from "./CustomNavLink";
import { getVisibleNavSections, usePermissions } from "@/features/shared/shared";

type Props = {
    collapsed?: boolean;
}

export function CustomSideBar({ collapsed = false }: Props) {
    const { canAccess } = usePermissions();
    const sections = getVisibleNavSections(canAccess);

    return (
        <aside
            className={`flex h-full shrink-0 flex-col overflow-hidden bg-surface transition-[width] duration-200 ease-out ${collapsed ? "w-0" : "w-64 border-r border-line"
                }`}
        >
            <div className="flex h-14 shrink-0 items-center gap-2.5 bg-brand px-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface shadow-sm">
                    <img
                        src="https://legumexappsapi-storage.s3.us-east-1.amazonaws.com/resources/LOGO_LX_V2.png"
                        alt="Logo"
                        className="size-5 object-contain"
                    />
                </span>

                <span className="truncate text-[15px] font-bold uppercase tracking-wide text-white">
                    Producción
                </span>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 pb-4 pt-2">
                {sections.map((section, index) => (
                    <div key={section.label ?? index}>
                        {section.label && (
                            <p className="px-3 pb-1.5 pt-4 text-[11px] font-medium text-ink-subtle">
                                {section.label}
                            </p>
                        )}

                        <ul className="space-y-0.5">
                            {section.items.map(item => (
                                <CustomNavLink
                                    key={item.to}
                                    to={item.to}
                                    text={item.text}
                                    icon={<item.icon />}
                                />
                            ))}
                        </ul>
                    </div>
                ))}
            </nav>
        </aside>
    );
}

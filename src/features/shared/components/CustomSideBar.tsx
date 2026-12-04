import { CustomNavLink } from "./CustomNavLink";
import { SidebarUserCard } from "./SidebarUserCard";
import { SidebarBrand } from "./SidebarBrand";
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
            <SidebarBrand />

            <nav className="flex-1 space-y-[18px] overflow-y-auto px-3 pb-5 pt-3">
                {sections.map((section, index) => (
                    <div key={section.label ?? index}>
                        {section.label && (
                            <p className="px-3 pb-1.5 text-[10.5px] font-bold uppercase tracking-[0.08em] text-brand-ink">
                                {section.label}
                            </p>
                        )}
                        <ul className="flex flex-col gap-0.5">
                            {section.items.map(item => (
                                <CustomNavLink key={item.to} to={item.to} text={item.text} icon={<item.icon />} />
                            ))}
                        </ul>
                    </div>
                ))}
            </nav>

            <SidebarUserCard />
        </aside>
    );
}

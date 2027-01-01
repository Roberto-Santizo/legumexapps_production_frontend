import { CustomNavLink } from "./CustomNavLink";
import { SidebarUserCard } from "./SidebarUserCard";
import { SidebarBrand } from "./SidebarBrand";
import { getVisibleNavSections, usePermissions } from "@/features/shared/shared";

type Props = {
    onNavigate?: () => void;
}

export function SidebarContent({ onNavigate }: Props) {
    const { canAccess } = usePermissions();
    const sections = getVisibleNavSections(canAccess);

    return (
        <>
            <SidebarBrand />

            <nav aria-label="Menú principal" className="flex-1 space-y-[18px] overflow-y-auto overscroll-contain px-3 pb-5 pt-3">
                {sections.map((section, index) => (
                    <div key={section.label ?? index}>
                        {section.label && (
                            <p className="px-3 pb-1.5 text-[10.5px] font-bold uppercase tracking-[0.08em] text-brand-ink">
                                {section.label}
                            </p>
                        )}
                        <ul className="flex flex-col gap-0.5">
                            {section.items.map(item => (
                                <CustomNavLink key={item.to} to={item.to} text={item.text} icon={<item.icon />} onNavigate={onNavigate} />
                            ))}
                        </ul>
                    </div>
                ))}
            </nav>

            <SidebarUserCard />
        </>
    );
}

import { SidebarContent } from "./SidebarContent";

export function CustomSideBar() {
    return (
        <aside className="flex h-full w-64 shrink-0 flex-col overflow-hidden border-r border-line bg-surface">
            <SidebarContent />
        </aside>
    );
}

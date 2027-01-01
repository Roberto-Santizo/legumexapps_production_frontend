import { useState } from "react";
import { CustomHeader } from "./CustomHeader";
import { SidebarDrawer } from "./SidebarDrawer";

export function MobileNavigation() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <CustomHeader onOpenMenu={() => setOpen(true)} />
            <SidebarDrawer open={open} onClose={() => setOpen(false)} />
        </>
    );
}

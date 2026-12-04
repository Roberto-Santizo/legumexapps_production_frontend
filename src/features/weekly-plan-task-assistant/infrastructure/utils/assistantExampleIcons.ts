import { Boxes, ClipboardList, Layers, Package, type LucideIcon } from "lucide-react";

const FAMILY_ICONS: Record<string, LucideIcon> = {
    Tarima: Layers,
    Lote: Boxes,
    Producto: Package,
    General: ClipboardList
};

export const getAssistantFamilyIcon = (family: string): LucideIcon => FAMILY_ICONS[family] ?? ClipboardList;

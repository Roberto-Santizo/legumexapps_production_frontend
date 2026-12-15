import { Box, Database, LayoutDashboard, NotebookIcon, Clock, type LucideIcon, UserStar, ChartAreaIcon, Book, Users, ListChecks, Sparkles, HardHat, KeyRound, Scale } from "lucide-react";
import type { AccessRule } from "@/features/shared/domain/types/types";

export type NavItem = AccessRule & {
    to: string;
    text: string;
    icon: LucideIcon;
};

export type NavSection = {
    label: string | null;
    items: NavItem[];
};

export const NAV_SECTIONS: NavSection[] = [
    {
        label: null,
        items: [
            { to: "/dashboard", text: "Dashboard", icon: LayoutDashboard },
        ],
    },
    {
        label: "Personal",
        items: [
            { to: "/lineas", text: "Líneas", icon: NotebookIcon, permission: "lines.view" },
            { to: "/campos-captura", text: "Campos de Captura", icon: ListChecks, permission: "capture-fields.view" },
            { to: "/actividades", text: "Actividades", icon: HardHat, permission: "activities.view" },
        ],
    },
    {
        label: "Productos",
        items: [
            { to: "/skus", text: "Sku's", icon: Database, permission: "skus.view" },
            { to: "/items-material-empaque", text: "Material De Empaque Items", icon: Box, permission: "packing-materials.view" },
            { to: "/items-materia-prima", text: "Materia Prima Items", icon: Box, permission: "raw-materials.view" },
            { to: "/material-empaque-transacciones", text: "Transacciones Material Empaque", icon: Box, permission: "packing-material-transactions.view" },
        ],
    },
    {
        label: "Operacion",
        items: [
            { to: "/planes-semanales", text: "Planes Semanales", icon: Book, permission: "weekly-plans.view" },
            { to: "/draft-planes-semanales", text: "Draft Planes Semanales", icon: Book, permission: "draft-weekly-plans.view" },
            { to: "/tiempos-muertos", text: "Tiempos Muertos", icon: Clock, permission: "timeouts.view" },
            { to: "/recipientes", text: "Recipientes", icon: Scale, permission: "recipients.view" },
            { to: "/clientes", text: "Clientes", icon: UserStar, permission: "clients.view" },
            { to: "/rendimientos", text: "Rendimientos", icon: ChartAreaIcon, permission: "performances.view" },
            { to: "/asistente-tareas", text: "Asistente de Tareas", icon: Sparkles, permission: "weekly-plan-task-assistant.use" },
        ],
    },
    {
        label: "Administración",
        items: [
            { to: "/usuarios", text: "Usuarios", icon: Users, adminOnly: true },
            { to: "/permisos", text: "Permisos", icon: KeyRound, adminOnly: true },
        ],
    },
];

const ALL_NAV_ITEMS = NAV_SECTIONS.flatMap(section => section.items);

export function getVisibleNavSections(canAccessRule: (rule: AccessRule) => boolean): NavSection[] {
    return NAV_SECTIONS
        .map(section => ({ ...section, items: section.items.filter(item => canAccessRule(item)) }))
        .filter(section => section.items.length > 0);
}

const SEGMENT_LABELS: Record<string, string> = {
    crear: "Crear",
    editar: "Editar",
};

/**
 * Deriva el breadcrumb a partir de la ruta actual usando NAV_SECTIONS
 * como fuente de verdad. Ej: /lineas/ABC/editar -> ["Líneas", "Editar"]
 */
export function getBreadcrumb(pathname: string): string[] {
    const navItem = ALL_NAV_ITEMS
        .filter(item => pathname === item.to || pathname.startsWith(`${item.to}/`))
        .sort((a, b) => b.to.length - a.to.length)[0];

    if (!navItem) return [];

    const rest = pathname
        .slice(navItem.to.length)
        .split("/")
        .filter(Boolean);

    const crumbs = [navItem.text];

    rest.forEach((segment, index) => {
        if (SEGMENT_LABELS[segment]) {
            crumbs.push(SEGMENT_LABELS[segment]);
        } else if (index === rest.length - 1) {
            crumbs.push("Detalle");
        }
    });

    return crumbs;
}

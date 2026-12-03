import { BoxIcon, CircleCheckBig, Play, UsersRound, Zap, type LucideIcon } from "lucide-react";

type TaskStatusTone = {
    badge: string;
    text: string;
    icon: LucideIcon;
};

const TASK_STATUS_TONES: Record<number, TaskStatusTone> = {
    1: { badge: "bg-orange-50 text-orange-700 ring-orange-200", text: "text-orange-700", icon: BoxIcon },
    2: { badge: "bg-sky-50 text-sky-700 ring-sky-200", text: "text-sky-700", icon: UsersRound },
    3: { badge: "bg-emerald-50 text-emerald-700 ring-emerald-200", text: "text-emerald-700", icon: Play },
    4: { badge: "bg-amber-50 text-amber-700 ring-amber-200", text: "text-amber-700", icon: Zap },
    5: { badge: "bg-slate-100 text-slate-700 ring-slate-200", text: "text-slate-600", icon: CircleCheckBig },
};

export const getTaskStatusTone = (status: number): TaskStatusTone => TASK_STATUS_TONES[status] ?? TASK_STATUS_TONES[5];

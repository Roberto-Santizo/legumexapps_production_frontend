import { DashboardComplianceSchema, DashboardFinishedDaySchema, DashboardFinishedTaskSchema, DashboardInProgressTaskSchema, DashboardInProgressTasksSchema, DashboardLineComplianceSchema, DashboardTaskOpenTimeoutSchema, DashboardWeekRefSchema, DashboardWeeklyFinishedTasksSchema, DashboardWeeklyLineComplianceSchema } from "@/features/dashboard/dashboard";
import type { z } from "zod";

export type DashboardWeekRef = z.infer<typeof DashboardWeekRefSchema>;
export type DashboardTaskOpenTimeout = z.infer<typeof DashboardTaskOpenTimeoutSchema>;
export type DashboardInProgressTask = z.infer<typeof DashboardInProgressTaskSchema>;
export type DashboardInProgressTasks = z.infer<typeof DashboardInProgressTasksSchema>;
export type DashboardFinishedTask = z.infer<typeof DashboardFinishedTaskSchema>;
export type DashboardFinishedDay = z.infer<typeof DashboardFinishedDaySchema>;
export type DashboardWeeklyFinishedTasks = z.infer<typeof DashboardWeeklyFinishedTasksSchema>;
export type DashboardCompliance = z.infer<typeof DashboardComplianceSchema>;
export type DashboardLineCompliance = z.infer<typeof DashboardLineComplianceSchema>;
export type DashboardWeeklyLineCompliance = z.infer<typeof DashboardWeeklyLineComplianceSchema>;

export type DashboardWeekOption = {
    value: string;
    label: string;
};

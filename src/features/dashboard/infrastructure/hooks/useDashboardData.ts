import { dashboardProvider, type DashboardRange } from "@/features/dashboard/dashboard";
import { useDashboardQuery } from "./useDashboardQuery";

export const useDashboardSummary = (range: DashboardRange) =>
    useDashboardQuery('summary', range, value => dashboardProvider.getSummary(value));

export const useDashboardLines = (range: DashboardRange) =>
    useDashboardQuery('lines', range, value => dashboardProvider.getLines(value));

export const useDashboardTimeouts = (range: DashboardRange) =>
    useDashboardQuery('timeouts', range, value => dashboardProvider.getTimeouts(value));

export const useDashboardDailyTrend = (range: DashboardRange) =>
    useDashboardQuery('dailyTrend', range, value => dashboardProvider.getDailyTrend(value));

export const useDashboardClients = (range: DashboardRange) =>
    useDashboardQuery('clients', range, value => dashboardProvider.getClients(value));

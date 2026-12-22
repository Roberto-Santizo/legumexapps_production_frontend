import type { AssignLineActivityForm, LineActivity } from "@/features/line-activities/line-activities";

export abstract class LineActivitiesRepository {
    abstract getLineActivities(lineCode: string): Promise<LineActivity[]>;
    abstract assignLineActivity(lineCode: string, payload: AssignLineActivityForm): Promise<string>;
    abstract deleteLineActivityById(id: string): Promise<string>;
}

import type { AssignLineActivityForm, LineActivitiesDatasource, LineActivitiesRepository, LineActivity } from "@/features/line-activities/line-activities";

export class LineActivitiesRepositoryImpl implements LineActivitiesRepository {
    constructor(private datasource: LineActivitiesDatasource) { }

    getLineActivities(lineCode: string): Promise<LineActivity[]> {
        return this.datasource.getLineActivities(lineCode);
    }

    assignLineActivity(lineCode: string, payload: AssignLineActivityForm): Promise<string> {
        return this.datasource.assignLineActivity(lineCode, payload);
    }

    deleteLineActivityById(id: string): Promise<string> {
        return this.datasource.deleteLineActivityById(id);
    }
}

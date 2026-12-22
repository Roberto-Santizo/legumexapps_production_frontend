import { LineActivitySchema } from "@/features/line-activities/line-activities";
import type { z } from "zod";

export type LineActivity = z.infer<typeof LineActivitySchema>;

export type AssignLineActivityForm = {
    activity_id: number;
}

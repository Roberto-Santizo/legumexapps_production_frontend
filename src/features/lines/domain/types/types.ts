import { CopyLineConfigurationResponseSchema, LineSchema, PaginatedLinesSchema } from "@/features/lines/lines";
import type { CaptureType } from "@/features/capture-fields/capture-fields";
import type { z } from "zod";

export type Line = z.infer<typeof LineSchema>;
export type PaginatedLines = z.infer<typeof PaginatedLinesSchema>;
export type CopyLineConfigurationResponse = z.infer<typeof CopyLineConfigurationResponseSchema>;

export type LineForm = {
    name: string;
    code: string;
    shift: number;
    capture_type: CaptureType;
    is_wildcard: boolean;
    supervisor_code: string | null;
}

export type CopyLineConfigurationInput = {
    source_line_id: Line['id'];
    target_line_id: Line['id'];
}

export type CopyLineConfigurationForm = Pick<CopyLineConfigurationInput, 'source_line_id'>;

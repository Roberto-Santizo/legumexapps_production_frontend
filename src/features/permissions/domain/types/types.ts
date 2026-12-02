import { PermissionSchema } from "@/features/permissions/permissions";
import type { z } from "zod";

export type Permission = z.infer<typeof PermissionSchema>;

import type { Client } from "@/features/clients/clients";
import { defaultSkuFilters, type SkuFilters } from "@/features/skus/skus";

export function buildClientSkuFilters(client: Client): SkuFilters {
    return { ...defaultSkuFilters, client: client.name };
}

import { isAxiosError, type AxiosInstance } from "axios";
import { PermissionsSchema, type Permission, type PermissionDatasource } from "@/features/permissions/permissions";

export class PermissionDatasourceImpl implements PermissionDatasource {
    constructor(private api: AxiosInstance, private url = '/permissions') { }

    async getPermissions(): Promise<Permission[]> {
        try {
            const { data } = await this.api.get(this.url);
            const response = PermissionsSchema.safeParse(data['data']);

            if (response.success) {
                return response.data;
            }

            throw new Error("Información no válida");
        } catch (error) {
            if (isAxiosError(error)) throw new Error(error.response?.data.message);

            throw new Error("Error no controlado");
        }
    }
}

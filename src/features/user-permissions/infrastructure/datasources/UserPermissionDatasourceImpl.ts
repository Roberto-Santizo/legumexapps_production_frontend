import { ApiResponseSchema } from "@/features/shared/shared";
import { isAxiosError, type AxiosInstance } from "axios";
import { UserPermissionsSchema, type UserPermission, type UserPermissionDatasource, type UserPermissionForm } from "@/features/user-permissions/user-permissions";

export class UserPermissionDatasourceImpl implements UserPermissionDatasource {
    constructor(private api: AxiosInstance, private url = '/user-permissions', private usersUrl = '/users') { }

    async getUserPermissionsByUsername(username: string): Promise<UserPermission[]> {
        try {
            const url = `${this.usersUrl}/getUserPermissions/${username}`;
            const { data } = await this.api.get(url);
            const response = UserPermissionsSchema.safeParse(data['data']);

            if (response.success) {
                return response.data;
            }

            throw new Error("Información no válida");
        } catch (error) {
            if (isAxiosError(error)) throw new Error(error.response?.data.message);

            throw new Error("Error no controlado");
        }
    }

    async createUserPermission(payload: UserPermissionForm): Promise<string> {
        try {
            const { data } = await this.api.post(this.url, payload);
            const response = ApiResponseSchema.safeParse(data);

            if (response.success) {
                return response.data.message;
            }

            throw new Error("Información no válida");
        } catch (error) {
            if (isAxiosError(error)) throw new Error(error.response?.data.message);

            throw new Error("Error no controlado");
        }
    }

    async deleteUserPermissionById(id: string): Promise<string> {
        try {
            const url = `${this.url}/${id}`;
            const { data } = await this.api.delete(url);
            const response = ApiResponseSchema.safeParse(data);

            if (response.success) {
                return response.data.message;
            }

            throw new Error("Información no válida");
        } catch (error) {
            if (isAxiosError(error)) throw new Error(error.response?.data.message);

            throw new Error("Error no controlado");
        }
    }
}

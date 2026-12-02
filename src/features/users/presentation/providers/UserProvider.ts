import { type PaginatedUsers, type User, type UserFilters, type UserForm, type UserRepository } from "@/features/users/users";
import { UserDatasourceImpl, UserRepositoryImpl } from "@/features/users/infrastructure/infrastructure";
import api from "@/config/http/axios";

export class UserProvider {
    constructor(private repository: UserRepository) { }

    createUser(payload: UserForm): Promise<string> {
        return this.repository.createUser(payload);
    }

    getUsers(limit: string, page: string, filters?: UserFilters): Promise<PaginatedUsers> {
        return this.repository.getUsers(limit, page, filters);
    }

    getUserByUsername(username: string): Promise<User> {
        return this.repository.getUserByUsername(username);
    }

    updateUserByUsername(username: string, payload: UserForm): Promise<string> {
        return this.repository.updateUserByUsername(username, payload);
    }
}

const datasource = new UserDatasourceImpl(api);
const repository = new UserRepositoryImpl(datasource);
export const userProvider = new UserProvider(repository);

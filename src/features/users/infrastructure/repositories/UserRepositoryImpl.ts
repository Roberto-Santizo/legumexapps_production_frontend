import type { PaginatedUsers, User, UserDatasource, UserFilters, UserForm, UserRepository } from "@/features/users/users";

export class UserRepositoryImpl implements UserRepository {
    constructor(private datasource: UserDatasource) { }

    createUser(payload: UserForm): Promise<string> {
        return this.datasource.createUser(payload);
    }

    getUsers(limit: string, page: string, filters?: UserFilters): Promise<PaginatedUsers> {
        return this.datasource.getUsers(limit, page, filters);
    }

    getUserByUsername(username: string): Promise<User> {
        return this.datasource.getUserByUsername(username);
    }

    updateUserByUsername(username: string, payload: UserForm): Promise<string> {
        return this.datasource.updateUserByUsername(username, payload);
    }
}

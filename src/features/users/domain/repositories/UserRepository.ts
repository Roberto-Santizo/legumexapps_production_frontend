import type { PaginatedUsers, User, UserFilters, UserForm } from "@/features/users/users";

export abstract class UserRepository {
    abstract createUser(payload: UserForm): Promise<string>;
    abstract getUsers(limit: string, page: string, filters?: UserFilters): Promise<PaginatedUsers>;
    abstract getUserByUsername(username: string): Promise<User>;
    abstract updateUserByUsername(username: string, payload: UserForm): Promise<string>;
}

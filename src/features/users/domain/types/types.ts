import { UserSchema, PaginatedUsersSchema } from "@/features/users/users";
import type { z } from "zod";

export type PaginatedUsers = z.infer<typeof PaginatedUsersSchema>;
export type User = z.infer<typeof UserSchema>;

export type UserForm = {
    name: string;
    username: string;
    role: string;
    password: string;
}

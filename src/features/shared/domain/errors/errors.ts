export class DomainError extends Error {
    constructor(message: string) {
        super(message);
        this.name = this.constructor.name;
    }
}

export const FORBIDDEN_MESSAGE = 'No tiene permisos para acceder a este recurso';

export const missingPermissionError = (permission: string): Error =>
    new Error(`${FORBIDDEN_MESSAGE} (${permission})`);

export const isForbiddenError = (error: unknown): boolean =>
    error instanceof Error && error.message === FORBIDDEN_MESSAGE;

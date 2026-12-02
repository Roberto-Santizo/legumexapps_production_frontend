import axios, { isAxiosError } from 'axios';
import { toastStore } from '@/features/shared/infrastructure/providers/ToastStore';
import { FORBIDDEN_MESSAGE } from '@/features/shared/domain/errors/errors';

const FORBIDDEN_STATUS = 403;
const FORBIDDEN_TOAST_WINDOW_MS = 3000;

let lastForbiddenToastAt = 0;

const notifyForbidden = (message: string) => {
    const now = Date.now();
    if (now - lastForbiddenToastAt < FORBIDDEN_TOAST_WINDOW_MS) return;

    lastForbiddenToastAt = now;
    toastStore.add({ variant: 'warning', message });
};

const api = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
});

api.interceptors.request.use(config => {
    const token = localStorage.getItem('AUTH_TOKEN');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config;
});

api.interceptors.response.use(
    response => response,
    error => {
        const isQuery = error?.config?.method?.toLowerCase() === 'get';

        if (isAxiosError(error) && error.response?.status === FORBIDDEN_STATUS && isQuery) {
            notifyForbidden(error.response.data?.message ?? FORBIDDEN_MESSAGE);
        }

        return Promise.reject(error);
    }
);

export default api;

import { api } from './axios';
import type { LoginResponse, RefreshResponse } from '../types';

export interface RegisterPayload {
    email: string;
    password: string;
}

export interface LoginPayload {
    email: string;
    password: string;
}

export const authApi = {
    register: async (payload: RegisterPayload): Promise<void> => {
        await api.post('/auth/register', payload);
    },
    login: async (payload: LoginPayload): Promise<LoginResponse> => {
        const { data } = await api.post<LoginResponse>('/auth/login', payload);
        return data;
    },

    logout: async (): Promise<void> => {
        await api.post('/auth/logout');
    },
    
    refresh: async (): Promise<RefreshResponse> => {
        const { data } = await api.post<RefreshResponse>('/auth/refresh');
        return data;
    },
};
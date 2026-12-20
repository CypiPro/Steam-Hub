import { api } from './axios';

export const steamAccountsApi = {
  link: async (steamId: string): Promise<void> => {
    await api.post(`/steam-accounts/${steamId}`);
  },

  unlink: async (steamId: string): Promise<void> => {
    await api.delete(`/steam-accounts/${steamId}`);
  },
};
import { defineStore } from 'pinia';
import type { Dog } from '@/types';
import { getJson, apiUrl } from '@/utils';

type Status = 'idle' | 'loading' | 'loaded' | 'error';

interface State {
  items: Dog[];
  status: Status;
  error: string | null;
}

export const useDogsStore = defineStore('dogs', {
  state: (): State => ({
    items: [],
    status: 'idle',
    error: null,
  }),
  getters: {
    byId: (state) => (id: number) => state.items.find(d => d.id === id),
    count: (state) => state.items.length,
  },
  actions: {
    async fetchDogs(params?: Record<string, string | number | boolean | null | undefined | (string | number | boolean)[]>, force = false) {
      if (!params && this.status === 'loaded' && !force) return;
      this.status = 'loading';
      this.error = null;
      try {
        const base = apiUrl('dogs');
        const url = new URL(base, window.location.origin);
        if (params) {
          Object.entries(params).forEach(([key, value]) => {
            if (value === undefined) return;
            if (Array.isArray(value)) {
              value.forEach((v) => url.searchParams.append(key, String(v)));
            } else if (value !== null) {
              url.searchParams.set(key, String(value));
            } else {
              url.searchParams.set(key, 'null');
            }
          });
        }
        const data = await getJson<Dog[]>(url.toString());
        this.items = data;
        this.status = 'loaded';
      } catch (err: any) {
        this.status = 'error';
        this.error = err?.message ?? String(err);
        throw err;
      }
    },
  }
});

import { useSyncExternalStore } from 'react';

export type ThemePreference = 'system' | 'light' | 'dark';

type Listener = () => void;

const listeners = new Set<Listener>();
let preference: ThemePreference = 'system';

export const themeStore = {
  getSnapshot(): ThemePreference {
    return preference;
  },
  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  setPreference(next: ThemePreference) {
    preference = next;
    listeners.forEach((listener) => listener());
  },
};

export function useThemePreference(): ThemePreference {
  return useSyncExternalStore(themeStore.subscribe, themeStore.getSnapshot);
}

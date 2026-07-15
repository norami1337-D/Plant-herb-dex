import { useCallback, useSyncExternalStore } from "react";

/**
 * A tiny persistent set store shared across the app — backs both
 * favorites and the "discovered" collection mechanic.
 */
class SetStore {
  private value: Set<string>;
  private listeners = new Set<() => void>();

  constructor(private key: string) {
    let initial: string[] = [];
    try {
      const raw = localStorage.getItem(key);
      if (raw) initial = JSON.parse(raw);
    } catch {
      initial = [];
    }
    this.value = new Set(initial);
  }

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  getSnapshot = (): Set<string> => this.value;

  toggle(id: string) {
    const next = new Set(this.value);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    this.commit(next);
  }

  add(id: string) {
    if (this.value.has(id)) return;
    const next = new Set(this.value);
    next.add(id);
    this.commit(next);
  }

  private commit(next: Set<string>) {
    this.value = next;
    try {
      localStorage.setItem(this.key, JSON.stringify([...next]));
    } catch {
      // Storage may be unavailable (private mode) — state still works in-memory.
    }
    this.listeners.forEach((listener) => listener());
  }
}

const favoritesStore = new SetStore("herbal-dex:favorites");
const discoveredStore = new SetStore("herbal-dex:discovered");

export function useFavorites() {
  const favorites = useSyncExternalStore(
    favoritesStore.subscribe,
    favoritesStore.getSnapshot
  );
  const toggleFavorite = useCallback((id: string) => favoritesStore.toggle(id), []);
  return { favorites, toggleFavorite };
}

export function useDiscovered() {
  const discovered = useSyncExternalStore(
    discoveredStore.subscribe,
    discoveredStore.getSnapshot
  );
  const markDiscovered = useCallback((id: string) => discoveredStore.add(id), []);
  return { discovered, markDiscovered };
}

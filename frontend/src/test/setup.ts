import '@testing-library/jest-dom';

// Ensure localStorage is available for jotai's atomWithStorage.
// Some jsdom versions expose a localStorage object whose methods are
// non-enumerable getters that Jotai cannot call through its indirection.
if (typeof globalThis.localStorage === 'undefined' || typeof globalThis.localStorage.getItem !== 'function') {
  const store = new Map<string, string>();
  const storage: Storage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => { store.set(key, value); },
    removeItem: (key: string) => { store.delete(key); },
    clear: () => { store.clear(); },
    get length() { return store.size; },
    key: (index: number) => [...store.keys()][index] ?? null,
  };
  Object.defineProperty(globalThis, 'localStorage', { value: storage, writable: true });
}

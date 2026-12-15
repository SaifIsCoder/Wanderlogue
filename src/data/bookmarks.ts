import { useSyncExternalStore } from "react";

const key = "wanderlogue.bookmarks.v1";

function readIds(): string[] {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(value) ? value.filter(id => typeof id === "string") : [];
  } catch {
    return [];
  }
}

let ids = readIds();
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function useBookmarks() {
  return useSyncExternalStore(subscribe, () => ids);
}

export function toggleBookmark(id: string) {
  ids = ids.includes(id) ? ids.filter(item => item !== id) : [...ids, id];
  try {
    localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    // The current tab can still track bookmarks if storage is blocked.
  }
  listeners.forEach(notify => notify());
}

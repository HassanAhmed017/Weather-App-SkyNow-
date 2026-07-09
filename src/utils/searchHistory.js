const STORAGE_KEY = "searchHistory";

export function loadSearchHistory() {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return [];
    }

    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSearchHistory(items) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore quota or privacy-mode storage errors.
  }
}

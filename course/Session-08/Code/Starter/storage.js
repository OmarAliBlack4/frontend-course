const KEY = "supermarket-data";

export function loadData(fallback) {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return saved && Array.isArray(saved.products) ? saved : fallback;
  } catch {
    return fallback;
  }
}

export function saveData(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

const key = 'survival-favorites';
export function getFavorites() {
    try { return JSON.parse(localStorage.getItem(key)) || []; }
    catch { return []; }
}
export function saveFavorites(favorites) {
    localStorage.setItem(key, JSON.stringify(favorites));
}

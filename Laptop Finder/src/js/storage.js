const FAVORITES_KEY = "studentFinderFavorites";
const THEME_KEY = "studentFinderTheme";

export const getFavorites = () => JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
export const saveFavorites = (ids) => localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
export const isFavorite = (id) => getFavorites().includes(Number(id));

export function toggleFavorite(id) {
  const favorites = getFavorites();
  const numberId = Number(id);
  const updated = favorites.includes(numberId) ? favorites.filter(item => item !== numberId) : [...favorites, numberId];
  saveFavorites(updated);
  return updated;
}

export function clearFavorites() {
  saveFavorites([]);
}

export function getTheme() {
  return localStorage.getItem(THEME_KEY) || "saver";
}

export function saveTheme(theme) {
  localStorage.setItem(THEME_KEY, theme);
}

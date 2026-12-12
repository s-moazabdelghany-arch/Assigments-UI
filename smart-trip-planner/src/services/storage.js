const KEY = 'wayfarer-trip-v1';
export const loadTrip = () => { try { const value = localStorage.getItem(KEY); return value ? JSON.parse(value) : null; } catch { return null; } };
export const saveTrip = (state) => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (error) { console.error('Could not save trip locally', error); } };

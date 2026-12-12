export const makeId = () => crypto.randomUUID();
export const formatDuration = (minutes = 0) => `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
export const money = (value, currency = 'EGP') => new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(value || 0);
export const tripTotals = (days) => days.filter((day) => !day.archived).reduce((sum, day) => ({ cost: sum.cost + day.activities.reduce((n, a) => n + Number(a.cost || 0), 0), duration: sum.duration + day.activities.reduce((n, a) => n + Number(a.duration || 0), 0), count: sum.count + day.activities.length }), { cost: 0, duration: 0, count: 0 });
export const dayTotals = (activities) => activities.reduce((sum, a) => ({ cost: sum.cost + Number(a.cost || 0), duration: sum.duration + Number(a.duration || 0) }), { cost: 0, duration: 0 });
export const matchesFilters = (activity, query, tags) => (!query || `${activity.title} ${activity.notes}`.toLowerCase().includes(query.toLowerCase())) && (!tags.length || tags.some((tag) => activity.tags.includes(tag)));
export const isFormElement = (element) => element?.matches('input, textarea, select, button, [contenteditable="true"]');

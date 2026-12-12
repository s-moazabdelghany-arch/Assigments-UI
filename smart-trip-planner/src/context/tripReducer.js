import { makeId } from '../utils/helpers.js';
const stamp = () => new Date().toISOString();
const makeActivity = (activity) => ({ ...activity, id: activity.id || makeId(), version: 1, lastModifiedAt: stamp() });
export const initialState = { trip: { name: 'Cairo & the Coast', destination: 'Egypt', budget: 18000, currency: 'EGP', theme: 'light' }, days: [{ id: makeId(), title: 'Unscheduled ideas', archived: false, version: 1, lastModifiedAt: stamp(), activities: [] }, { id: makeId(), title: 'Day 1 · Cairo', archived: false, version: 1, lastModifiedAt: stamp(), activities: [makeActivity({ title: 'Explore the Egyptian Museum', notes: 'Start early and allow time for the main galleries.', duration: 150, cost: 450, tags: ['Sightseeing', 'Culture'] }), makeActivity({ title: 'Lunch in Downtown', notes: 'Find a local restaurant nearby.', duration: 75, cost: 300, tags: ['Food'] })] }, { id: makeId(), title: 'Day 2 · Giza', archived: false, version: 1, lastModifiedAt: stamp(), activities: [makeActivity({ title: 'Giza Plateau', notes: 'Visit the pyramids and Sphinx.', duration: 240, cost: 900, tags: ['Sightseeing'] })] }], pending: [], hydrated: false, toast: null, conflict: null };
export function tripReducer(state, action) {
  switch (action.type) {
    case 'HYDRATE': return { ...action.state, hydrated: true };
    case 'ADD_DAY': return { ...state, days: [...state.days, { id: makeId(), title: action.title || `Day ${state.days.length}`, archived: false, version: 1, lastModifiedAt: stamp(), activities: [] }] };
    case 'UPDATE_DAY': return { ...state, days: state.days.map((day) => day.id === action.id ? { ...day, ...action.updates, version: day.version + 1, lastModifiedAt: stamp() } : day) };
    case 'ARCHIVE_DAY': return { ...state, days: state.days.map((day) => day.id === action.id ? { ...day, archived: true, version: day.version + 1, lastModifiedAt: stamp() } : day) };
    case 'ADD_ACTIVITY': return { ...state, days: state.days.map((day) => day.id === action.dayId ? { ...day, activities: [...day.activities, makeActivity(action.activity)], version: day.version + 1, lastModifiedAt: stamp() } : day) };
    case 'RESOLVE_SERVER_DAY': return { ...state, days: state.days.map((day) => day.id === action.day.id ? { ...action.day } : day) };
    case 'RESOLVE_SERVER_ACTIVITY': return { ...state, days: state.days.map((day) => ({ ...day, activities: day.activities.map((activity) => activity.id === action.activity.id ? { ...action.activity } : activity) })) };
    case 'UPDATE_ACTIVITY': return { ...state, days: state.days.map((day) => day.activities.some((activity) => activity.id === action.id) ? { ...day, version: day.version + 1, lastModifiedAt: stamp(), activities: day.activities.map((activity) => activity.id === action.id ? { ...activity, ...action.updates, version: activity.version + 1, lastModifiedAt: stamp() } : activity) } : day) };
    case 'DELETE_ACTIVITY': return { ...state, days: state.days.map((day) => day.activities.some((activity) => activity.id === action.id) ? { ...day, version: day.version + 1, lastModifiedAt: stamp(), activities: day.activities.filter((activity) => activity.id !== action.id) } : day) };
    case 'MOVE_ACTIVITY': {
      let moved;
      const days = state.days.map((day) => ({ ...day, activities: day.activities.filter((activity) => { if (activity.id === action.id) { moved = activity; return false; } return true; }) }));
      if (!moved || !days.some((day) => day.id === action.toDayId)) return state;
      return { ...state, days: days.map((day) => day.id === action.toDayId || state.days.find((original) => original.id === day.id)?.activities.some((activity) => activity.id === action.id) ? { ...day, version: day.version + 1, lastModifiedAt: stamp(), activities: day.id === action.toDayId ? [...day.activities.slice(0, action.index ?? day.activities.length), { ...moved, version: moved.version + 1, lastModifiedAt: stamp() }, ...day.activities.slice(action.index ?? day.activities.length)] : day.activities } : day) };
    }
    case 'SET_TRIP': return { ...state, trip: { ...state.trip, ...action.updates } };
    case 'SET_TOAST': return { ...state, toast: action.toast };
    case 'QUEUE': return { ...state, pending: [...state.pending, action.mutation] };
    case 'CLEAR_PENDING': return { ...state, pending: [] };
    case 'REMOVE_PENDING': return { ...state, pending: state.pending.filter((item) => item.id !== action.id) };
    case 'SET_CONFLICT': return { ...state, conflict: action.conflict };
    case 'SEED': return { ...state, days: action.days, trip: { ...state.trip, ...action.trip } };
    default: return state;
  }
}

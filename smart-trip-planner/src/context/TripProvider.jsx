import * as React from 'react';
import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { initialState, tripReducer } from './tripReducer.js';
import { loadTrip, saveTrip } from '../services/storage.js';
import { syncMutation } from '../services/api.js';
const TripContext = createContext(null);
export function TripProvider({ children }) {
  const [state, dispatch] = useReducer(tripReducer, initialState);
  const [history, setHistory] = useState({ past: [], future: [] });
  const stateRef = useRef(state);
  stateRef.current = state;
  const snapshots = useRef(new Map());
  useEffect(() => { const saved = loadTrip(); dispatch({ type: 'HYDRATE', state: saved ? { ...initialState, ...saved, hydrated: true } : { ...initialState, hydrated: true } }); }, []);
  useEffect(() => { if (state.hydrated) saveTrip(state); }, [state]);
  const act = useCallback((action) => {
    const before = stateRef.current;
    const preparedAction = action.type === 'ADD_ACTIVITY' ? { ...action, activity: { ...action.activity, id: action.activity.id || crypto.randomUUID() } } : action;
    const mutationId = crypto.randomUUID();
    const optimistic = ['ADD_ACTIVITY', 'UPDATE_ACTIVITY', 'DELETE_ACTIVITY', 'MOVE_ACTIVITY', 'UPDATE_DAY', 'ARCHIVE_DAY'].includes(preparedAction.type);
    if (optimistic) {
      snapshots.current.set(mutationId, before);
      const entity = preparedAction.type.includes('ACTIVITY') || preparedAction.type === 'MOVE_ACTIVITY' ? before.days.flatMap((day) => day.activities).find((item) => item.id === preparedAction.id) || preparedAction.activity : before.days.find((day) => day.id === preparedAction.id);
      dispatch({ type: 'QUEUE', mutation: { id: mutationId, action: preparedAction, entity, entityType: ['UPDATE_DAY', 'ARCHIVE_DAY'].includes(preparedAction.type) ? 'day' : 'activity', createdAt: new Date().toISOString() } });
    }
    setHistory((current) => ({ past: [...current.past.slice(-39), before], future: [] }));
    dispatch(preparedAction);
  }, []);
  const undo = useCallback(() => setHistory((current) => { if (!current.past.length) return current; dispatch({ type: 'HYDRATE', state: current.past.at(-1) }); return { past: current.past.slice(0, -1), future: [stateRef.current, ...current.future] }; }), []);
  const redo = useCallback(() => setHistory((current) => { if (!current.future.length) return current; dispatch({ type: 'HYDRATE', state: current.future[0] }); return { past: [...current.past, stateRef.current], future: current.future.slice(1) }; }), []);
  const sync = useCallback(async () => {
    const pending = [...stateRef.current.pending];
    if (!navigator.onLine || !pending.length) return;
    for (const mutation of pending) {
      try {
        await syncMutation(mutation);
        dispatch({ type: 'REMOVE_PENDING', id: mutation.id });
        snapshots.current.delete(mutation.id);
      } catch (error) {
        if (error.status === 409) {
          const localDay = mutation.entityType === 'day' ? stateRef.current.days.find((day) => day.id === mutation.entity?.id) : stateRef.current.days.find((day) => day.activities.some((activity) => activity.id === mutation.entity?.id));
          const localActivity = mutation.entityType === 'day' ? localDay : localDay?.activities.find((activity) => activity.id === mutation.entity?.id) || mutation.entity;
          const local = localActivity ? { ...localActivity, dayTitle: mutation.entityType === 'day' ? localActivity.title : localDay?.title || 'Unscheduled' } : mutation.entity;
          dispatch({ type: 'SET_CONFLICT', conflict: { mutation, local, server: { ...error.body.serverVersion, dayTitle: error.body.serverVersion.dayTitle || local?.dayTitle } } });
          dispatch({ type: 'SET_TOAST', toast: 'A sync conflict needs your attention.' });
          return;
        }
        if (error.status === 500) {
          const snapshot = snapshots.current.get(mutation.id);
          if (snapshot) dispatch({ type: 'HYDRATE', state: snapshot });
          dispatch({ type: 'CLEAR_PENDING' });
          snapshots.current.clear();
          dispatch({ type: 'SET_TOAST', toast: 'The server could not save this change. The previous version was restored.' });
          return;
        }
        dispatch({ type: 'SET_TOAST', toast: 'Sync failed. Your changes remain saved on this device.' });
        return;
      }
    }
  }, []);
  const resolveConflict = useCallback((useServer) => {
    const conflict = stateRef.current.conflict;
    if (!conflict) return;
    if (useServer && conflict.local?.id) dispatch({ type: conflict.mutation.entityType === 'day' ? 'RESOLVE_SERVER_DAY' : 'RESOLVE_SERVER_ACTIVITY', ...(conflict.mutation.entityType === 'day' ? { day: conflict.server } : { activity: conflict.server }) });
    dispatch({ type: 'REMOVE_PENDING', id: conflict.mutation.id });
    dispatch({ type: 'SET_CONFLICT', conflict: null });
    if (!useServer) dispatch({ type: 'QUEUE', mutation: { ...conflict.mutation, id: crypto.randomUUID(), entity: { ...conflict.local, version: conflict.server.version } } });
  }, []);
  useEffect(() => { const online = () => sync(); window.addEventListener('online', online); const timer = window.setInterval(sync, 45000); return () => { window.removeEventListener('online', online); window.clearInterval(timer); }; }, [sync]);
  const value = useMemo(() => ({ state, dispatch: act, undo, redo, canUndo: history.past.length > 0, canRedo: history.future.length > 0, sync, resolveConflict }), [state, act, undo, redo, history, sync, resolveConflict]);
  return <TripContext.Provider value={value}>{children}</TripContext.Provider>;
}
export const useTrip = () => { const context = useContext(TripContext); if (!context) throw new Error('useTrip must be used inside TripProvider'); return context; };

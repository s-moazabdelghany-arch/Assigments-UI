import * as React from 'react';
import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Toolbar from './components/Toolbar.jsx';
import ItineraryBoard from './components/ItineraryBoard.jsx';
import Toast from './components/Toast.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import ConfirmDialog from './components/ConfirmDialog.jsx';
import { useTrip } from './context/TripProvider.jsx';
import { setMockMode } from './mocks/handlers.js';
const ActivityDetailModal = lazy(() => import('./components/ActivityDetailModal.jsx'));
const ConflictModal = lazy(() => import('./components/ConflictModal.jsx'));
export default function App() {
  const { state, dispatch, undo, redo, resolveConflict, sync } = useTrip();
  const [query, setQuery] = useState(() => new URLSearchParams(window.location.search).get('q') || '');
  const [tags, setTags] = useState(() => new URLSearchParams(window.location.search).getAll('tag'));
  const [modal, setModal] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [dragged, setDragged] = useState(null);
  useEffect(() => { document.documentElement.dataset.theme = state.trip.theme || 'light'; }, [state.trip.theme]);
  useEffect(() => {
    const key = (event) => {
      const typing = event.target.matches('input, textarea, select, [contenteditable="true"]');
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z' && !typing) { event.preventDefault(); undo(); }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'y' && !typing) { event.preventDefault(); redo(); }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'n' && !typing) { event.preventDefault(); const day = state.days.find((item) => !item.archived); if (day) setModal({ dayId: day.id }); }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [undo, redo, state.days]);
  const closeModal = useCallback(() => setModal(null), []);
  const handlers = useMemo(() => ({
    rename: (id, title) => dispatch({ type: 'UPDATE_DAY', id, updates: { title } }),
    archive: (id) => dispatch({ type: 'ARCHIVE_DAY', id }),
    add: (dayId) => setModal({ dayId }),
    edit: (activity) => setModal({ activity, dayId: state.days.find((day) => day.activities.some((item) => item.id === activity.id))?.id }),
    remove: (activity) => setDeleteTarget(activity),
    dragStart: (event, id) => { setDragged(id); event.dataTransfer.effectAllowed = 'move'; event.dataTransfer.setData('text/plain', id); },
    drop: (event, dayId) => { const id = event.dataTransfer.getData('text/plain') || dragged; if (id) { dispatch({ type: 'MOVE_ACTIVITY', id, toDayId: dayId }); dispatch({ type: 'SET_TOAST', toast: 'Activity moved to another day.' }); } setDragged(null); },
    move: (id, direction) => {
      const dayIndex = state.days.findIndex((item) => item.activities.some((activity) => activity.id === id));
      if (dayIndex < 0) return;
      const day = state.days[dayIndex];
      const index = day.activities.findIndex((activity) => activity.id === id);
      if (direction === 'previous-day' || direction === 'next-day') {
        const targetDay = state.days[dayIndex + (direction === 'next-day' ? 1 : -1)];
        if (targetDay && !targetDay.archived) { dispatch({ type: 'MOVE_ACTIVITY', id, toDayId: targetDay.id }); dispatch({ type: 'SET_TOAST', toast: `Activity moved to ${targetDay.title}.` }); }
        return;
      }
      const target = day.activities[index + direction];
      if (target) { dispatch({ type: 'MOVE_ACTIVITY', id, toDayId: day.id, index: index + direction }); dispatch({ type: 'SET_TOAST', toast: 'Activity order updated.' }); }
    },
    dropCard: (event, dayId, index) => { event.preventDefault(); const id = event.dataTransfer.getData('text/plain') || dragged; if (id) { dispatch({ type: 'MOVE_ACTIVITY', id, toDayId: dayId, index }); dispatch({ type: 'SET_TOAST', toast: 'Activity order updated.' }); } setDragged(null); }
  }), [dispatch, state.days, dragged]);
  const saveActivity = (activity) => { if (modal.activity) dispatch({ type: 'UPDATE_ACTIVITY', id: modal.activity.id, updates: activity }); else dispatch({ type: 'ADD_ACTIVITY', dayId: modal.dayId, activity }); setModal(null); };
  const seed = async () => {
    const { default: seedData } = await import('./seedData.json');
    dispatch({ type: 'SEED', days: seedData.days, trip: seedData.trip });
    dispatch({ type: 'SET_TOAST', toast: `Loaded ${seedData.days.reduce((sum, day) => sum + day.activities.length, 0)} sample activities.` });
  };
  if (!state.hydrated) return <main className="loading-screen"><div className="skeleton wide" /><div className="skeleton" /><div className="skeleton" /></main>;
  return <ErrorBoundary><div className="app-shell" id="top"><Header /><main className="workspace"><div className="section-heading"><div><span className="eyebrow">THE OVERVIEW</span><h2>Your itinerary</h2><p>Shape the days. Make room for the moments.</p></div><div className="heading-actions"><button className="secondary" onClick={seed}>Load 500+ demo activities</button><button className="primary" onClick={() => dispatch({ type: 'ADD_DAY', title: `Day ${state.days.length}` })}>＋ Add day</button></div></div><Toolbar query={query} setQuery={setQuery} tags={tags} setTags={setTags} /><ItineraryBoard days={state.days} currency={state.trip.currency} query={query} tags={tags} handlers={handlers} />{!state.days.some((day) => !day.archived) && <div className="empty-board">No active days yet. Add a day to start planning.</div>}<footer className="footer-note"><span>● Saved on this device</span><span>{state.pending.length ? `${state.pending.length} changes waiting to sync` : 'All changes synced'}</span><button className="text-button" onClick={() => sync()}>Sync now</button><label className="mock-control">Test sync <select aria-label="Mock server response" onChange={(event) => setMockMode(event.target.value)}><option value="success">Success</option><option value="500">HTTP 500</option><option value="409">HTTP 409</option></select></label></footer></main><Toast message={state.toast} onClose={() => dispatch({ type: 'SET_TOAST', toast: null })} />{modal && <Suspense fallback={<div className="modal-loading">Loading activity editor…</div>}><ActivityDetailModal activity={modal.activity} onSave={saveActivity} onClose={closeModal} /></Suspense>}{deleteTarget && <ConfirmDialog title="Delete this activity?" message={`“${deleteTarget.title}” will be removed from your itinerary.`} onCancel={() => setDeleteTarget(null)} onConfirm={() => { dispatch({ type: 'DELETE_ACTIVITY', id: deleteTarget.id }); setDeleteTarget(null); }} />}{state.conflict && <Suspense fallback={<div className="modal-loading">Loading conflict details…</div>}><ConflictModal local={state.conflict.local} server={state.conflict.server} onKeep={() => resolveConflict(false)} onUseServer={() => resolveConflict(true)} /></Suspense>}</div></ErrorBoundary>;
}

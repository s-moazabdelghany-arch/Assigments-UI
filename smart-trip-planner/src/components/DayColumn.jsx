import * as React from 'react';
import { useMemo, useState } from 'react';
import ActivityCard from './ActivityCard.jsx';
import InlineEditor from './InlineEditor.jsx';
import { dayTotals, formatDuration, matchesFilters, money } from '../utils/helpers.js';
export default function DayColumn({ day, currency, query, tags, onRename, onArchive, onAdd, onEdit, onDelete, onDragStart, onDrop, onMove, onDropCard }) {
  const [editing, setEditing] = useState(false);
  const [over, setOver] = useState(false);
  const [scrollState, setScrollState] = useState({ key: '', top: 0 });
  const totals = useMemo(() => dayTotals(day.activities), [day.activities]);
  const visible = useMemo(() => day.activities.filter((activity) => matchesFilters(activity, query, tags)), [day.activities, query, tags]);
  const virtualized = visible.length > 30;
  const filterKey = `${query}::${tags.join('|')}`;
  const scrollTop = scrollState.key === filterKey ? scrollState.top : 0;
  const rowHeight = 190;
  const viewportHeight = 570;
  const startIndex = virtualized ? Math.max(0, Math.floor(scrollTop / rowHeight) - 1) : 0;
  const endIndex = virtualized ? Math.min(visible.length, startIndex + Math.ceil(viewportHeight / rowHeight) + 2) : visible.length;
  const rendered = visible.slice(startIndex, endIndex);
  return <section className={`day-column ${over ? 'drop-active' : ''}`} onDragOver={(event) => { event.preventDefault(); setOver(true); }} onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOver(false); }} onDrop={(event) => { event.preventDefault(); setOver(false); onDrop(event, day.id); }} aria-label={day.title}>
    <div className="day-header"><div className="day-title-row"><span className="day-dot" />{editing ? <InlineEditor value={day.title} onSave={(value) => { onRename(value); setEditing(false); }} onCancel={() => setEditing(false)} /> : <h2>{day.title}</h2>}<button className="more-button" onClick={() => setEditing(true)} aria-label={`Rename ${day.title}`}>✎</button><button className="more-button" onClick={onArchive} aria-label={`Archive ${day.title}`}>•••</button></div><div className="day-totals"><span>◷ {formatDuration(totals.duration)}</span><b>{money(totals.cost, currency)}</b></div>{totals.duration > 720 && <p className="overpacked" role="status" aria-live="polite">⚠ Overpacked day · over 12 hours</p>}</div>
    <div key={filterKey} className={virtualized ? "activity-list virtual-list" : "activity-list"} onScroll={virtualized ? (event) => setScrollState({ key: filterKey, top: event.currentTarget.scrollTop }) : undefined} style={virtualized ? { height: viewportHeight, overflowY: "auto" } : undefined}><div className={virtualized ? "virtual-spacer" : "activity-items"} style={virtualized ? { height: visible.length * rowHeight, position: "relative" } : undefined}>{rendered.map((activity, offset) => <div key={activity.id} style={virtualized ? { position: "absolute", top: (startIndex + offset) * rowHeight, left: 0, right: 0, height: rowHeight } : undefined}><ActivityCard key={activity.id} activity={activity} currency={currency} onEdit={() => onEdit(activity)} onDelete={() => onDelete(activity)} onDragStart={onDragStart} onMove={onMove} onDropCard={(event) => onDropCard(event, day.id, day.activities.findIndex((item) => item.id === activity.id))} /></div>)}</div>{!visible.length && <div className="empty-column">{day.activities.length ? 'No activities match these filters.' : 'Your day is looking open.'}</div>}</div>
    <button className="add-activity" onClick={onAdd}>＋ Add activity</button>
  </section>;
}

import * as React from 'react';
import { memo } from 'react';
import { money, formatDuration } from '../utils/helpers.js';
function ActivityCard({ activity, currency, onEdit, onDelete, onDragStart, onMove, onDropCard }) {
  return <article className="activity-card" draggable onDragStart={(event) => onDragStart(event, activity.id)} onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.stopPropagation(); onDropCard(event); }} onKeyDown={(event) => { if (event.altKey && event.key === 'ArrowDown') { event.preventDefault(); onMove(activity.id, 1); } if (event.altKey && event.key === 'ArrowUp') { event.preventDefault(); onMove(activity.id, -1); } if (event.altKey && event.key === 'ArrowLeft') { event.preventDefault(); onMove(activity.id, 'previous-day'); } if (event.altKey && event.key === 'ArrowRight') { event.preventDefault(); onMove(activity.id, 'next-day'); } }} tabIndex="0" aria-label={`${activity.title}. Use Alt and arrow keys to reorder.`}>
    <div className="card-top"><span className="drag-handle" aria-hidden="true">⠿</span><div className="card-tags">{activity.tags?.slice(0, 2).map((tag) => <span key={tag} className="mini-tag">{tag}</span>)}</div><button className="more-button" onClick={onEdit} aria-label={`Edit ${activity.title}`}>•••</button></div><h3>{activity.title}</h3>{activity.notes && <p className="activity-notes">{activity.notes}</p>}<div className="card-meta"><span>◷ {formatDuration(Number(activity.duration))}</span><b>{money(activity.cost, currency)}</b></div><div className="card-actions"><button onClick={onEdit}>Edit details</button><button onClick={onDelete}>Delete</button></div>
  </article>;
}
export default memo(ActivityCard);

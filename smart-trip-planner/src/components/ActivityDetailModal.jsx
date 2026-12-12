import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import { validateActivity } from '../utils/validators.js';
const blank = { title: '', notes: '', duration: 60, cost: 0, tags: [] };
const categories = ['Food', 'Sightseeing', 'Transit', 'Hotel', 'Culture', 'Shopping'];
export default function ActivityDetailModal({ activity, onSave, onClose }) {
  const [form, setForm] = useState(() => activity || blank);
  const [errors, setErrors] = useState({});
  const first = useRef(null);
  const panel = useRef(null);
  useEffect(() => {
    first.current?.focus();
    const key = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'Tab' && panel.current) {
        const items = [...panel.current.querySelectorAll('button, input, textarea, select, [tabindex]:not([tabindex="-1"])')].filter((item) => !item.disabled);
        if (!items.length) return;
        const firstItem = items[0];
        const lastItem = items.at(-1);
        if (event.shiftKey && document.activeElement === firstItem) { event.preventDefault(); lastItem.focus(); }
        else if (!event.shiftKey && document.activeElement === lastItem) { event.preventDefault(); firstItem.focus(); }
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [onClose]);
  const update = (key, value) => setForm((old) => ({ ...old, [key]: value }));
  const submit = (event) => {
    event.preventDefault();
    const next = validateActivity(form);
    setErrors(next);
    if (!Object.keys(next).length) onSave({ ...form, duration: Number(form.duration), cost: Number(form.cost) });
  };
  return <div className="modal-backdrop"><section ref={panel} className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="activity-title" tabIndex="-1"><div className="modal-heading"><div><span className="eyebrow">ITINERARY ACTIVITY</span><h2 id="activity-title">{activity ? 'Edit activity' : 'Add an activity'}</h2></div><button className="icon-button" onClick={onClose} aria-label="Close activity editor">×</button></div><form onSubmit={submit}><label>Activity title<input ref={first} value={form.title} onChange={(event) => update('title', event.target.value)} placeholder="e.g. Visit the Citadel" aria-invalid={Boolean(errors.title)} />{errors.title && <small className="field-error">{errors.title}</small>}</label><label>Notes<textarea rows="3" value={form.notes} onChange={(event) => update('notes', event.target.value)} placeholder="Add useful details..." /></label><div className="two-fields"><label>Duration (minutes)<input type="number" min="0" value={form.duration} onChange={(event) => update('duration', event.target.value)} aria-invalid={Boolean(errors.duration)} />{errors.duration && <small className="field-error">{errors.duration}</small>}</label><label>Estimated cost<input type="number" min="0" step="0.01" value={form.cost} onChange={(event) => update('cost', event.target.value)} aria-invalid={Boolean(errors.cost)} />{errors.cost && <small className="field-error">{errors.cost}</small>}</label></div><fieldset><legend>Category tags</legend><div className="tag-picker">{categories.map((tag) => <button type="button" key={tag} className={form.tags.includes(tag) ? 'tag active' : 'tag'} aria-pressed={form.tags.includes(tag)} onClick={() => update('tags', form.tags.includes(tag) ? form.tags.filter((item) => item !== tag) : [...form.tags, tag])}>{tag}</button>)}</div></fieldset><div className="modal-actions"><button type="button" className="secondary" onClick={onClose}>Cancel</button><button className="primary">Save activity</button></div></form></section></div>;
}

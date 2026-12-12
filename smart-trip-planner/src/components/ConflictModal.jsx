import * as React from 'react';
import { useEffect, useRef } from 'react';
export default function ConflictModal({ local, server, onKeep, onUseServer }) {
  const panel = useRef(null);
  useEffect(() => {
    const first = panel.current?.querySelector('button');
    first?.focus();
    const key = (event) => {
      if (event.key === 'Escape') onUseServer();
      if (event.key === 'Tab' && panel.current) {
        const items = [...panel.current.querySelectorAll('button')];
        if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items.at(-1).focus(); }
        else if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventDefault(); items[0].focus(); }
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [onUseServer]);
  const fields = ['title', 'cost', 'duration', 'dayTitle', 'notes', 'archived'];
  return <div className="modal-backdrop"><section ref={panel} className="dialog" role="dialog" aria-modal="true" aria-labelledby="conflict-title"><span className="eyebrow">SYNC CONFLICT</span><h2 id="conflict-title">Two versions were found</h2><p>Compare the local draft with the server copy and choose which version to keep.</p><div className="compare"><div><b>Your version</b>{fields.map((field) => <p className={local?.[field] !== server?.[field] ? 'different-field' : ''} key={field}><strong>{field}:</strong> {local?.[field] ?? '—'}</p>)}</div><div><b>Server version</b>{fields.map((field) => <p className={local?.[field] !== server?.[field] ? 'different-field' : ''} key={field}><strong>{field}:</strong> {server?.[field] ?? '—'}</p>)}</div></div><div className="modal-actions"><button className="secondary" onClick={onUseServer}>Use Server Version</button><button className="primary" onClick={onKeep}>Keep My Version</button></div></section></div>;
}

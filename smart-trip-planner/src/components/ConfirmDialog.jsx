import * as React from 'react';
import { useEffect, useRef } from 'react';
export default function ConfirmDialog({ title, message, onConfirm, onCancel }) {
  const panel = useRef(null);
  useEffect(() => {
    panel.current?.querySelector('button')?.focus();
    const key = (event) => {
      if (event.key === 'Escape') onCancel();
      if (event.key === 'Tab' && panel.current) {
        const items = [...panel.current.querySelectorAll('button')];
        if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items.at(-1).focus(); }
        else if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventDefault(); items[0].focus(); }
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [onCancel]);
  return <div className="modal-backdrop"><section ref={panel} className="dialog" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title"><h2 id="confirm-title">{title}</h2><p>{message}</p><div className="modal-actions"><button className="secondary" onClick={onCancel}>Cancel</button><button className="danger" onClick={onConfirm}>Delete</button></div></section></div>;
}

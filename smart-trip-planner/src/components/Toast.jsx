import * as React from 'react';
export default function Toast({ message, onClose }) { if (!message) return null; return <div className="toast" role="status" aria-live="polite">{message}<button onClick={onClose} aria-label="Dismiss notification">×</button></div>; }

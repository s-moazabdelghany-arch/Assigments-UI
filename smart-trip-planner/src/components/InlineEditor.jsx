import * as React from 'react';
import { useState } from 'react';
export default function InlineEditor({ value, onSave, onCancel }) { const [text, setText] = useState(value); return <form className="inline-editor" onSubmit={(e) => { e.preventDefault(); if (text.trim()) onSave(text.trim()); }}><input autoFocus value={text} onChange={(e) => setText(e.target.value)} aria-label="Day name" /><button aria-label="Save day name">✓</button><button type="button" onClick={onCancel} aria-label="Cancel editing">×</button></form>; }

export async function syncMutation(payload) {
  const response = await fetch('/api/mutations', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  let body = {};
  try { body = await response.json(); } catch { body = {}; }
  if (!response.ok) { const error = new Error(`Sync failed (${response.status})`); error.status = response.status; error.body = body; throw error; }
  return body;
}

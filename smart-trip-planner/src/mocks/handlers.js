import { http, HttpResponse, delay } from 'msw';
let mode = 'success';
const versions = new Map();
export const setMockMode = (nextMode) => { mode = nextMode; };
export const handlers = [http.post('/api/mutations', async ({ request }) => {
  await delay(650);
  const mutation = await request.json();
  if (mode === '500') return new HttpResponse(null, { status: 500 });
  if (mode === '409') return HttpResponse.json({ serverVersion: { ...mutation.entity, title: `${mutation.entity?.title || 'Activity'} (server)`, dayTitle: 'Server itinerary day', version: (mutation.entity?.version || 1) + 1 } }, { status: 409 });
  if (mutation.entity?.id) versions.set(mutation.entity.id, mutation.entity.version || 1);
  return HttpResponse.json({ ok: true, savedAt: new Date().toISOString() });
})];

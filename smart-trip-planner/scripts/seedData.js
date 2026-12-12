import { randomUUID } from 'node:crypto';
import { writeFileSync } from 'node:fs';
const categories = ['Food', 'Sightseeing', 'Transit', 'Hotel', 'Culture', 'Shopping'];
const cities = ['Cairo', 'Alexandria', 'Luxor', 'Aswan', 'Dahab', 'Siwa'];
const days = Array.from({ length: 12 }, (_, index) => ({ id: randomUUID(), title: `Day ${index + 1} · ${cities[index % cities.length]}`, archived: false, version: 1, lastModifiedAt: new Date().toISOString(), activities: Array.from({ length: 42 }, (_, item) => ({ id: randomUUID(), title: `${['Explore', 'Visit', 'Enjoy', 'Discover', 'Walk through'][item % 5]} ${['local market', 'historic district', 'museum', 'waterfront', 'heritage site', 'local café'][item % 6]}`, notes: 'A sample activity for testing itinerary performance and filtering.', duration: 30 + (item % 5) * 30, cost: 100 + (item % 9) * 75, tags: [categories[item % categories.length]], version: 1, lastModifiedAt: new Date().toISOString() })) }));
const data = { trip: { name: 'Seeded Explorer Trip', destination: 'Egypt', budget: 50000, currency: 'EGP', theme: 'light' }, days, pending: [], hydrated: true };
writeFileSync(new URL('../src/seedData.json', import.meta.url), JSON.stringify(data, null, 2));
console.log(`Created ${days.reduce((sum, day) => sum + day.activities.length, 0)} activities in src/seedData.json.`);

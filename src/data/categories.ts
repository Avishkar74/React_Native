import type { Category } from '../types/category';

// TEMPORARY (A9 checkpoint): used only by the category screen until A10 moves it to Supabase.
// ids match the seeded database ids on a fresh project. Removed in A10.
const img = (seed: string) => `https://picsum.photos/seed/${seed}/300/300`;

export const categories: Category[] = [
  { id: '1', name: 'Stationery', image: img('campus-stationery') },
  { id: '2', name: 'Snacks', image: img('campus-snacks') },
  { id: '3', name: 'Study Gear', image: img('campus-studygear') },
  { id: '4', name: 'Bottles', image: img('campus-bottles') },
  { id: '5', name: 'Room Essentials', image: img('campus-room') },
];

const EVENTS_STORAGE_KEY = 'sanjib_events_db';
const REGS_STORAGE_KEY = 'sanjib_regs_db';

export const EVENT_TYPES = ['Technical', 'Workshop', 'Cultural', 'Seminar', 'Sports'];

export const INITIAL_EVENTS = [
  {
    id: 'EV-01',
    title: 'CodeSprint 2026',
    category: 'Technical',
    date: '2026-12-23',
    venue: 'Main Auditorium',
    organizer: 'BCA Tech Forum',
    capacity: 100,
    summary: 'Team-based competitive programming and web build challenge.'
  },
  {
    id: 'EV-02',
    title: 'Full-Stack JavaScript Lab',
    category: 'Workshop',
    date: '2026-12-29',
    venue: 'Computer Lab 3',
    organizer: 'Web Dev Society',
    capacity: 60,
    summary: 'Practical workshop on React Router, Hooks, and REST APIs.'
  },
  {
    id: 'EV-03',
    title: 'Winter Cultural Night',
    category: 'Cultural',
    date: '2027-01-06',
    venue: 'Open Air Stage',
    organizer: 'Cultural Club',
    capacity: 300,
    summary: 'Evening of student music, dance, and drama performances.'
  },
  {
    id: 'EV-04',
    title: 'Cloud & DevOps Intro',
    category: 'Seminar',
    date: '2027-01-14',
    venue: 'Seminar Hall 2',
    organizer: 'Computer Application Dept',
    capacity: 80,
    summary: 'Guest session on modern deployment workflows with GitHub and Vercel.'
  },
  {
    id: 'EV-05',
    title: 'Inter-Year Football Cup',
    category: 'Sports',
    date: '2027-01-20',
    venue: 'College Ground',
    organizer: 'Sports Cell',
    capacity: 120,
    summary: '7-a-side knockout football tournament for all batches.'
  }
];

export function readEvents() {
  try {
    const raw = localStorage.getItem(EVENTS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(INITIAL_EVENTS));
      return INITIAL_EVENTS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_EVENTS;
  }
}

export function writeEvents(events) {
  localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(events));
}

export function readRegistrations() {
  try {
    const raw = localStorage.getItem(REGS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function writeRegistrations(regs) {
  localStorage.setItem(REGS_STORAGE_KEY, JSON.stringify(regs));
}

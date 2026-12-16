import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { EVENT_TYPES } from '../data/eventDb';

export default function EventEditor({ events, onSave }) {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const existing = eventId ? events.find((e) => e.id === eventId) : null;

  const [title, setTitle] = useState(existing?.title || '');
  const [category, setCategory] = useState(existing?.category || EVENT_TYPES[0]);
  const [date, setDate] = useState(existing?.date || '');
  const [venue, setVenue] = useState(existing?.venue || '');
  const [organizer, setOrganizer] = useState(existing?.organizer || '');
  const [capacity, setCapacity] = useState(existing?.capacity || 60);
  const [summary, setSummary] = useState(existing?.summary || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      id: existing ? existing.id : `EV-${Date.now()}`,
      title: title.trim(),
      category,
      date,
      venue: venue.trim(),
      organizer: organizer.trim(),
      capacity: Number(capacity) || 60,
      summary: summary.trim()
    });
    navigate('/admin');
  };

  return (
    <div className="border border-gray-300 p-4 bg-white max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-3">{existing ? 'Edit Event' : 'Add Event'}</h1>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="Event Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border border-gray-400 px-2 py-1 text-sm"
          required
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full border border-gray-400 px-2 py-1 text-sm bg-white"
        >
          {EVENT_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full border border-gray-400 px-2 py-1 text-sm"
          required
        />
        <input
          type="text"
          placeholder="Venue"
          value={venue}
          onChange={(e) => setVenue(e.target.value)}
          className="w-full border border-gray-400 px-2 py-1 text-sm"
          required
        />
        <input
          type="text"
          placeholder="Organizer"
          value={organizer}
          onChange={(e) => setOrganizer(e.target.value)}
          className="w-full border border-gray-400 px-2 py-1 text-sm"
          required
        />
        <input
          type="number"
          min="1"
          placeholder="Capacity"
          value={capacity}
          onChange={(e) => setCapacity(e.target.value)}
          className="w-full border border-gray-400 px-2 py-1 text-sm"
          required
        />
        <textarea
          rows="3"
          placeholder="Description"
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          className="w-full border border-gray-400 px-2 py-1 text-sm"
          required
        />

        <div className="flex gap-2">
          <button type="submit" className="border border-gray-800 bg-gray-800 text-white px-3 py-1 text-sm cursor-pointer">
            Save
          </button>
          <button type="button" onClick={() => navigate('/admin')} className="border border-gray-400 px-3 py-1 text-sm cursor-pointer">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

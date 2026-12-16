import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { EVENT_TYPES } from '../data/eventDb';

export default function AllEvents({ events }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = events.filter((ev) => {
    const matchCat = category === 'All' || ev.category === category;
    const q = search.trim().toLowerCase();
    const matchQuery =
      !q ||
      ev.title.toLowerCase().includes(q) ||
      ev.venue.toLowerCase().includes(q) ||
      ev.summary.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">All Events</h1>

      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border border-gray-400 px-2 py-1 text-sm bg-white"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-gray-400 px-2 py-1 text-sm bg-white"
        >
          <option value="All">All Categories</option>
          {EVENT_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <p className="text-xs text-gray-600">
        Showing {filtered.length} of {events.length} events
      </p>

      {filtered.length === 0 ? (
        <p className="text-sm text-gray-600">No events match your search.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((ev) => (
            <div key={ev.id} className="border border-gray-300 p-3 bg-white flex flex-col justify-between">
              <div>
                <p className="text-xs text-gray-500">{ev.category} | {ev.date}</p>
                <h3 className="font-semibold mt-1">{ev.title}</h3>
                <p className="text-xs text-gray-600 mt-1">{ev.venue}</p>
                <p className="text-sm text-gray-700 mt-2">{ev.summary}</p>
              </div>
              <div className="mt-3 pt-2 border-t border-gray-200 flex justify-between text-sm">
                <Link to={`/events/${ev.id}`} className="text-blue-600 underline">Details</Link>
                <Link to={`/register/${ev.id}`} className="text-blue-600 underline">Register</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

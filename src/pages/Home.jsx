import React from 'react';
import { Link } from 'react-router-dom';

export default function Home({ events, registrations }) {
  return (
    <div className="space-y-6">
      <section className="border border-gray-300 p-4 bg-white">
        <h1 className="text-xl font-bold">Campus Event Management System</h1>
        <p className="text-sm text-gray-600 mt-1">
          Browse upcoming college events, register online, and track your registrations.
        </p>
        <div className="flex flex-wrap gap-2 mt-3 text-sm">
          <Link to="/events" className="border border-gray-800 bg-gray-800 text-white px-3 py-1">
            All Events ({events.length})
          </Link>
          <Link to="/student-dashboard" className="border border-gray-400 px-3 py-1">
            Student Dashboard ({registrations.length})
          </Link>
          <Link to="/admin" className="border border-gray-400 px-3 py-1">
            Admin Dashboard
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold mb-2">Upcoming Events</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {events.slice(0, 3).map((ev) => (
            <div key={ev.id} className="border border-gray-300 p-3 bg-white">
              <p className="text-xs text-gray-500">{ev.category} | {ev.date}</p>
              <h3 className="font-semibold mt-1">{ev.title}</h3>
              <p className="text-xs text-gray-600 mt-1">{ev.venue}</p>
              <div className="mt-3 flex gap-3 text-sm">
                <Link to={`/events/${ev.id}`} className="text-blue-600 underline">Details</Link>
                <Link to={`/register/${ev.id}`} className="text-blue-600 underline">Register</Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

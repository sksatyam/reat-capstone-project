import React from 'react';
import { Link } from 'react-router-dom';

export default function StudentDashboard({ events, registrations }) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap justify-between items-center gap-2">
        <h1 className="text-xl font-bold">Student Dashboard</h1>
        <Link to="/register" className="border border-gray-800 bg-gray-800 text-white px-3 py-1 text-sm">
          + Register for Event
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="border border-gray-300 p-3 bg-white">
          <p className="text-xs text-gray-500">Available Events</p>
          <p className="text-xl font-bold">{events.length}</p>
          <Link to="/events" className="text-sm text-blue-600 underline">View All Events</Link>
        </div>
        <div className="border border-gray-300 p-3 bg-white">
          <p className="text-xs text-gray-500">My Registrations</p>
          <p className="text-xl font-bold">{registrations.length}</p>
          <Link to="/my-registrations" className="text-sm text-blue-600 underline">View My Registrations</Link>
        </div>
      </div>

      <div className="border border-gray-300 p-4 bg-white">
        <h2 className="font-bold mb-2">Recent Registrations</h2>
        {registrations.length === 0 ? (
          <p className="text-sm text-gray-600">No registrations yet.</p>
        ) : (
          <ul className="divide-y divide-gray-200 text-sm">
            {registrations.slice(-5).map((r) => (
              <li key={r.id} className="py-2 flex justify-between">
                <span><strong>{r.eventTitle}</strong> - {r.studentName} ({r.rollNo})</span>
                <span className="text-gray-500">{r.eventDate}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

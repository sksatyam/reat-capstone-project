import React from 'react';
import { Link } from 'react-router-dom';

export default function MyRegistrations({ registrations, onCancel }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">My Registrations ({registrations.length})</h1>
        <Link to="/register" className="border border-gray-800 bg-gray-800 text-white px-3 py-1 text-sm">
          + Register
        </Link>
      </div>

      {registrations.length === 0 ? (
        <p className="text-sm text-gray-600">No registrations found.</p>
      ) : (
        <div className="space-y-2">
          {registrations.map((r) => (
            <div key={r.id} className="border border-gray-300 p-3 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="text-sm">
                <p className="font-semibold">{r.eventTitle}</p>
                <p className="text-xs text-gray-600">
                  {r.eventDate} | {r.eventVenue} | {r.studentName} ({r.rollNo})
                </p>
              </div>
              <button
                type="button"
                onClick={() => onCancel(r.id)}
                className="border border-red-400 text-red-700 px-2 py-1 text-xs self-start sm:self-center cursor-pointer"
              >
                Cancel
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

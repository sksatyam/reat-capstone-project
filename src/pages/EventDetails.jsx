import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

export default function EventDetails({ events, registrations }) {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const ev = events.find((item) => item.id === eventId);

  if (!ev) {
    return (
      <div className="border border-gray-300 p-4 bg-white">
        <h2 className="font-bold">Event Not Found</h2>
        <Link to="/events" className="text-sm text-blue-600 underline">Back to All Events</Link>
      </div>
    );
  }

  const count = registrations.filter((r) => r.eventId === ev.id).length;

  return (
    <div className="border border-gray-300 p-4 bg-white max-w-lg mx-auto space-y-2">
      <p className="text-xs text-gray-500">{ev.category} | {ev.date}</p>
      <h1 className="text-xl font-bold">{ev.title}</h1>
      <p className="text-sm text-gray-700">{ev.summary}</p>
      <div className="text-sm border-t border-gray-200 pt-2 space-y-1">
        <p><strong>Venue:</strong> {ev.venue}</p>
        <p><strong>Organizer:</strong> {ev.organizer}</p>
        <p><strong>Registrations:</strong> {count} / {ev.capacity}</p>
      </div>
      <div className="flex gap-2 pt-2">
        <button
          type="button"
          onClick={() => navigate(`/register/${ev.id}`)}
          className="border border-gray-800 bg-gray-800 text-white px-3 py-1 text-sm cursor-pointer"
        >
          Register
        </button>
        <button
          type="button"
          onClick={() => navigate('/events')}
          className="border border-gray-400 px-3 py-1 text-sm cursor-pointer"
        >
          Back
        </button>
      </div>
    </div>
  );
}

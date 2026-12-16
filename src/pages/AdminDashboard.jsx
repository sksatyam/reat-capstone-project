import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function AdminDashboard({ events, registrations, onDelete }) {
  const navigate = useNavigate();

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">Admin Dashboard</h1>
        <Link to="/admin/add" className="border border-gray-800 bg-gray-800 text-white px-3 py-1 text-sm">
          + Add Event
        </Link>
      </div>

      <p className="text-sm text-gray-600">
        Total Events: <strong>{events.length}</strong> | Total Registrations: <strong>{registrations.length}</strong>
      </p>

      <div className="border border-gray-300 bg-white overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b border-gray-300 bg-gray-100">
              <th className="p-2">Title</th>
              <th className="p-2">Category</th>
              <th className="p-2">Date</th>
              <th className="p-2">Venue</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map((ev) => (
              <tr key={ev.id} className="border-b border-gray-200">
                <td className="p-2">{ev.title}</td>
                <td className="p-2">{ev.category}</td>
                <td className="p-2 whitespace-nowrap">{ev.date}</td>
                <td className="p-2">{ev.venue}</td>
                <td className="p-2 whitespace-nowrap space-x-2">
                  <button
                    type="button"
                    onClick={() => navigate(`/admin/edit/${ev.id}`)}
                    className="border border-gray-400 px-2 py-0.5 text-xs cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(ev.id)}
                    className="border border-red-400 text-red-700 px-2 py-0.5 text-xs cursor-pointer"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function StudentRegistration({ events, registrations, onRegister }) {
  const { eventId } = useParams();
  const navigate = useNavigate();

  const [selectedEvent, setSelectedEvent] = useState(eventId || (events[0]?.id ?? ''));
  const [studentName, setStudentName] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const ev = events.find((item) => item.id === selectedEvent);
    if (!ev) return;

    const duplicate = registrations.some(
      (r) => r.eventId === ev.id && r.rollNo.toLowerCase() === rollNo.trim().toLowerCase()
    );
    if (duplicate) {
      setError('This roll number is already registered for this event.');
      return;
    }

    onRegister({
      id: String(Date.now()),
      eventId: ev.id,
      eventTitle: ev.title,
      eventDate: ev.date,
      eventVenue: ev.venue,
      studentName: studentName.trim(),
      rollNo: rollNo.trim(),
      email: email.trim()
    });
    navigate('/my-registrations');
  };

  return (
    <div className="border border-gray-300 p-4 bg-white max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-3">Student Registration</h1>
      {error && <p className="text-sm text-red-600 mb-2">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-3">
        <select
          value={selectedEvent}
          onChange={(e) => setSelectedEvent(e.target.value)}
          className="w-full border border-gray-400 px-2 py-1 text-sm bg-white"
          required
        >
          {events.map((ev) => (
            <option key={ev.id} value={ev.id}>{ev.title} ({ev.date})</option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Student Name"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
          className="w-full border border-gray-400 px-2 py-1 text-sm"
          required
        />

        <input
          type="text"
          placeholder="Roll Number"
          value={rollNo}
          onChange={(e) => setRollNo(e.target.value)}
          className="w-full border border-gray-400 px-2 py-1 text-sm"
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-gray-400 px-2 py-1 text-sm"
          required
        />

        <div className="flex gap-2">
          <button type="submit" className="border border-gray-800 bg-gray-800 text-white px-3 py-1 text-sm cursor-pointer">
            Submit
          </button>
          <button type="button" onClick={() => navigate('/events')} className="border border-gray-400 px-3 py-1 text-sm cursor-pointer">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

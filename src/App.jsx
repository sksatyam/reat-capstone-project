import React, { lazy, Suspense, useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import HeaderNav from './components/HeaderNav';
import {
  readEvents,
  writeEvents,
  readRegistrations,
  writeRegistrations
} from './data/eventDb';

const Home = lazy(() => import('./pages/Home'));
const StudentDashboard = lazy(() => import('./pages/StudentDashboard'));
const AllEvents = lazy(() => import('./pages/AllEvents'));
const EventDetails = lazy(() => import('./pages/EventDetails'));
const StudentRegistration = lazy(() => import('./pages/StudentRegistration'));
const MyRegistrations = lazy(() => import('./pages/MyRegistrations'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const EventEditor = lazy(() => import('./pages/EventEditor'));

export default function App() {
  const [events, setEvents] = useState(readEvents);
  const [registrations, setRegistrations] = useState(readRegistrations);

  useEffect(() => {
    writeEvents(events);
  }, [events]);

  useEffect(() => {
    writeRegistrations(registrations);
  }, [registrations]);

  const handleRegister = (entry) => {
    setRegistrations((prev) => [...prev, entry]);
  };

  const handleCancel = (id) => {
    setRegistrations((prev) => prev.filter((r) => r.id !== id));
  };

  const handleSaveEvent = (ev) => {
    setEvents((prev) => {
      const exists = prev.some((item) => item.id === ev.id);
      return exists ? prev.map((item) => (item.id === ev.id ? ev : item)) : [...prev, ev];
    });
  };

  const handleDeleteEvent = (id) => {
    setEvents((prev) => prev.filter((ev) => ev.id !== id));
    setRegistrations((prev) => prev.filter((r) => r.eventId !== id));
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
        <HeaderNav />

        <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-5">
          <Suspense fallback={<p className="text-sm text-gray-600">Loading...</p>}>
            <Routes>
              <Route path="/" element={<Home events={events} registrations={registrations} />} />
              <Route
                path="/student-dashboard"
                element={<StudentDashboard events={events} registrations={registrations} />}
              />
              <Route path="/events" element={<AllEvents events={events} />} />
              <Route
                path="/events/:eventId"
                element={<EventDetails events={events} registrations={registrations} />}
              />
              <Route
                path="/register"
                element={
                  <StudentRegistration
                    events={events}
                    registrations={registrations}
                    onRegister={handleRegister}
                  />
                }
              />
              <Route
                path="/register/:eventId"
                element={
                  <StudentRegistration
                    events={events}
                    registrations={registrations}
                    onRegister={handleRegister}
                  />
                }
              />
              <Route
                path="/my-registrations"
                element={<MyRegistrations registrations={registrations} onCancel={handleCancel} />}
              />
              <Route
                path="/admin"
                element={
                  <AdminDashboard
                    events={events}
                    registrations={registrations}
                    onDelete={handleDeleteEvent}
                  />
                }
              />
              <Route path="/admin/add" element={<EventEditor events={events} onSave={handleSaveEvent} />} />
              <Route path="/admin/edit/:eventId" element={<EventEditor events={events} onSave={handleSaveEvent} />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>

        <footer className="border-t border-gray-300 bg-white py-3 text-center text-xs text-gray-600">
          Campus Event Management System • Sanjib Sah
        </footer>
      </div>
    </BrowserRouter>
  );
}

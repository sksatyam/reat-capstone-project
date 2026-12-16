import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { path: '/', label: 'Home', end: true },
  { path: '/student-dashboard', label: 'Student Dashboard' },
  { path: '/events', label: 'All Events' },
  { path: '/register', label: 'Register' },
  { path: '/my-registrations', label: 'My Registrations' },
  { path: '/admin', label: 'Admin Dashboard' }
];

export default function HeaderNav() {
  const [open, setOpen] = useState(false);

  const linkStyle = ({ isActive }) =>
    `px-2.5 py-1 text-sm ${isActive ? 'font-bold underline' : 'text-gray-700 hover:underline'}`;

  return (
    <header className="border-b border-gray-300 bg-white">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <NavLink to="/" className="font-bold text-base">
          Campus Events
        </NavLink>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="md:hidden border border-gray-400 px-2 py-1 text-sm"
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <nav className="hidden md:flex gap-2">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.path} to={item.path} end={item.end} className={linkStyle}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      {open && (
        <nav className="md:hidden px-4 pb-3 flex flex-col gap-1 border-t border-gray-200 pt-2">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={linkStyle}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}

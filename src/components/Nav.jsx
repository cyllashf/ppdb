// src/components/Nav.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';

const Nav = () => (
  <ul className="nav-list" style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', gap: 'var(--space-8)' }}>
    <li>
      <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
        Beranda
      </NavLink>
    </li>
    <li>
      <NavLink to="/status" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
        Cek Status
      </NavLink>
    </li>
    <li>
      <NavLink to="/announcements" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
        Pengumuman PPDB
      </NavLink>
    </li>
  </ul>
);

export default Nav;

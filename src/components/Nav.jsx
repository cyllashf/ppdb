// src/components/Nav.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import { IconHome, IconClipboardCheck, IconInfo } from './Icons';

const Nav = () => (
  <ul className="nav-list">
    <li>
      <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
        <IconHome size={16} />
        <span>Beranda</span>
      </NavLink>
    </li>
    <li>
      <NavLink to="/status" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
        <IconClipboardCheck size={16} />
        <span>Cek Status</span>
      </NavLink>
    </li>
    <li>
      <NavLink to="/announcements" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
        <IconInfo size={16} />
        <span>Pengumuman</span>
      </NavLink>
    </li>
  </ul>
);

export default Nav;

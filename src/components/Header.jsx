// src/components/Header.jsx
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { INSTITUTION } from '../data/dummyData';
import {
  IconSchool,
  IconPhone,
  IconMail,
  IconClock,
  IconGraduationCap,
} from './Icons';

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      {/* 1. Institutional Top Bar Resmi */}
      <div className="institutional-topbar">
        <div className="container institutional-topbar-inner">
          <div className="topbar-left">
            <span className="topbar-badge">KEMENAG RI</span>
            <span>{INSTITUTION.fullName} • NPSN: {INSTITUTION.npsn}</span>
          </div>
          <div className="topbar-right">
            <span className="topbar-item">
              <IconPhone size={14} color="var(--color-accent-yellow)" />
              <span>{INSTITUTION.phone}</span>
            </span>
            <span className="topbar-item">
              <IconMail size={14} color="var(--color-accent-yellow)" />
              <span>{INSTITUTION.email}</span>
            </span>
            <span className="topbar-item">
              <IconClock size={14} color="var(--color-accent-yellow)" />
              <span>{INSTITUTION.hours}</span>
            </span>
          </div>
        </div>
      </div>

      {/* 2. Main Institutional Header & Navbar (Dominan Hijau Institusi) */}
      <header className="app-header">
        <div className="container header-container">
          {/* Official Emblem & Institution Name */}
          <Link to="/" className="brand-identity" onClick={closeMenu}>
            <div className="brand-emblem" aria-hidden="true">
              <IconSchool size={28} color="var(--color-primary)" />
            </div>
            <div className="brand-text">
              <span className="brand-name">{INSTITUTION.name}</span>
              <span className="brand-sub">
                Pendidikan Anak Usia Dini Islami • {INSTITUTION.accreditation}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav" aria-label="Navigasi Utama">
            <ul className="nav-list">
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
          </nav>

          {/* Call to Action & Mobile Hamburger */}
          <div className="header-actions">
            <Link to="/registration" className="btn btn-accent" onClick={closeMenu}>
              <IconGraduationCap size={18} />
              <span>Daftar Sekarang</span>
            </Link>
            <button
              className="mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Buka menu navigasi"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="mobile-nav-drawer">
            <nav aria-label="Navigasi Mobile">
              <ul className="mobile-nav-list">
                <li>
                  <NavLink to="/" onClick={closeMenu} className={({ isActive }) => (isActive ? 'mobile-link active' : 'mobile-link')}>
                    Beranda
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/status" onClick={closeMenu} className={({ isActive }) => (isActive ? 'mobile-link active' : 'mobile-link')}>
                    Cek Status Pendaftaran
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/announcements" onClick={closeMenu} className={({ isActive }) => (isActive ? 'mobile-link active' : 'mobile-link')}>
                    Pengumuman Resmi PPDB
                  </NavLink>
                </li>
                <li className="mobile-cta-item">
                  <Link to="/registration" onClick={closeMenu} className="btn btn-accent" style={{ width: '100%', textAlign: 'center' }}>
                    <IconGraduationCap size={18} />
                    <span>Mulai Pendaftaran Online</span>
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        )}

        {/* Brand Tri-Color Accent Line (Hijau - Kuning Emas - Soft Pink) */}
        <div className="brand-accent-line">
          <div className="accent-segment-green" title="Hijau Institusi" />
          <div className="accent-segment-yellow" title="Kuning Emas Aksen" />
          <div className="accent-segment-pink" title="Soft Pink Pendukung" />
        </div>
      </header>
    </>
  );
};

export default Header;

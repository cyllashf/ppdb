// src/components/Header.jsx
import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { usePublicData } from '../context/PublicDataContext';
import {
  IconSchool,
  IconPhone,
  IconMail,
  IconClock,
  IconGraduationCap,
  IconHome,
  IconClipboardList,
  IconInfo,
  IconUserRound,
  IconMenu,
  IconX,
} from './Icons';

const Header = () => {
  const { institution: INSTITUTION } = usePublicData();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const waDigits = String(INSTITUTION.phone || '').replace(/\D/g, '');
  const waHref = `https://wa.me/${waDigits.startsWith('0') ? `62${waDigits.slice(1)}` : waDigits}`;
  const mailHref = `mailto:${INSTITUTION.email}`;

  const closeMenu = () => setMobileOpen(false);

  // Tutup drawer otomatis saat berpindah rute
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Tutup drawer saat menekan tombol Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <>
      {/* 1. Institutional Top Bar Resmi (Terpisah Rapi dari Header Utama) */}
      <div className="institutional-topbar">
        <div className="container institutional-topbar-inner">
          <div className="topbar-left">
            <span className="topbar-badge">KEMENAG RI</span>
            <span className="topbar-inst-full">
              {INSTITUTION.name} &bull; NPSN: {INSTITUTION.npsn} &bull; {INSTITUTION.accreditation}
            </span>
            <span className="topbar-inst-compact">
              NPSN: {INSTITUTION.npsn} &bull; {INSTITUTION.accreditation}
            </span>
          </div>
          <div className="topbar-right">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="topbar-item"
              style={{ color: 'inherit', textDecoration: 'none' }}
              title="Hubungi via WhatsApp"
            >
              <IconPhone size={14} color="var(--color-accent-yellow-border)" />
              <span>{INSTITUTION.phone}</span>
            </a>
            <a
              href={mailHref}
              className="topbar-item"
              style={{ color: 'inherit', textDecoration: 'none' }}
              title="Kirim Email"
            >
              <IconMail size={14} color="var(--color-accent-yellow-border)" />
              <span>{INSTITUTION.email}</span>
            </a>
            <span className="topbar-item">
              <IconClock size={14} color="var(--color-accent-yellow-border)" />
              <span>{INSTITUTION.hours}</span>
            </span>
          </div>
        </div>
      </div>

      {/* 2. Main Institutional Header & Sticky Navbar */}
      <header className="app-header">
        <div className="container header-container">
          {/* Official Emblem & Institution Identity */}
          <Link to="/" className="brand-identity" onClick={closeMenu}>
            <div className="brand-emblem" aria-hidden="true">
              <IconSchool size={22} color="var(--color-primary)" />
            </div>
            <div className="brand-text">
              <span className="brand-name">{INSTITUTION.name}</span>
              <span className="brand-sub brand-sub-desktop">
                Pendidikan Anak Usia Dini Islami &bull; {INSTITUTION.accreditation}
              </span>
              <span className="brand-sub brand-sub-mobile">
                Portal PPDB {INSTITUTION.year}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav" aria-label="Navigasi Utama">
            <ul className="nav-list">
              <li>
                <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                  <IconHome size={16} />
                  <span>Beranda</span>
                </NavLink>
              </li>
              <li>
                <NavLink to="/announcements" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                  <IconInfo size={16} />
                  <span>Pengumuman</span>
                </NavLink>
              </li>
            </ul>
          </nav>

          {/* Mobile Hamburger */}
          <div className="header-actions">
            <button
              type="button"
              className="mobile-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileOpen ? <IconX size={20} /> : <IconMenu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div id="mobile-nav-drawer" className="mobile-nav-drawer">
            <div className="container mobile-drawer-inner">
              <div className="mobile-drawer-school">
                <div className="mobile-drawer-school-title">{INSTITUTION.name}</div>
                <div className="mobile-drawer-school-meta">
                  {INSTITUTION.accreditation} &bull; NPSN {INSTITUTION.npsn}
                </div>
              </div>

              <nav aria-label="Navigasi Mobile">
                <ul className="mobile-nav-list">
                  <li>
                    <NavLink
                      to="/"
                      end
                      onClick={closeMenu}
                      className={({ isActive }) => (isActive ? 'mobile-link active' : 'mobile-link')}
                    >
                      <IconHome size={18} />
                      <span>Beranda</span>
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/registration"
                      onClick={closeMenu}
                      className={({ isActive }) => (isActive ? 'mobile-link active' : 'mobile-link')}
                    >
                      <IconClipboardList size={18} />
                      <span>Formulir Pendaftaran</span>
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/announcements"
                      onClick={closeMenu}
                      className={({ isActive }) => (isActive ? 'mobile-link active' : 'mobile-link')}
                    >
                      <IconInfo size={18} />
                      <span>Pengumuman &amp; Jadwal PPDB</span>
                    </NavLink>
                  </li>
                  <li className="mobile-nav-divider">
                    <NavLink
                      to="/admin/login"
                      onClick={closeMenu}
                      className={({ isActive }) => (isActive ? 'mobile-link active' : 'mobile-link')}
                    >
                      <IconUserRound size={18} />
                      <span>Portal Admin Panitia</span>
                    </NavLink>
                  </li>
                  <li className="mobile-cta-item">
                    <Link
                      to="/registration"
                      onClick={closeMenu}
                      className="btn btn-accent"
                      style={{ width: '100%' }}
                    >
                      <IconGraduationCap size={18} />
                      <span>Mulai Pendaftaran Online</span>
                    </Link>
                  </li>
                </ul>
              </nav>

              <div className="mobile-drawer-contact">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mobile-drawer-contact-item"
                  style={{ color: 'inherit', textDecoration: 'none' }}
                >
                  <IconPhone size={14} color="var(--color-accent-yellow-border)" />
                  <span>{INSTITUTION.phone}</span>
                </a>
                <a
                  href={mailHref}
                  className="mobile-drawer-contact-item"
                  style={{ color: 'inherit', textDecoration: 'none', overflowWrap: 'anywhere' }}
                >
                  <IconMail size={14} color="var(--color-accent-yellow-border)" />
                  <span>{INSTITUTION.email}</span>
                </a>
                <span className="mobile-drawer-contact-item">
                  <IconClock size={14} color="var(--color-accent-yellow-border)" />
                  <span>{INSTITUTION.hours}</span>
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Brand Tri-Color Accent Line (Hijau - Kuning Emas - Soft Pink) */}
        <div className="brand-accent-line" aria-hidden="true">
          <div className="accent-segment-green" />
          <div className="accent-segment-yellow" />
          <div className="accent-segment-pink" />
        </div>
      </header>
    </>
  );
};

export default Header;

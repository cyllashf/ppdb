// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { INSTITUTION } from '../data/dummyData';
import { IconMapPin, IconPhone, IconMail, IconClock } from './Icons';

const Footer = () => {
  return (
    <footer className="app-footer">
      {/* Brand Tri-Color Accent Line (Hijau - Kuning Emas - Soft Pink) */}
      <div className="brand-accent-line">
        <div className="accent-segment-green" />
        <div className="accent-segment-yellow" />
        <div className="accent-segment-pink" />
      </div>

      <div className="footer-top">
        <div className="container footer-grid">
          {/* Kolom 1: Profil Lembaga */}
          <div className="footer-col">
            <h4>{INSTITUTION.fullName}</h4>
            <p style={{ marginBottom: 'var(--space-12)' }}>
              Lembaga pendidikan anak usia dini bercirikan Islam di bawah naungan {INSTITUTION.ministry}. Membina generasi berkarakter Qur'ani, mandiri, dan berakhlak mulia.
            </p>
            <div style={{ fontSize: '0.82rem', color: 'rgba(255, 255, 255, 0.75)', lineHeight: 1.6 }}>
              <div>• <strong>NPSN:</strong> {INSTITUTION.npsn}</div>
              <div>• <strong>Status Akreditasi:</strong> {INSTITUTION.accreditation}</div>
              <div>• <strong>Kepala RA:</strong> {INSTITUTION.headmaster}</div>
            </div>
          </div>

          {/* Kolom 2: Layanan & Tautan Cepat */}
          <div className="footer-col">
            <h4>Layanan PPDB Online</h4>
            <ul className="footer-links">
              <li><Link to="/">Beranda & Profil PPDB</Link></li>
              <li><Link to="/registration">Formulir Pendaftaran</Link></li>
              <li><Link to="/status">Cek Status & Kelulusan</Link></li>
              <li><Link to="/announcements">Pengumuman & Surat Edaran</Link></li>
              <li><Link to="/admin/login" style={{ opacity: 0.7 }}>Portal Administrator</Link></li>
            </ul>
          </div>

          {/* Kolom 3: Sekretariat Panitia PPDB */}
          <div className="footer-col">
            <h4>Sekretariat PPDB</h4>
            <p style={{ marginBottom: 'var(--space-8)', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
              <IconMapPin size={18} color="var(--color-accent-yellow-border)" className="footer-contact-icon" />
              <span><strong>Alamat:</strong> {INSTITUTION.address}</span>
            </p>
            <p style={{ marginBottom: 'var(--space-8)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <IconPhone size={18} color="var(--color-accent-yellow-border)" className="footer-contact-icon" />
              <span><strong>Telepon / WhatsApp:</strong> {INSTITUTION.phone}</span>
            </p>
            <p style={{ marginBottom: 'var(--space-8)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <IconMail size={18} color="var(--color-accent-yellow-border)" className="footer-contact-icon" />
              <span><strong>Email:</strong> {INSTITUTION.email}</span>
            </p>
            <p style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <IconClock size={18} color="var(--color-accent-yellow-border)" className="footer-contact-icon" />
              <span><strong>Jam Layanan:</strong> {INSTITUTION.hours}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>
            © 2026 {INSTITUTION.fullName}. Seluruh hak cipta dilindungi undang-undang.
            <br />
            <span style={{ opacity: 0.75, fontSize: '0.75rem' }}>
              Prototipe antarmuka front-end Sistem Informasi PPDB berbasis React Vite (Data Simulasi).
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

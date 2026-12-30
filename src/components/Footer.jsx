// src/components/Footer.jsx
import React from 'react';
import { usePublicData } from '../context/PublicDataContext';
import { IconMapPin, IconPhone, IconMail, IconClock } from './Icons';

const Footer = () => {
  const { institution: INSTITUTION } = usePublicData();
  const waDigits = String(INSTITUTION.phone || '').replace(/\D/g, '');
  const waHref = `https://wa.me/${waDigits.startsWith('0') ? `62${waDigits.slice(1)}` : waDigits}`;
  const mailHref = `mailto:${INSTITUTION.email}`;

  return (
    <footer className="app-footer">
      {/* Brand Tri-Color Accent Line (Hijau - Kuning Emas - Soft Pink) */}
      <div className="brand-accent-line" aria-hidden="true">
        <div className="accent-segment-green" />
        <div className="accent-segment-yellow" />
        <div className="accent-segment-pink" />
      </div>

      <div className="footer-top footer-secretariat-top">
        <div className="container">
          <div className="footer-secretariat-box">
            <h4 className="footer-secretariat-title">SEKRETARIAT SEKOLAH</h4>

            <div className="footer-secretariat-list">
              <div className="footer-secretariat-item">
                <IconMapPin size={19} color="var(--color-accent-yellow-border)" className="footer-contact-icon" />
                <div>
                  <strong className="footer-secretariat-label">Alamat</strong>
                  <div className="footer-secretariat-value">{INSTITUTION.address}</div>
                </div>
              </div>

              <div className="footer-secretariat-item">
                <IconPhone size={19} color="var(--color-accent-yellow-border)" className="footer-contact-icon" />
                <div>
                  <strong className="footer-secretariat-label">No. Telepon / WhatsApp</strong>
                  <div className="footer-secretariat-value">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-contact-link"
                    >
                      {INSTITUTION.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="footer-secretariat-item">
                <IconMail size={19} color="var(--color-accent-yellow-border)" className="footer-contact-icon" />
                <div>
                  <strong className="footer-secretariat-label">Email</strong>
                  <div className="footer-secretariat-value">
                    <a href={mailHref} className="footer-contact-link">
                      {INSTITUTION.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="footer-secretariat-item">
                <IconClock size={19} color="var(--color-accent-yellow-border)" className="footer-contact-icon" />
                <div>
                  <strong className="footer-secretariat-label">Jam Layanan</strong>
                  <div className="footer-secretariat-value">{INSTITUTION.hours}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>© 2026 {INSTITUTION.name}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

// src/pages/Home.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePublicData } from '../context/PublicDataContext';
import HeroBannerCarousel from '../components/HeroBannerCarousel';
import { HERO_SLIDES } from '../data/heroSlides';
import {
  IconClipboardList,
  IconClipboardCheck,
  IconCheck,
  IconCheckCircle,
  IconSparkles,
  IconArrowRight,
  IconAward,
  IconInfo,
  IconChevronDown,
} from '../components/Icons';

const Home = () => {
  const {
    institution: INSTITUTION,
    hero: HERO,
    steps: STEPS,
    classes: CLASSES,
    requirements: REQUIREMENTS,
  } = usePublicData();

  // Accordion state: keduanya tertutup di kondisi awal sesuai kebutuhan
  const [isJenjangOpen, setIsJenjangOpen] = useState(false);
  const [isSyaratOpen, setIsSyaratOpen] = useState(false);

  // Color-coded program classes: PG (Pink), Kelas A (Green), Kelas B (Yellow)
  const getClassTheme = (idx) => {
    switch (idx) {
      case 0:
        return {
          cardClass: 'card card-top-pink class-card-clean',
          badgeClass: 'badge badge-pink',
          checkColor: 'var(--color-accent-pink)',
        };
      case 1:
        return {
          cardClass: 'card card-top-green class-card-clean',
          badgeClass: 'badge badge-official',
          checkColor: 'var(--color-primary)',
        };
      case 2:
      default:
        return {
          cardClass: 'card card-top-yellow class-card-clean',
          badgeClass: 'badge badge-accent',
          checkColor: 'var(--color-accent-yellow)',
        };
    }
  };

  // Color-coded 3-step timeline (Daftar Online -> Pemeriksaan Dokumen -> Pengumuman)
  const getStepTheme = (stepNum) => {
    switch (stepNum) {
      case 1:
        return {
          nodeClass: 'flow-node flow-node-green',
          cardClass: 'flow-card flow-card-green',
          tagClass: 'flow-tag flow-tag-green',
          icon: <IconClipboardList size={20} color="var(--color-primary)" />,
        };
      case 2:
        return {
          nodeClass: 'flow-node flow-node-yellow',
          cardClass: 'flow-card flow-card-yellow',
          tagClass: 'flow-tag flow-tag-yellow',
          icon: <IconClipboardCheck size={20} color="var(--color-accent-yellow)" />,
        };
      case 3:
      default:
        return {
          nodeClass: 'flow-node flow-node-pink',
          cardClass: 'flow-card flow-card-pink',
          tagClass: 'flow-tag flow-tag-pink',
          icon: <IconCheckCircle size={20} color="var(--color-accent-pink)" />,
        };
    }
  };

  return (
    <div className="page-container">
      {/* 1. Banner / Slideshow Foto Kegiatan Sekolah + 2. Informasi Identitas Sekolah */}
      <section className="hero-banner-section">
        <div className="container">
          <HeroBannerCarousel
            slides={HERO_SLIDES}
            autoPlayInterval={5000}
            ariaLabel={`Galeri foto kegiatan ${INSTITUTION.name}`}
          >
            <div className="hero-carousel-badges">
              <div className="hero-carousel-pill">
                <IconSparkles size={14} color="var(--color-accent-yellow)" />
                <span>Pendaftaran Tahun {INSTITUTION.year} Resmi Dibuka</span>
              </div>
              <div className="hero-carousel-pill hero-carousel-pill-soft">
                <IconAward size={14} color="#FCE7F3" />
                <span>Kurikulum Berbasis Cinta</span>
              </div>
            </div>

            <h1 className="hero-carousel-title">{HERO.title}</h1>
            <p className="hero-carousel-subtitle">
              Selamat datang di {INSTITUTION.name} — ruang belajar, bermain, dan tumbuh bersama dalam lingkungan ramah anak bernilai Islami.
            </p>
          </HeroBannerCarousel>

          {/* 2. Informasi Identitas Sekolah / Pelaksanaan PPDB */}
          <div className="hero-notice-strip">
            <div className="hero-notice-title" style={{ marginBottom: 0 }}>
              <IconInfo size={19} color="var(--color-primary)" />
              <span>Informasi Pelaksanaan PPDB</span>
            </div>
            <ul className="hero-notice-strip-grid">
              <li className="hero-notice-strip-item">
                <IconCheckCircle size={18} color="var(--color-primary)" />
                <div>
                  <strong>Periode Pendaftaran:</strong>
                  <div className="text-muted">{INSTITUTION.period}</div>
                </div>
              </li>
              <li className="hero-notice-strip-item">
                <IconCheckCircle size={18} color="var(--color-accent-yellow)" />
                <div>
                  <strong>Status Akreditasi:</strong>
                  <div className="text-muted">{INSTITUTION.accreditation}</div>
                </div>
              </li>
              <li className="hero-notice-strip-item">
                <IconCheckCircle size={18} color="var(--color-accent-pink)" />
                <div>
                  <strong>Pilihan Jenjang:</strong>
                  <div className="text-muted">Play Group (PG), Kelas A, dan Kelas B</div>
                </div>
              </li>
              <li className="hero-notice-strip-item">
                <IconCheckCircle size={18} color="var(--color-primary)" />
                <div>
                  <strong>Layanan Konsultasi:</strong>
                  <div className="text-muted">{INSTITUTION.hours} di Sekretariat Sekolah</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Area Bawah Berwarna Kuning Soft (Soft Yellow) */}
      <div className="home-soft-yellow-area">
        {/* 3. Pilihan Jenjang & 4. Syarat Pendaftaran (Accordion / Collapsible Seragam) */}
        <section className="home-accordion-section">
          <div className="container">
            <div className="home-accordion-stack">
              {/* 3. Pilihan Jenjang (Default: Tertutup) */}
              <div className={`home-accordion-item${isJenjangOpen ? ' is-open' : ''}`}>
                <button
                  type="button"
                  id="accordion-trigger-jenjang"
                  className="home-accordion-trigger"
                  aria-expanded={isJenjangOpen}
                  aria-controls="accordion-panel-jenjang"
                  onClick={() => setIsJenjangOpen((prev) => !prev)}
                >
                  <span className="home-accordion-title">Pilihan Jenjang</span>
                  <span className="home-accordion-chevron" aria-hidden="true">
                    <IconChevronDown size={22} />
                  </span>
                </button>

                <div
                  id="accordion-panel-jenjang"
                  role="region"
                  aria-labelledby="accordion-trigger-jenjang"
                  className="home-accordion-panel"
                >
                  <div className="home-accordion-panel-inner">
                    <div className="home-accordion-body">
                      <div className="classes-grid-balanced">
                        {CLASSES.map((cls, idx) => {
                          const theme = getClassTheme(idx);
                          const items = Array.isArray(cls.highlights) && cls.highlights.length > 0
                            ? cls.highlights
                            : cls.focus
                              ? [cls.focus]
                              : [];
                          return (
                            <div key={cls.name || idx} className={theme.cardClass}>
                              <div style={{ marginBottom: 'var(--space-12)' }}>
                                <span className={theme.badgeClass}>{cls.age}</span>
                              </div>
                              <h3 style={{ marginBottom: 'var(--space-12)' }}>{cls.name}</h3>
                              <ul className="class-highlights-list class-highlights-list-vertical">
                                {items.map((item, itemIdx) => (
                                  <li key={itemIdx} className="class-highlights-item">
                                    <IconCheck size={16} color={theme.checkColor} />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 4. Syarat Pendaftaran (Default: Tertutup) */}
              <div className={`home-accordion-item${isSyaratOpen ? ' is-open' : ''}`}>
                <button
                  type="button"
                  id="accordion-trigger-syarat"
                  className="home-accordion-trigger"
                  aria-expanded={isSyaratOpen}
                  aria-controls="accordion-panel-syarat"
                  onClick={() => setIsSyaratOpen((prev) => !prev)}
                >
                  <span className="home-accordion-title">Syarat Pendaftaran</span>
                  <span className="home-accordion-chevron" aria-hidden="true">
                    <IconChevronDown size={22} />
                  </span>
                </button>

                <div
                  id="accordion-panel-syarat"
                  role="region"
                  aria-labelledby="accordion-trigger-syarat"
                  className="home-accordion-panel"
                >
                  <div className="home-accordion-panel-inner">
                    <div className="home-accordion-body">
                      <ul className="home-requirements-list">
                        {REQUIREMENTS.map((req, idx) => (
                          <li key={req.id || idx} className="home-requirements-item">
                            <IconCheckCircle size={20} color="var(--color-primary)" />
                            <span>{typeof req === 'string' ? req : req.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Alur Pendaftaran (Timeline Modern Terhubung) */}
        <section className="home-section-yellow-alt">
          <div className="container">
            <div className="section-header">
              <span className="section-header-tag text-primary">Tahapan Pendaftaran</span>
              <h2>Alur Pendaftaran Peserta Didik Baru</h2>
              <p className="text-muted">
                Tiga langkah berurutan yang jelas dan mudah diikuti oleh orang tua calon peserta didik.
              </p>
            </div>

            <ol className="flow-timeline" aria-label="Tahapan Alur Pendaftaran">
              {STEPS.map((s) => {
                const theme = getStepTheme(s.step);
                const stepNumber = String(s.step).padStart(2, '0');
                return (
                  <li key={s.step} className="flow-step">
                    <div className="flow-node-row">
                      <span className={theme.nodeClass} aria-hidden="true">
                        {stepNumber}
                      </span>
                    </div>
                    <div className={theme.cardClass}>
                      <div className="flow-card-head">
                        <span className={theme.tagClass}>Tahap {s.step}</span>
                        <span className="flow-card-icon" aria-hidden="true">
                          {theme.icon}
                        </span>
                      </div>
                      <h3>{s.label}</h3>
                      <p>{s.desc}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* 6. Bagian Mulai Daftar (tepat sebelum Sekretariat Sekolah / Footer) */}
        <section className="home-cta-section" style={{ paddingTop: 'var(--space-40)' }}>
          <div className="container">
            <div className="home-cta-card">
              <span className="badge badge-official" style={{ marginBottom: 'var(--space-12)' }}>
                Pendaftaran Online
              </span>
              <h2>Siap Mendaftarkan Ananda di {INSTITUTION.name}?</h2>
              <p className="text-muted">
                Lengkapi formulir pendaftaran secara online dalam beberapa menit untuk bergabung bersama keluarga besar {INSTITUTION.name}.
              </p>
              <div className="home-cta-actions">
                <Link to="/registration" className="btn btn-primary btn-lg">
                  <span>Mulai Daftar</span>
                  <IconArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;

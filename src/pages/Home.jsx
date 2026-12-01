// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { HERO, INFO_CARDS, STEPS, CLASSES, SCHEDULE_TABLE, REQUIREMENTS, INSTITUTION } from '../data/dummyData';
import {
  IconCalendarDays,
  IconFileText,
  IconSchool,
  IconClipboardList,
  IconClipboardCheck,
  IconGraduationCap,
  IconUsers,
  IconCheck,
  IconCheckCircle,
  IconAlertCircle,
  IconSparkles,
  IconArrowRight,
  IconSearch,
  IconAward,
  IconInfo,
  IconPhone,
} from '../components/Icons';

const Home = () => {
  // Color-coded info card styles: Green, Yellow, Pink
  const getCardTheme = (idx) => {
    switch (idx) {
      case 0:
        return {
          cardClass: 'card card-top-green',
          iconBoxClass: 'icon-box icon-box-green',
          badgeClass: 'badge badge-official',
          badgeText: 'Agenda PPDB',
          icon: <IconCalendarDays size={22} color="var(--color-primary)" />,
        };
      case 1:
        return {
          cardClass: 'card card-top-yellow',
          iconBoxClass: 'icon-box icon-box-yellow',
          badgeClass: 'badge badge-accent',
          badgeText: 'Administrasi',
          icon: <IconClipboardCheck size={22} color="var(--color-accent-yellow)" />,
        };
      case 2:
      default:
        return {
          cardClass: 'card card-top-pink',
          iconBoxClass: 'icon-box icon-box-pink',
          badgeClass: 'badge badge-pink',
          badgeText: 'Legalitas Resmi',
          icon: <IconSchool size={22} color="var(--color-accent-pink)" />,
        };
    }
  };

  // Color-coded program classes: KB (Pink), RA-A (Green), RA-B (Yellow)
  const getClassTheme = (idx) => {
    switch (idx) {
      case 0:
        return {
          cardClass: 'card card-top-pink',
          badgeClass: 'badge badge-pink',
          quotaBadgeClass: 'badge badge-accent',
          iconColor: 'var(--color-accent-pink)',
        };
      case 1:
        return {
          cardClass: 'card card-top-green',
          badgeClass: 'badge badge-official',
          quotaBadgeClass: 'badge badge-accent',
          iconColor: 'var(--color-primary)',
        };
      case 2:
      default:
        return {
          cardClass: 'card card-top-yellow',
          badgeClass: 'badge badge-accent',
          quotaBadgeClass: 'badge badge-official',
          iconColor: 'var(--color-accent-yellow)',
        };
    }
  };

  // Color-coded 4 steps
  const getStepTheme = (stepNum) => {
    switch (stepNum) {
      case 1:
        return {
          cardClass: 'step-card card-top-green',
          badgeClass: 'step-badge-green',
          iconBoxClass: 'icon-box icon-box-green',
          icon: <IconClipboardList size={20} color="var(--color-primary)" />,
        };
      case 2:
        return {
          cardClass: 'step-card card-top-yellow',
          badgeClass: 'step-badge-yellow',
          iconBoxClass: 'icon-box icon-box-yellow',
          icon: <IconClipboardCheck size={20} color="var(--color-accent-yellow)" />,
        };
      case 3:
        return {
          cardClass: 'step-card card-top-pink',
          badgeClass: 'step-badge-pink',
          iconBoxClass: 'icon-box icon-box-pink',
          icon: <IconUsers size={20} color="var(--color-accent-pink)" />,
        };
      case 4:
      default:
        return {
          cardClass: 'step-card card-top-green',
          badgeClass: 'step-badge-green',
          iconBoxClass: 'icon-box icon-box-green',
          icon: <IconGraduationCap size={20} color="var(--color-primary)" />,
        };
    }
  };

  return (
    <div className="page-container">
      {/* 1. Hero Section Formal Institusi dengan Background Foto & Efek Blur Halus */}
      <section className="hero-official">
        <div className="hero-bg-image" aria-hidden="true"></div>
        <div className="hero-bg-overlay" aria-hidden="true"></div>
        <div className="container">
          <div className="hero-grid">
            <div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: 'var(--space-12)' }}>
                <div className="hero-notice-pill">
                  <IconSparkles size={15} color="var(--color-accent-yellow)" />
                  <span>Pendaftaran TA 2026/2027 Resmi Dibuka</span>
                </div>
                <div className="badge badge-pink" style={{ padding: '5px 10px', fontSize: '0.8rem' }}>
                  <IconAward size={15} color="var(--color-accent-pink)" />
                  <span>Metode Sentra Ramah Anak</span>
                </div>
              </div>

              <h1>{HERO.title}</h1>
              <p style={{ fontWeight: 600, color: 'var(--color-primary)', marginBottom: 'var(--space-12)' }}>
                {HERO.subtitle}
              </p>
              <p className="hero-desc">{HERO.description}</p>

              <div className="hero-actions">
                <Link to={HERO.ctaLink} className="btn btn-primary btn-lg">
                  <IconClipboardList size={18} />
                  <span>{HERO.ctaText}</span>
                </Link>
                <Link to="/status" className="btn btn-secondary btn-lg">
                  <IconSearch size={18} />
                  <span>Cek Status Pendaftaran</span>
                </Link>
              </div>
            </div>

            {/* Official Notice Panel (Perpaduan Border Hijau & Aksen Emas) */}
            <div className="hero-notice-card">
              <div className="hero-notice-title">
                <IconInfo size={19} color="var(--color-primary)" />
                <span>Informasi Pelaksanaan PPDB</span>
              </div>
              <ul className="hero-notice-list">
                <li>
                  <IconCheckCircle size={18} color="var(--color-primary)" />
                  <div>
                    <strong>Periode Pendaftaran:</strong>
                    <div className="text-muted">{INSTITUTION.period}</div>
                  </div>
                </li>
                <li>
                  <IconCheckCircle size={18} color="var(--color-accent-yellow)" />
                  <div>
                    <strong>Status Akreditasi:</strong>
                    <div className="text-muted">{INSTITUTION.accreditation}</div>
                  </div>
                </li>
                <li>
                  <IconCheckCircle size={18} color="var(--color-accent-pink)" />
                  <div>
                    <strong>Pilihan Jenjang:</strong>
                    <div className="text-muted">Kelompok Bermain (KB), RA-A, dan RA-B</div>
                  </div>
                </li>
                <li>
                  <IconCheckCircle size={18} color="var(--color-primary)" />
                  <div>
                    <strong>Layanan Konsultasi:</strong>
                    <div className="text-muted">{INSTITUTION.hours} di Sekretariat Sekolah</div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Informasi Utama PPDB (Triniti 3 Warna: Hijau, Kuning, Pink) */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-header-tag text-primary">Informasi Pokok</span>
            <h2>Tiga Pilar Pelaksanaan PPDB {INSTITUTION.year}</h2>
            <p className="text-muted">
              Tata kelola penerimaan peserta didik baru yang tertib, ramah anak, dan transparan bagi seluruh orang tua.
            </p>
          </div>

          <div className="grid grid-3">
            {INFO_CARDS.map((card, idx) => {
              const theme = getCardTheme(idx);
              return (
                <div key={idx} className={theme.cardClass}>
                  <div className="flex-between" style={{ marginBottom: 'var(--space-12)' }}>
                    <div className={theme.iconBoxClass}>
                      {theme.icon}
                    </div>
                    <span className={theme.badgeClass}>{theme.badgeText}</span>
                  </div>
                  <h3 style={{ marginBottom: 'var(--space-8)' }}>{card.title}</h3>
                  <p className="text-muted">{card.content}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Program Kelas & Kelompok Belajar (Color progression: KB Pink -> RA-A Green -> RA-B Yellow) */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-header-tag text-yellow">Pilihan Jenjang</span>
            <h2>Kelas Pembinaan di {INSTITUTION.name}</h2>
            <p className="text-muted">
              Kurikulum terpadu berbasis fitrah anak usia dini dengan rasio pembimbing ideal demi perhatian optimal.
            </p>
          </div>

          <div className="grid grid-3">
            {CLASSES.map((cls, idx) => {
              const theme = getClassTheme(idx);
              return (
                <div key={idx} className={theme.cardClass}>
                  <div className="flex-between" style={{ marginBottom: 'var(--space-12)' }}>
                    <span className={theme.badgeClass}>{cls.age}</span>
                    <span className={theme.quotaBadgeClass}>Kuota: {cls.quota}</span>
                  </div>
                  <h3 style={{ marginBottom: 'var(--space-8)' }}>{cls.name}</h3>
                  <p className="text-muted" style={{ marginBottom: 'var(--space-16)', fontSize: '0.88rem' }}>
                    {cls.focus}
                  </p>
                  <div style={{ borderTop: '1px solid var(--color-border-light)', paddingTop: 'var(--space-12)', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <IconUsers size={16} color={theme.iconColor} />
                    <span><strong>Rasio Pembimbing:</strong> {cls.ratio}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Alur Pendaftaran (Steps Flow dengan Aksen Warna Terpadu) */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-header-tag text-primary">Tahapan Seleksi</span>
            <h2>Alur Pendaftaran Peserta Didik Baru</h2>
            <p className="text-muted">
              Empat langkah pendaftaran terpadu yang nyaman dan terstruktur bagi orang tua calon santri.
            </p>
          </div>

          <div className="steps-grid">
            {STEPS.map((s) => {
              const theme = getStepTheme(s.step);
              return (
                <div key={s.step} className={theme.cardClass}>
                  <div className="step-header">
                    <span className={theme.badgeClass}>Tahap {s.step}</span>
                    <div className={theme.iconBoxClass} style={{ width: '36px', height: '36px' }}>
                      {theme.icon}
                    </div>
                  </div>
                  <h3>{s.label}</h3>
                  <p>{s.desc || 'Tahapan resmi pendaftaran yang terstruktur dan terpadu.'}</p>
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--space-32)' }}>
            <Link to="/registration" className="btn btn-primary btn-lg">
              <span>Mulai Pendaftaran Online Sekarang</span>
              <IconArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Jadwal PPDB & Persyaratan Administrasi */}
      <section className="section">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'start' }}>
            {/* Tabel Jadwal Resmi */}
            <div>
              <div style={{ marginBottom: 'var(--space-16)' }}>
                <span className="badge badge-official" style={{ marginBottom: '6px' }}>
                  Jadwal Resmi
                </span>
                <h3>Jadwal Pelaksanaan PPDB {INSTITUTION.year}</h3>
                <p className="text-muted" style={{ fontSize: '0.88rem' }}>
                  Agenda kegiatan penerimaan santri baru Gelombang I:
                </p>
              </div>

              <div className="table-responsive">
                <table className="table-official">
                  <thead>
                    <tr>
                      <th>Tahapan Kegiatan</th>
                      <th>Tanggal Pelaksanaan</th>
                      <th>Keterangan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SCHEDULE_TABLE.map((item, idx) => (
                      <tr key={idx}>
                        <td><strong>{item.stage}</strong></td>
                        <td>{item.date}</td>
                        <td>
                          <span className={item.status === 'Sedang Berlangsung' ? 'badge badge-accent' : 'badge badge-official'}>
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Dokumen Persyaratan (Kombinasi Aksen Emas & Soft Pink) */}
            <div className="card card-top-yellow">
              <span className="badge badge-accent" style={{ marginBottom: 'var(--space-8)' }}>
                Ceklist Berkas
              </span>
              <h3 style={{ marginBottom: 'var(--space-12)' }}>Persyaratan Berkas Administrasi</h3>
              <p className="text-muted" style={{ marginBottom: 'var(--space-16)', fontSize: '0.9rem' }}>
                Orang tua/wali murid wajib mempersiapkan dokumen administrasi resmi berikut:
              </p>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--space-12)' }}>
                {REQUIREMENTS.map((req, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.9rem' }}>
                    <div style={{ marginTop: '2px', color: 'var(--color-primary)' }}>
                      <IconCheck size={18} />
                    </div>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>

              <div className="box-highlight-pink" style={{ marginTop: 'var(--space-20)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <IconAlertCircle size={18} color="var(--color-accent-pink)" />
                  <strong style={{ fontSize: '0.85rem', color: 'var(--color-accent-pink)' }}>
                    Catatan Observasi Ramah Anak:
                  </strong>
                </div>
                <span style={{ fontSize: '0.82rem', color: 'var(--color-text-main)' }}>
                  Observasi bukan tes akademis, melainkan kegiatan interaksi santai untuk memahami kemandirian dasar dan kebiasaan ananda.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Kontak Bantuan & Sekretariat (Section Soft Pink Pastoral dengan Tombol Hijau & Emas) */}
      <section className="section section-soft-pink">
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="badge badge-pink" style={{ marginBottom: 'var(--space-10)' }}>
            Layanan Orang Tua / Wali
          </span>
          <h2 style={{ marginBottom: 'var(--space-8)' }}>Butuh Bantuan atau Informasi Lebih Lanjut?</h2>
          <p className="text-muted" style={{ maxWidth: '640px', margin: '0 auto var(--space-20) auto' }}>
            Panitia PPDB {INSTITUTION.name} siap melayani pertanyaan ayah bunda mengenai proses pendaftaran, observasi, maupun kunjungan ke lingkungan sekolah.
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-12)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/registration" className="btn btn-primary">
              <IconClipboardList size={18} />
              <span>Buka Formulir Pendaftaran</span>
            </Link>
            <Link to="/status" className="btn btn-accent">
              <IconSearch size={18} />
              <span>Cek Status Pendaftaran</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

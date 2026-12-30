// src/pages/Announcements.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { usePublicData } from '../context/PublicDataContext';
import { getAnnouncements, getAnnouncementDetail } from '../services/ppdbApi';
import { ANNOUNCEMENTS as FALLBACK_ANNOUNCEMENTS } from '../data/dummyData';
import {
  IconCalendarDays,
  IconFileText,
  IconClipboardCheck,
  IconArrowRight,
  IconX,
  IconAlertCircle,
} from '../components/Icons';

const CATEGORIES = ['Semua', 'Jadwal', 'Informasi', 'PPDB'];

const Announcements = () => {
  const { institution: INSTITUTION } = usePublicData();
  const [announcements, setAnnouncements] = useState(FALLBACK_ANNOUNCEMENTS);
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [selectedAnnouncement, setSelectedAnnouncement] = useState(null);
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const fetchList = async () => {
      setIsLoading(true);
      setErrorMessage('');
      try {
        const res = await getAnnouncements(activeCategory);
        if (!cancelled && Array.isArray(res?.data)) {
          const filtered = res.data.filter(
            (item) => !/observasi/i.test(String(item?.title || ''))
          );
          setAnnouncements(filtered);
        }
      } catch (err) {
        if (!cancelled) {
          setErrorMessage(err?.message || 'Gagal memuat daftar pengumuman dari server.');
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };
    fetchList();
    return () => {
      cancelled = true;
    };
  }, [activeCategory]);

  const handleOpenDetail = async (item) => {
    setSelectedAnnouncement(item);
    setIsLoadingDetail(true);
    try {
      const res = await getAnnouncementDetail(item.id);
      if (res?.data) {
        setSelectedAnnouncement(res.data);
      }
    } catch {
      // Tetap tampilkan ringkasan bila detail gagal dimuat
    } finally {
      setIsLoadingDetail(false);
    }
  };

  return (
    <div className="page-container section page-soft-yellow">
      <div className="container">
        <div className="section-header">
          <span className="section-header-tag text-primary">Warta &amp; Informasi Resmi</span>
          <h2>Pengumuman Penerimaan Peserta Didik Baru</h2>
          <p className="text-muted" style={{ fontSize: '0.95rem' }}>
            Papan pengumuman dan surat edaran resmi Panitia PPDB {INSTITUTION.name} Tahun {INSTITUTION.year}.
          </p>
        </div>

        {/* Agenda PPDB (Sederhana: hanya tanggal pendaftaran) */}
        <div className="card agenda-simple-card">
          <div className="agenda-simple-row">
            <span className="agenda-simple-icon" aria-hidden="true">
              <IconCalendarDays size={22} color="var(--color-primary)" />
            </span>
            <div>
              <div className="agenda-simple-label">Agenda PPDB</div>
              <div className="agenda-simple-date">
                Pendaftaran: 15 November – 15 Desember 2027
              </div>
            </div>
          </div>
        </div>

        {/* Daftar Surat Edaran & Pengumuman Resmi */}
        <div className="flex-between" style={{ flexWrap: 'wrap', gap: 'var(--space-12)', marginBottom: 'var(--space-20)' }}>
          <h3 style={{ fontSize: '1.2rem', color: 'var(--color-primary-dark)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <IconClipboardCheck size={22} color="var(--color-primary)" />
            <span>Daftar Surat Edaran &amp; Pengumuman Terbaru</span>
          </h3>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`btn btn-sm ${activeCategory === cat ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {errorMessage && (
          <div className="admin-error-box" role="alert" style={{ marginBottom: 'var(--space-16)' }}>
            <IconAlertCircle size={18} color="#991b1b" />
            <span>{errorMessage}</span>
          </div>
        )}

        {isLoading ? (
          <div className="card" style={{ textAlign: 'center', padding: 'var(--space-32)' }}>
            <p className="text-muted">Memuat daftar pengumuman...</p>
          </div>
        ) : announcements.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: 'var(--space-32)' }}>
            <p className="text-muted">Belum ada pengumuman pada kategori ini.</p>
          </div>
        ) : (
          <div className="grid grid-2" style={{ gap: 'var(--space-20)' }}>
            {announcements.map((item) => (
              <div key={item.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                <div className="flex-between" style={{ marginBottom: 'var(--space-12)', flexWrap: 'wrap', gap: '6px' }}>
                  <span className="badge badge-official">{item.category}</span>
                  <span className="text-muted" style={{ fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <IconCalendarDays size={14} color="var(--color-primary)" />
                    <span>Diterbitkan: {item.date}</span>
                  </span>
                </div>

                <h4 style={{ fontSize: '1.1rem', marginBottom: 'var(--space-10)', color: 'var(--color-primary-dark)' }}>
                  {item.title}
                </h4>

                <p className="text-muted" style={{ fontSize: '0.92rem', lineHeight: 1.72, marginBottom: 'var(--space-20)', flex: 1 }}>
                  {item.summary}
                </p>

                <div style={{ borderTop: '1px solid var(--color-border-light)', paddingTop: 'var(--space-12)' }}>
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary"
                    onClick={() => handleOpenDetail(item)}
                  >
                    <span>Buka Isi Surat Edaran</span>
                    <IconArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal Tampilan Surat Edaran Resmi */}
        {selectedAnnouncement && (
          <div
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(13, 59, 36, 0.65)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 'var(--space-20)',
              zIndex: 1000,
            }}
            onClick={() => setSelectedAnnouncement(null)}
          >
            <div
              className="card card-spacious"
              style={{ maxWidth: '640px', width: '100%', maxHeight: '90vh', overflowY: 'auto' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="receipt-letterhead">
                <div>
                  <div className="receipt-org-title">{INSTITUTION.name}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                    Panitia Penerimaan Peserta Didik Baru Tahun {INSTITUTION.year}
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-outline"
                  onClick={() => setSelectedAnnouncement(null)}
                >
                  <IconX size={16} />
                  <span>Tutup</span>
                </button>
              </div>

              <div style={{ marginBottom: 'var(--space-16)' }}>
                <span className="badge badge-official" style={{ marginBottom: '6px' }}>
                  Kategori: {selectedAnnouncement.category}
                </span>
                <h3 style={{ fontSize: '1.25rem', marginTop: '8px', marginBottom: '6px' }}>{selectedAnnouncement.title}</h3>
                <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                  Tanggal Rilis: {selectedAnnouncement.date}
                </div>
              </div>

              <div style={{ fontSize: '0.95rem', lineHeight: 1.75, color: 'var(--color-text-main)', marginBottom: 'var(--space-24)' }}>
                <p style={{ marginBottom: 'var(--space-12)' }}>{selectedAnnouncement.summary}</p>
                {isLoadingDetail ? (
                  <p className="text-muted">Memuat isi lengkap surat edaran...</p>
                ) : (
                  <p>
                    {selectedAnnouncement.bodyContent ||
                      `Diberitahukan kepada seluruh calon wali murid bahwa informasi ini resmi dikeluarkan oleh Panitia PPDB ${INSTITUTION.name}. Untuk pertanyaan lebih lanjut, silakan menghubungi layanan konsultasi sekolah pada jam operasional kerja.`}
                  </p>
                )}
              </div>

              <div className="box-highlight-yellow" style={{ fontSize: '0.86rem', marginBottom: 'var(--space-20)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <IconFileText size={18} color="var(--color-accent-yellow-text)" />
                  <strong>Lampiran Dokumen Resmi:</strong>
                </div>
                <div style={{ marginLeft: '26px', lineHeight: 1.65 }}>
                  Salinan surat edaran dalam format PDF dapat diunduh atau diambil langsung di pos sekretariat PPDB sekolah.
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setSelectedAnnouncement(null)}
                >
                  Selesai Membaca
                </button>
              </div>
            </div>
          </div>
        )}

        <div style={{ marginTop: 'var(--space-32)', textAlign: 'center' }}>
          <Link to="/" className="btn btn-outline">
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Announcements;

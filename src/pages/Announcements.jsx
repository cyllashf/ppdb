// src/pages/Announcements.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ANNOUNCEMENTS, INSTITUTION, SCHEDULE_TABLE } from '../data/dummyData';
import {
  IconCalendarDays,
  IconFileText,
  IconClipboardCheck,
  IconArrowRight,
  IconX,
} from '../components/Icons';

const Announcements = () => {
  const [selectedAnnouncement, setSelectedAnnouncement] = useState(null);

  return (
    <div className="page-container section">
      <div className="container">
        <div className="section-header">
          <span className="section-header-tag">Warta & Informasi Resmi</span>
          <h2>Pengumuman Penerimaan Peserta Didik Baru</h2>
          <p className="text-muted">
            Papan pengumuman dan surat edaran resmi Panitia PPDB {INSTITUTION.fullName} Tahun Ajaran {INSTITUTION.year}.
          </p>
        </div>

        {/* Ringkasan Agenda Terdekat */}
        <div className="card" style={{ marginBottom: 'var(--space-32)', borderLeft: '4px solid var(--color-primary)' }}>
          <div className="flex-between" style={{ flexWrap: 'wrap', gap: 'var(--space-8)', marginBottom: 'var(--space-12)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <IconCalendarDays size={20} color="var(--color-primary)" />
              <h3 style={{ fontSize: '1.1rem' }}>Agenda PPDB yang Sedang Berjalan</h3>
            </div>
            <span className="badge badge-accent">Periode Aktif: Gelombang I</span>
          </div>
          <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: 'var(--space-16)' }}>
            Pendaftaran online dan penyerahan berkas fisik Gelombang I dibuka hingga <strong>30 April 2026</strong>. Pastikan seluruh kelengkapan dokumen telah disiapkan sebelum sesi observasi ramah anak.
          </p>

          <div className="table-responsive">
            <table className="table-official">
              <thead>
                <tr>
                  <th>Tahapan Kegiatan</th>
                  <th>Jadwal Pelaksanaan</th>
                  <th>Keterangan</th>
                </tr>
              </thead>
              <tbody>
                {SCHEDULE_TABLE.slice(0, 3).map((item, idx) => (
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

        {/* Daftar Surat Edaran & Pengumuman Resmi */}
        <h3 style={{ marginBottom: 'var(--space-16)', fontSize: '1.2rem', color: 'var(--color-primary-dark)', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <IconClipboardCheck size={22} color="var(--color-primary)" />
          <span>Daftar Surat Edaran & Pengumuman Terbaru</span>
        </h3>

        <div className="grid grid-2" style={{ gap: 'var(--space-20)' }}>
          {ANNOUNCEMENTS.map((item) => (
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

              <p className="text-muted" style={{ fontSize: '0.9rem', lineHeight: 1.6, marginBottom: 'var(--space-20)', flex: 1 }}>
                {item.summary}
              </p>

              <div style={{ borderTop: '1px solid var(--color-border-light)', paddingTop: 'var(--space-12)' }}>
                <button
                  type="button"
                  className="btn btn-sm btn-secondary"
                  onClick={() => setSelectedAnnouncement(item)}
                >
                  <span>Buka Isi Surat Edaran</span>
                  <IconArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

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
                  <div className="receipt-org-title">{INSTITUTION.fullName}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                    Panitia Penerimaan Peserta Didik Baru TA {INSTITUTION.year}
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
                <h3 style={{ fontSize: '1.25rem', marginTop: '6px' }}>{selectedAnnouncement.title}</h3>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                  Tanggal Rilis: {selectedAnnouncement.date}
                </div>
              </div>

              <div style={{ fontSize: '0.95rem', lineHeight: 1.7, color: 'var(--color-text-main)', marginBottom: 'var(--space-24)' }}>
                <p style={{ marginBottom: 'var(--space-12)' }}>{selectedAnnouncement.summary}</p>
                <p>
                  Diberitahukan kepada seluruh calon wali murid bahwa informasi ini resmi dikeluarkan oleh Panitia PPDB {INSTITUTION.name}. Untuk pertanyaan lebih lanjut, silakan menghubungi layanan konsultasi sekolah pada jam operasional kerja.
                </p>
              </div>

              <div className="box-highlight-yellow" style={{ fontSize: '0.85rem', marginBottom: 'var(--space-20)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <IconFileText size={18} color="var(--color-accent-yellow-text)" />
                  <strong>Lampiran Dokumen Resmi:</strong>
                </div>
                <div style={{ marginLeft: '26px' }}>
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

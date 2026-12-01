// src/pages/AdminDashboard.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminAuthContext';
import { useAdminData } from '../context/AdminDataContext';
import { INSTITUTION } from '../data/dummyData';
import {
  IconSchool,
  IconUsers,
  IconUserRound,
  IconClock,
  IconCheckCircle,
  IconAlertCircle,
  IconCheck,
  IconFileText,
  IconSearch,
  IconEye,
  IconTrash,
  IconDownload,
  IconFilter,
  IconLogout,
  IconPhone,
  IconCalendarDays,
  IconLayoutDashboard,
  IconFlag,
  IconSettings,
  IconX,
  IconExternalLink,
} from '../components/Icons';

const AdminDashboard = () => {
  const { logout, adminUser } = useAdminAuth();
  const { students, updateStudentStatus, deleteStudent } = useAdminData();
  const navigate = useNavigate();

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua'); // Semua, Menunggu, Diterima, Ditolak
  const [programFilter, setProgramFilter] = useState('Semua'); // Semua, KB, RA-A, RA-B
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 2800);
  };

  // Statistik sesuai card pada gambar
  const totalCount = students.length;
  const waitingCount = students.filter((s) => s.status === 'Menunggu' || s.status === 'Diproses').length;
  const acceptedCount = students.filter((s) => s.status === 'Diterima').length;
  const rejectedCount = students.filter((s) => s.status === 'Ditolak').length;

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  // Fitur Filter & Pencarian
  const filteredStudents = students.filter((s) => {
    const q = searchTerm.toLowerCase();
    const matchSearch =
      s.studentName.toLowerCase().includes(q) ||
      (s.nickname && s.nickname.toLowerCase().includes(q)) ||
      (s.parentName && s.parentName.toLowerCase().includes(q)) ||
      (s.parentPhone && s.parentPhone.includes(q)) ||
      (s.id && s.id.toLowerCase().includes(q));

    const matchStatus =
      statusFilter === 'Semua'
        ? true
        : statusFilter === 'Menunggu'
        ? s.status === 'Menunggu' || s.status === 'Diproses'
        : s.status === statusFilter;

    const matchProgram =
      programFilter === 'Semua' ? true : s.program && s.program.includes(programFilter);

    return matchSearch && matchStatus && matchProgram;
  });

  // Fitur Ekspor Data ke CSV (Fitur Nyata & Relevan)
  const handleExportCSV = () => {
    if (students.length === 0) {
      showToast('Tidak ada data untuk diekspor!');
      return;
    }

    const headers = ['No,ID Pendaftaran,Nama Lengkap,Nama Panggilan,Jenjang,Orang Tua,No HP,Tgl Daftar,Status,Alamat'];
    const rows = filteredStudents.map((s, idx) => [
      idx + 1,
      `"${s.id}"`,
      `"${s.studentName}"`,
      `"${s.nickname || ''}"`,
      `"${s.program || ''}"`,
      `"${s.parentName || ''}"`,
      `"${s.parentPhone || ''}"`,
      `"${s.registrationDate}"`,
      `"${s.status}"`,
      `"${(s.address || '').replace(/"/g, '""')}"`,
    ].join(','));

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `PPDB_RA_Fithrah_Insani_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('Laporan pendaftaran berhasil diunduh (.CSV)');
  };

  const handleUpdateStatus = (id, newStatus) => {
    updateStudentStatus(id, newStatus);
    showToast(`Status santri diperbarui menjadi: ${newStatus}`);
  };

  const handleDeleteStudent = (id) => {
    deleteStudent(id);
    setDeleteConfirmId(null);
    if (selectedStudent && selectedStudent.id === id) {
      setSelectedStudent(null);
    }
    showToast('Data pendaftar berhasil dihapus');
  };

  return (
    <div className="admin-page-bg">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="admin-toast">
          <IconCheckCircle size={18} color="#10b981" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="admin-container">
        {/* Top Header Card */}
        <header className="admin-top-card">
          <div className="admin-top-info">
            <div className="admin-brand-icon">
              <IconLayoutDashboard size={24} color="var(--color-primary)" />
            </div>
            <div>
              <h1 className="admin-school-name">{INSTITUTION.name}</h1>
              <p className="admin-subtitle">Dashboard Administrator PPDB TA {INSTITUTION.year}</p>
            </div>
          </div>

          <div className="admin-top-actions">
            <button onClick={handleExportCSV} className="btn-admin-export" title="Unduh data dalam format CSV/Excel">
              <IconDownload size={15} />
              <span>Ekspor CSV</span>
            </button>
            <Link to="/" className="btn-admin-view-site" title="Kunjungi halaman depan">
              Lihat Website
            </Link>
            <button onClick={handleLogout} className="btn-admin-logout" title="Keluar dari sesi admin">
              <IconLogout size={15} />
              <span>Logout</span>
            </button>
          </div>
        </header>

        {/* 4 Stats Cards Identik dengan Gambar */}
        <section className="admin-stats-grid">
          {/* 1. Total Pendaftar (Ungu) */}
          <div
            className={`admin-stat-card ${statusFilter === 'Semua' ? 'stat-card-active' : ''}`}
            onClick={() => setStatusFilter('Semua')}
            title="Klik untuk tampilkan semua pendaftar"
          >
            <div className="admin-stat-icon-wrapper stat-icon-purple">
              <IconUsers size={22} color="#5e5ce6" />
            </div>
            <div className="admin-stat-details">
              <span className="admin-stat-number">{totalCount}</span>
              <span className="admin-stat-label">Total Pendaftar</span>
            </div>
          </div>

          {/* 2. Menunggu Verifikasi (Kuning) */}
          <div
            className={`admin-stat-card ${statusFilter === 'Menunggu' ? 'stat-card-active' : ''}`}
            onClick={() => setStatusFilter('Menunggu')}
            title="Klik untuk memfilter status Menunggu"
          >
            <div className="admin-stat-icon-wrapper stat-icon-yellow">
              <IconClock size={22} color="#d97706" />
            </div>
            <div className="admin-stat-details">
              <span className="admin-stat-number">{waitingCount}</span>
              <span className="admin-stat-label">Menunggu Verifikasi</span>
            </div>
          </div>

          {/* 3. Diterima (Hijau) */}
          <div
            className={`admin-stat-card ${statusFilter === 'Diterima' ? 'stat-card-active' : ''}`}
            onClick={() => setStatusFilter('Diterima')}
            title="Klik untuk memfilter pendaftar Diterima"
          >
            <div className="admin-stat-icon-wrapper stat-icon-green">
              <IconCheckCircle size={22} color="#059669" />
            </div>
            <div className="admin-stat-details">
              <span className="admin-stat-number">{acceptedCount}</span>
              <span className="admin-stat-label">Diterima</span>
            </div>
          </div>

          {/* 4. Ditolak (Merah) */}
          <div
            className={`admin-stat-card ${statusFilter === 'Ditolak' ? 'stat-card-active' : ''}`}
            onClick={() => setStatusFilter('Ditolak')}
            title="Klik untuk memfilter pendaftar Ditolak"
          >
            <div className="admin-stat-icon-wrapper stat-icon-red">
              <IconAlertCircle size={22} color="#dc2626" />
            </div>
            <div className="admin-stat-details">
              <span className="admin-stat-number">{rejectedCount}</span>
              <span className="admin-stat-label">Ditolak</span>
            </div>
          </div>
        </section>

        {/* Main Table Card */}
        <main className="admin-main-card">
          <div className="admin-card-header">
            <div className="admin-card-title-group">
              <div className="admin-table-icon">
                <IconFileText size={18} color="var(--color-primary)" />
              </div>
              <div>
                <h2 className="admin-section-heading">Daftar Peserta Didik Baru</h2>
                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                  Filter aktif: <strong>Status: {statusFilter}</strong> &bull; <strong>Jenjang: {programFilter}</strong>
                </div>
              </div>
            </div>

            <div className="admin-toolbar-right">
              {/* Filter Status Dropdown */}
              <div className="admin-filter-group">
                <IconFilter size={14} color="#64748b" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="admin-select-filter"
                  aria-label="Filter status pendaftaran"
                >
                  <option value="Semua">Semua Status</option>
                  <option value="Menunggu">Menunggu Verifikasi</option>
                  <option value="Diterima">Diterima</option>
                  <option value="Ditolak">Ditolak</option>
                </select>
              </div>

              {/* Filter Jenjang Dropdown */}
              <div className="admin-filter-group">
                <select
                  value={programFilter}
                  onChange={(e) => setProgramFilter(e.target.value)}
                  className="admin-select-filter"
                  aria-label="Filter jenjang kelas"
                >
                  <option value="Semua">Semua Jenjang</option>
                  <option value="KB">Kelompok Bermain (KB)</option>
                  <option value="RA Kelompok A">RA Kelompok A</option>
                  <option value="RA Kelompok B">RA Kelompok B</option>
                </select>
              </div>

              {/* Input Pencarian */}
              <div className="admin-search-box">
                <IconSearch size={15} color="#888" />
                <input
                  type="text"
                  placeholder="Cari santri, wali, HP..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="admin-search-input"
                />
              </div>

              <span className="admin-badge-count">{filteredStudents.length} Data</span>
            </div>
          </div>

          <div className="admin-table-container">
            <table className="admin-custom-table">
              <thead>
                <tr>
                  <th style={{ width: '40px' }}>No</th>
                  <th>
                    <span className="th-with-icon">
                      <IconUserRound size={14} /> Nama Anak
                    </span>
                  </th>
                  <th>
                    <span className="th-with-icon">
                      <IconUsers size={14} /> Orang Tua
                    </span>
                  </th>
                  <th>
                    <span className="th-with-icon">
                      <IconPhone size={14} /> No. HP
                    </span>
                  </th>
                  <th>
                    <span className="th-with-icon">
                      <IconCalendarDays size={14} /> Tgl Daftar
                    </span>
                  </th>
                  <th>
                    <span className="th-with-icon">
                      <IconFlag size={14} /> Status
                    </span>
                  </th>
                  <th>
                    <span className="th-with-icon">
                      <IconEye size={14} /> Bukti
                    </span>
                  </th>
                  <th>
                    <span className="th-with-icon">
                      <IconSettings size={14} /> Aksi
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan="8" style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
                      <div style={{ marginBottom: '8px' }}>
                        <IconSearch size={28} color="#94a3b8" />
                      </div>
                      <strong>Tidak ada data santri yang sesuai kriteria pencarian atau filter.</strong>
                      <div style={{ fontSize: '0.82rem', marginTop: '4px' }}>
                        Coba ubah kata kunci atau setel filter kembali ke "Semua".
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((item, index) => {
                    const isMenunggu = item.status === 'Menunggu' || item.status === 'Diproses';
                    const isDiterima = item.status === 'Diterima';
                    const isDitolak = item.status === 'Ditolak';

                    return (
                      <tr key={item.id}>
                        <td style={{ color: '#888', fontWeight: 600 }}>{index + 1}</td>
                        <td>
                          <strong>{item.nickname || item.studentName}</strong>
                          {item.nickname && item.studentName !== item.nickname && (
                            <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{item.studentName}</div>
                          )}
                          <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>{item.program}</div>
                        </td>
                        <td>{item.parentName}</td>
                        <td>
                          <a
                            href={`https://wa.me/${(item.parentPhone || '').replace(/\D/g, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="phone-link"
                            title="Hubungi via WhatsApp"
                          >
                            {item.parentPhone}
                          </a>
                        </td>
                        <td>{item.registrationDate}</td>
                        <td>
                          {isMenunggu && (
                            <span className="pill-status pill-status-warning">
                              &bull; Menunggu
                            </span>
                          )}
                          {isDiterima && (
                            <span className="pill-status pill-status-success">
                              &bull; Diterima
                            </span>
                          )}
                          {isDitolak && (
                            <span className="pill-status pill-status-danger">
                              &bull; Ditolak
                            </span>
                          )}
                        </td>
                        <td>
                          <button
                            type="button"
                            onClick={() => setSelectedStudent(item)}
                            className="btn-table-view"
                            title="Lihat kelengkapan berkas & biodata santri"
                          >
                            <IconEye size={16} />
                          </button>
                        </td>
                        <td>
                          <div className="admin-actions-cell">
                            {isMenunggu ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => handleUpdateStatus(item.id, 'Diterima')}
                                  className="btn-action-accept"
                                  title="Terima pendaftaran siswa ini"
                                >
                                  <IconCheck size={13} /> Terima
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleUpdateStatus(item.id, 'Ditolak')}
                                  className="btn-action-reject"
                                  title="Tolak pendaftaran siswa ini"
                                >
                                  <IconX size={13} /> Tolak
                                </button>
                              </>
                            ) : (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span className="text-verified-label">
                                  ● Terverifikasi
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleUpdateStatus(item.id, 'Menunggu')}
                                  className="btn-action-reset"
                                  title="Ubah status kembali ke Menunggu"
                                >
                                  Ubah
                                </button>
                              </div>
                            )}

                            {/* Tombol Hapus (Fitur Tambahan Relevan) */}
                            <button
                              type="button"
                              onClick={() => setDeleteConfirmId(item.id)}
                              className="btn-action-delete"
                              title="Hapus data santri ini"
                            >
                              <IconTrash size={13} color="#ef4444" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </main>

        {/* Modal Konfirmasi Hapus Data */}
        {deleteConfirmId && (
          <div className="admin-modal-overlay" onClick={() => setDeleteConfirmId(null)}>
            <div className="admin-modal-card admin-modal-sm" onClick={(e) => e.stopPropagation()}>
              <div className="admin-modal-header">
                <h3 style={{ margin: 0, color: '#dc2626', fontSize: '1.1rem' }}>
                  Hapus Data Pendaftar?
                </h3>
                <button
                  type="button"
                  onClick={() => setDeleteConfirmId(null)}
                  className="admin-modal-close"
                  aria-label="Tutup modal"
                >
                  <IconX size={18} />
                </button>
              </div>
              <div className="admin-modal-body">
                <p style={{ margin: '0 0 12px 0', fontSize: '0.9rem', color: '#4b5563' }}>
                  Apakah Anda yakin ingin menghapus data santri ini secara permanen dari sistem PPDB?
                </p>
                <div style={{ fontSize: '0.82rem', color: '#6b7280' }}>
                  Tindakan ini tidak dapat dibatalkan.
                </div>
              </div>
              <div className="admin-modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setDeleteConfirmId(null)}
                >
                  Batal
                </button>
                <button
                  type="button"
                  className="btn btn-danger-custom"
                  onClick={() => handleDeleteStudent(deleteConfirmId)}
                >
                  Ya, Hapus Data
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal Detail Berkas & Biodata Pendaftar */}
        {selectedStudent && (
          <div className="admin-modal-overlay" onClick={() => setSelectedStudent(null)}>
            <div className="admin-modal-card" onClick={(e) => e.stopPropagation()}>
              <div className="admin-modal-header">
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--color-primary)' }}>
                    Detail Berkas & Data Pendaftar
                  </h3>
                  <div style={{ fontSize: '0.85rem', color: '#666', marginTop: '4px' }}>
                    ID: <strong>{selectedStudent.id}</strong> &bull; {selectedStudent.studentName}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedStudent(null)}
                  className="admin-modal-close"
                  aria-label="Tutup detail"
                >
                  <IconX size={18} />
                </button>
              </div>

              <div className="admin-modal-body">
                <div className="modal-info-grid">
                  <div>
                    <strong>Jenjang Pilihan:</strong>
                    <div>{selectedStudent.program || 'RA Kelompok A'}</div>
                  </div>
                  <div>
                    <strong>NIK Santri:</strong>
                    <div>{selectedStudent.nik || '-'}</div>
                  </div>
                  <div>
                    <strong>Jenis Kelamin:</strong>
                    <div>{selectedStudent.gender || 'Laki-laki'}</div>
                  </div>
                  <div>
                    <strong>No. WhatsApp Orang Tua:</strong>
                    <div>
                      <a
                        href={`https://wa.me/${(selectedStudent.parentPhone || '').replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: '#059669', textDecoration: 'none', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                      >
                        <span>{selectedStudent.parentPhone} (Chat WA)</span>
                        <IconExternalLink size={13} />
                      </a>
                    </div>
                  </div>
                  <div className="modal-info-full">
                    <strong>Alamat Domisili:</strong>
                    <div>{selectedStudent.address || '-'}</div>
                  </div>
                </div>

                <div style={{ marginTop: '20px' }}>
                  <h4 style={{ margin: '0 0 10px 0', fontSize: '0.95rem', color: '#333' }}>
                    Dokumen Persyaratan yang Diunggah:
                  </h4>
                  <ul className="modal-doc-list">
                    <li>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <IconFileText size={16} color="var(--color-primary)" />
                        Kartu Keluarga (KK)
                      </span>
                      <span className="doc-pill-ready">Tersedia: {selectedStudent.documents?.kk || 'kk_file.pdf'}</span>
                    </li>
                    <li>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <IconFileText size={16} color="var(--color-primary)" />
                        Akta Kelahiran
                      </span>
                      <span className="doc-pill-ready">Tersedia: {selectedStudent.documents?.akta || 'akta_file.pdf'}</span>
                    </li>
                    <li>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <IconFileText size={16} color="var(--color-primary)" />
                        Pas Foto Santri (3x4)
                      </span>
                      <span className="doc-pill-ready">Tersedia: {selectedStudent.documents?.foto || 'foto_file.jpg'}</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="admin-modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setSelectedStudent(null)}
                >
                  Tutup
                </button>
                {selectedStudent.status !== 'Diterima' ? (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      handleUpdateStatus(selectedStudent.id, 'Diterima');
                      setSelectedStudent(null);
                    }}
                  >
                    <IconCheck size={16} /> Terima Pendaftaran Ini
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => {
                      handleUpdateStatus(selectedStudent.id, 'Menunggu');
                      setSelectedStudent(null);
                    }}
                  >
                    Reset ke Menunggu
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

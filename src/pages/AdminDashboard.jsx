// src/pages/AdminDashboard.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminAuthContext';
import { useAdminData } from '../context/AdminDataContext';
import { usePublicData } from '../context/PublicDataContext';
import {
  getAnnouncements,
  getApplicantDocumentBlob,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
  updateInstitutionProfile,
  updateProgramClass,
  updateScheduleStage,
  updatePpdbSetting,
  getWhatsappDeviceStatus,
  sendCustomWhatsapp,
  notifyApplicantWhatsapp,
} from '../services/ppdbApi';
import {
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
  IconInfo,
  IconRefresh,
} from '../components/Icons';

const STATUS_OPTIONS = ['Menunggu', 'Diproses', 'Perlu Perbaikan', 'Diterima', 'Ditolak'];
const DOC_STATUS_OPTIONS = [
  'Sedang Ditinjau',
  'Lengkap & Terverifikasi',
  'Perlu Perbaikan (Buram)',
];

const AdminDashboard = () => {
  const { logout, adminUser } = useAdminAuth();
  const {
    students,
    meta,
    summary,
    isLoading,
    applicantsError,
    fetchSummary,
    fetchApplicants,
    fetchApplicantDetail,
    fetchApplicantHistory,
    updateStudentStatus,
    updateDocumentStatus,
    deleteStudent,
    exportCsv,
  } = useAdminData();
  const {
    institution,
    classes,
    schedules,
    isRegistrationOpen,
    refreshPublicData,
  } = usePublicData();
  const navigate = useNavigate();

  const isSuperAdmin = adminUser?.role === 'admin';

  const [activeTab, setActiveTab] = useState('applicants'); // applicants | announcements | master | whatsapp
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success'); // success | error

  // Applicants Filter & Pagination
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua');
  const [programFilter, setProgramFilter] = useState('Semua');
  const [page, setPage] = useState(1);

  // Modals & Detail
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [studentHistory, setStudentHistory] = useState([]);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [editStatus, setEditStatus] = useState('Menunggu');
  const [editStatusNote, setEditStatusNote] = useState('');
  const [savingStatus, setSavingStatus] = useState(false);
  const [waNotifyMessage, setWaNotifyMessage] = useState('');
  const [sendingWaNotify, setSendingWaNotify] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  // Announcements State
  const [announcements, setAnnouncements] = useState([]);
  const [loadingAnnouncements, setLoadingAnnouncements] = useState(false);
  const [editingAnnouncementId, setEditingAnnouncementId] = useState(null);
  const [annForm, setAnnForm] = useState({
    publishedDateText: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }),
    publishedAt: new Date().toISOString().slice(0, 10),
    category: 'Informasi',
    title: '',
    summary: '',
    bodyContent: '',
    isPublished: true,
  });

  // Master Data State
  const [instForm, setInstForm] = useState({
    period: institution.period || '',
    hours: institution.hours || '',
    phone: institution.phone || '',
    email: institution.email || '',
  });
  const [regOpenFlag, setRegOpenFlag] = useState(isRegistrationOpen);
  const [programDrafts, setProgramDrafts] = useState({});
  const [scheduleDrafts, setScheduleDrafts] = useState({});

  // WhatsApp Gateway State
  const [waDevice, setWaDevice] = useState(null);
  const [loadingWaDevice, setLoadingWaDevice] = useState(false);
  const [waCustomForm, setWaCustomForm] = useState({ target: '', message: '' });
  const [sendingCustomWa, setSendingCustomWa] = useState(false);

  const showToast = useCallback((msg, type = 'success') => {
    setToastType(type);
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3200);
  }, []);

  // Load initial summary + applicants when filter/page changes
  useEffect(() => {
    fetchSummary().catch((err) => {
      if (err?.status !== 401) {
        showToast(err?.message || 'Gagal memuat ringkasan dashboard.', 'error');
      }
    });
  }, [fetchSummary, showToast]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchApplicants({
        status: statusFilter,
        program: programFilter,
        search: searchTerm.trim(),
        page,
        limit: 20,
      }).catch((err) => {
        if (err?.status !== 401) {
          showToast(err?.message || 'Gagal memuat data pendaftar.', 'error');
        }
      });
    }, 200);
    return () => clearTimeout(timer);
  }, [statusFilter, programFilter, searchTerm, page, fetchApplicants, showToast]);

  // Sync master drafts with public context
  useEffect(() => {
    setInstForm({
      period: institution.period || '',
      hours: institution.hours || '',
      phone: institution.phone || '',
      email: institution.email || '',
    });
    setRegOpenFlag(isRegistrationOpen);
  }, [institution, isRegistrationOpen]);

  useEffect(() => {
    const nextProg = {};
    classes.forEach((c) => {
      if (c.id) {
        nextProg[c.id] = { quotaCapacity: c.quotaCapacity ?? 20, ratio: c.ratio || '' };
      }
    });
    setProgramDrafts(nextProg);
  }, [classes]);

  useEffect(() => {
    const nextSched = {};
    schedules.forEach((s) => {
      if (s.id) {
        nextSched[s.id] = { stage: s.stage || '', date: s.date || '', status: s.status || '' };
      }
    });
    setScheduleDrafts(nextSched);
  }, [schedules]);

  const loadAnnouncements = useCallback(async () => {
    setLoadingAnnouncements(true);
    try {
      const res = await getAnnouncements();
      setAnnouncements(Array.isArray(res?.data) ? res.data : []);
    } catch (err) {
      showToast(err?.message || 'Gagal memuat pengumuman.', 'error');
    } finally {
      setLoadingAnnouncements(false);
    }
  }, [showToast]);

  const loadWaDevice = useCallback(async () => {
    setLoadingWaDevice(true);
    try {
      const res = await getWhatsappDeviceStatus();
      setWaDevice(res?.data || null);
    } catch (err) {
      showToast(err?.message || 'Gagal memeriksa perangkat WhatsApp Fonnte.', 'error');
    } finally {
      setLoadingWaDevice(false);
    }
  }, [showToast]);

  useEffect(() => {
    if (activeTab === 'announcements') {
      loadAnnouncements();
    } else if (activeTab === 'whatsapp') {
      loadWaDevice();
    }
  }, [activeTab, loadAnnouncements, loadWaDevice]);

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const handleOpenDetail = async (item) => {
    setSelectedStudent(item);
    setEditStatus(item.status || 'Menunggu');
    setEditStatusNote(item.statusNote || '');
    setWaNotifyMessage('');
    setStudentHistory([]);
    setLoadingDetail(true);
    try {
      const [detail, history] = await Promise.all([
        fetchApplicantDetail(item.id),
        fetchApplicantHistory(item.id).catch(() => []),
      ]);
      if (detail) {
        setSelectedStudent(detail);
        setEditStatus(detail.status || 'Menunggu');
        setEditStatusNote(detail.statusNote || '');
      }
      setStudentHistory(history);
    } catch (err) {
      showToast(err?.message || 'Gagal memuat detail pendaftar.', 'error');
    } finally {
      setLoadingDetail(false);
    }
  };

  const handleQuickStatus = async (id, newStatus) => {
    try {
      await updateStudentStatus(id, newStatus);
      showToast(`Status santri diperbarui menjadi: ${newStatus}`);
    } catch (err) {
      showToast(err?.message || 'Gagal memperbarui status.', 'error');
    }
  };

  const handleSaveDetailStatus = async (e) => {
    e.preventDefault();
    if (!selectedStudent) return;
    setSavingStatus(true);
    try {
      await updateStudentStatus(selectedStudent.id, editStatus, editStatusNote);
      const [detail, history] = await Promise.all([
        fetchApplicantDetail(selectedStudent.id),
        fetchApplicantHistory(selectedStudent.id).catch(() => []),
      ]);
      if (detail) setSelectedStudent(detail);
      setStudentHistory(history);
      showToast(`Status ${selectedStudent.id} berhasil disimpan: ${editStatus}`);
    } catch (err) {
      showToast(err?.message || 'Gagal menyimpan pembaruan status.', 'error');
    } finally {
      setSavingStatus(false);
    }
  };

  const handleDocStatusChange = async (docType, verificationStatus) => {
    if (!selectedStudent) return;
    try {
      await updateDocumentStatus(selectedStudent.id, docType, verificationStatus);
      const detail = await fetchApplicantDetail(selectedStudent.id);
      if (detail) setSelectedStudent(detail);
      showToast(`Status dokumen ${docType.toUpperCase()} diperbarui.`);
    } catch (err) {
      showToast(err?.message || 'Gagal memperbarui status dokumen.', 'error');
    }
  };

  const handleViewDocument = async (docType) => {
    if (!selectedStudent) return;
    // Tab dibuka sebelum await agar tidak diblokir popup blocker.
    const tab = window.open('', '_blank');
    try {
      const blob = await getApplicantDocumentBlob(selectedStudent.id, docType);
      const url = URL.createObjectURL(blob);
      if (tab) tab.location.href = url;
      else window.location.assign(url);
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    } catch (err) {
      tab?.close();
      showToast(err?.message || 'Gagal membuka berkas.', 'error');
    }
  };

  const handleNotifyApplicantWa = async () => {
    if (!selectedStudent) return;
    setSendingWaNotify(true);
    try {
      const res = await notifyApplicantWhatsapp(selectedStudent.id, waNotifyMessage.trim());
      showToast(res?.message || 'Notifikasi WhatsApp berhasil dikirim ke orang tua.');
      setWaNotifyMessage('');
    } catch (err) {
      showToast(err?.message || 'Gagal mengirim notifikasi WhatsApp.', 'error');
    } finally {
      setSendingWaNotify(false);
    }
  };

  const handleDeleteStudent = async (id) => {
    try {
      await deleteStudent(id);
      setDeleteConfirmId(null);
      if (selectedStudent && selectedStudent.id === id) {
        setSelectedStudent(null);
      }
      showToast('Data pendaftar berhasil dihapus.');
    } catch (err) {
      showToast(err?.message || 'Gagal menghapus pendaftar.', 'error');
    }
  };

  const handleExportCSV = async () => {
    try {
      await exportCsv({ status: statusFilter, program: programFilter, search: searchTerm.trim() });
      showToast('Laporan pendaftaran berhasil diunduh (.CSV)');
    } catch (err) {
      showToast(err?.message || 'Gagal mengekspor CSV.', 'error');
    }
  };

  // Announcements Handlers
  const handleSubmitAnnouncement = async (e) => {
    e.preventDefault();
    try {
      if (editingAnnouncementId) {
        await updateAnnouncement(editingAnnouncementId, annForm);
        showToast('Pengumuman berhasil diperbarui.');
      } else {
        await createAnnouncement(annForm);
        showToast('Pengumuman baru berhasil diterbitkan.');
      }
      setEditingAnnouncementId(null);
      setAnnForm({
        publishedDateText: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }),
        publishedAt: new Date().toISOString().slice(0, 10),
        category: 'Informasi',
        title: '',
        summary: '',
        bodyContent: '',
        isPublished: true,
      });
      await loadAnnouncements();
    } catch (err) {
      showToast(err?.message || 'Gagal menyimpan pengumuman.', 'error');
    }
  };

  const handleDeleteAnnouncement = async (id) => {
    try {
      await deleteAnnouncement(id);
      showToast('Pengumuman berhasil dihapus.');
      await loadAnnouncements();
    } catch (err) {
      showToast(err?.message || 'Gagal menghapus pengumuman.', 'error');
    }
  };

  // Master Data Handlers
  const handleSaveInstitution = async (e) => {
    e.preventDefault();
    try {
      await updateInstitutionProfile(instForm);
      await updatePpdbSetting('registration_open', regOpenFlag);
      await refreshPublicData();
      showToast('Profil lembaga & pengaturan pendaftaran berhasil disimpan.');
    } catch (err) {
      showToast(err?.message || 'Gagal menyimpan profil lembaga.', 'error');
    }
  };

  const handleSaveProgram = async (id) => {
    try {
      const draft = programDrafts[id];
      await updateProgramClass(id, {
        quotaCapacity: Number(draft.quotaCapacity),
        ratio: draft.ratio,
      });
      await refreshPublicData();
      await fetchSummary();
      showToast('Kuota dan rasio program kelas diperbarui.');
    } catch (err) {
      showToast(err?.message || 'Gagal memperbarui program kelas.', 'error');
    }
  };

  const handleSaveSchedule = async (id) => {
    try {
      const draft = scheduleDrafts[id];
      await updateScheduleStage(id, draft);
      await refreshPublicData();
      showToast('Tahapan jadwal PPDB diperbarui.');
    } catch (err) {
      showToast(err?.message || 'Gagal memperbarui jadwal PPDB.', 'error');
    }
  };

  // Custom WA Handler
  const handleSendCustomWa = async (e) => {
    e.preventDefault();
    if (!waCustomForm.target.trim() || !waCustomForm.message.trim()) {
      showToast('Nomor tujuan dan isi pesan wajib diisi.', 'error');
      return;
    }
    setSendingCustomWa(true);
    try {
      const res = await sendCustomWhatsapp({
        target: waCustomForm.target.trim(),
        message: waCustomForm.message.trim(),
      });
      showToast(res?.message || 'Pesan WhatsApp berhasil dikirim.');
      setWaCustomForm({ target: '', message: '' });
      loadWaDevice();
    } catch (err) {
      showToast(err?.message || 'Gagal mengirim pesan WhatsApp.', 'error');
    } finally {
      setSendingCustomWa(false);
    }
  };

  const stats = summary?.stats || {
    totalCount: 0,
    waitingCount: 0,
    repairCount: 0,
    acceptedCount: 0,
    rejectedCount: 0,
  };

  const renderStatusPill = (status) => {
    if (status === 'Diterima') {
      return <span className="pill-status pill-status-success">&bull; Diterima</span>;
    }
    if (status === 'Ditolak' || status === 'Tidak Diterima') {
      return <span className="pill-status pill-status-danger">&bull; {status}</span>;
    }
    if (status === 'Perlu Perbaikan') {
      return <span className="pill-status pill-status-info">&bull; Perlu Perbaikan</span>;
    }
    return <span className="pill-status pill-status-warning">&bull; {status || 'Menunggu'}</span>;
  };

  return (
    <div className="admin-page-bg">
      {/* Toast Notification */}
      {toastMessage && (
        <div
          className="admin-toast"
          style={{ borderLeftColor: toastType === 'error' ? '#dc2626' : '#10b981' }}
          role="status"
        >
          {toastType === 'error' ? (
            <IconAlertCircle size={18} color="#dc2626" />
          ) : (
            <IconCheckCircle size={18} color="#10b981" />
          )}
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
              <h1 className="admin-school-name">
                {institution.name}
                <span className="admin-role-pill">{adminUser?.role || 'admin'}</span>
              </h1>
              <p className="admin-subtitle">
                {adminUser?.fullName || adminUser?.username || 'Petugas PPDB'} &bull; Dashboard PPDB TA {institution.year}
              </p>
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

        {/* Navigation Tabs */}
        <div className="admin-tabs-bar" role="tablist">
          <button
            type="button"
            className={`admin-tab-btn ${activeTab === 'applicants' ? 'active' : ''}`}
            onClick={() => setActiveTab('applicants')}
          >
            <IconUsers size={16} />
            <span>Data Pendaftar</span>
          </button>
          <button
            type="button"
            className={`admin-tab-btn ${activeTab === 'announcements' ? 'active' : ''}`}
            onClick={() => setActiveTab('announcements')}
          >
            <IconInfo size={16} />
            <span>Pengumuman</span>
          </button>
          {isSuperAdmin && (
            <button
              type="button"
              className={`admin-tab-btn ${activeTab === 'master' ? 'active' : ''}`}
              onClick={() => setActiveTab('master')}
            >
              <IconSettings size={16} />
              <span>Master &amp; Pengaturan</span>
            </button>
          )}
          <button
            type="button"
            className={`admin-tab-btn ${activeTab === 'whatsapp' ? 'active' : ''}`}
            onClick={() => setActiveTab('whatsapp')}
          >
            <IconPhone size={16} />
            <span>WhatsApp Gateway</span>
          </button>
        </div>

        {/* TAB 1: DATA PENDAFTAR */}
        {activeTab === 'applicants' && (
          <>
            <section className="admin-stats-grid">
              <div
                className={`admin-stat-card ${statusFilter === 'Semua' ? 'stat-card-active' : ''}`}
                onClick={() => { setStatusFilter('Semua'); setPage(1); }}
                title="Klik untuk tampilkan semua pendaftar"
              >
                <div className="admin-stat-icon-wrapper stat-icon-purple">
                  <IconUsers size={22} color="#5e5ce6" />
                </div>
                <div className="admin-stat-details">
                  <span className="admin-stat-number">{stats.totalCount}</span>
                  <span className="admin-stat-label">Total Pendaftar</span>
                </div>
              </div>

              <div
                className={`admin-stat-card ${statusFilter === 'Menunggu' ? 'stat-card-active' : ''}`}
                onClick={() => { setStatusFilter('Menunggu'); setPage(1); }}
                title="Klik untuk memfilter status Menunggu / Diproses"
              >
                <div className="admin-stat-icon-wrapper stat-icon-yellow">
                  <IconClock size={22} color="#d97706" />
                </div>
                <div className="admin-stat-details">
                  <span className="admin-stat-number">{stats.waitingCount}</span>
                  <span className="admin-stat-label">Menunggu / Diproses</span>
                </div>
              </div>

              <div
                className={`admin-stat-card ${statusFilter === 'Diterima' ? 'stat-card-active' : ''}`}
                onClick={() => { setStatusFilter('Diterima'); setPage(1); }}
                title="Klik untuk memfilter pendaftar Diterima"
              >
                <div className="admin-stat-icon-wrapper stat-icon-green">
                  <IconCheckCircle size={22} color="#059669" />
                </div>
                <div className="admin-stat-details">
                  <span className="admin-stat-number">{stats.acceptedCount}</span>
                  <span className="admin-stat-label">Diterima</span>
                </div>
              </div>

              <div
                className={`admin-stat-card ${statusFilter === 'Ditolak' ? 'stat-card-active' : ''}`}
                onClick={() => { setStatusFilter('Ditolak'); setPage(1); }}
                title="Klik untuk memfilter pendaftar Ditolak"
              >
                <div className="admin-stat-icon-wrapper stat-icon-red">
                  <IconAlertCircle size={22} color="#dc2626" />
                </div>
                <div className="admin-stat-details">
                  <span className="admin-stat-number">{stats.rejectedCount}</span>
                  <span className="admin-stat-label">Ditolak</span>
                </div>
              </div>
            </section>

            <main className="admin-main-card">
              <div className="admin-card-header">
                <div className="admin-card-title-group">
                  <div className="admin-table-icon">
                    <IconFileText size={18} color="var(--color-primary)" />
                  </div>
                  <div>
                    <h2 className="admin-section-heading">Daftar Peserta Didik Baru</h2>
                    <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                      Status: <strong>{statusFilter}</strong> &bull; Jenjang: <strong>{programFilter}</strong>
                      {stats.repairCount > 0 && (
                        <>
                          {' '}&bull;{' '}
                          <button
                            type="button"
                            onClick={() => { setStatusFilter('Perlu Perbaikan'); setPage(1); }}
                            style={{ background: 'none', border: 'none', color: '#be185d', fontWeight: 600, cursor: 'pointer', padding: 0, textDecoration: 'underline' }}
                          >
                            {stats.repairCount} Perlu Perbaikan
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="admin-toolbar-right">
                  <div className="admin-filter-group">
                    <IconFilter size={14} color="#64748b" />
                    <select
                      value={statusFilter}
                      onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
                      className="admin-select-filter"
                      aria-label="Filter status pendaftaran"
                    >
                      <option value="Semua">Semua Status</option>
                      <option value="Menunggu">Menunggu / Diproses</option>
                      <option value="Diproses">Diproses</option>
                      <option value="Perlu Perbaikan">Perlu Perbaikan</option>
                      <option value="Diterima">Diterima</option>
                      <option value="Ditolak">Ditolak</option>
                    </select>
                  </div>

                  <div className="admin-filter-group">
                    <select
                      value={programFilter}
                      onChange={(e) => { setProgramFilter(e.target.value); setPage(1); }}
                      className="admin-select-filter"
                      aria-label="Filter jenjang kelas"
                    >
                      <option value="Semua">Semua Jenjang</option>
                      <option value="KB">Kelompok Bermain (KB)</option>
                      <option value="RA Kelompok A">RA Kelompok A</option>
                      <option value="RA Kelompok B">RA Kelompok B</option>
                    </select>
                  </div>

                  <div className="admin-search-box">
                    <IconSearch size={15} color="#888" />
                    <input
                      type="text"
                      placeholder="Cari santri, wali, HP..."
                      value={searchTerm}
                      onChange={(e) => { setSearchTerm(e.target.value); setPage(1); }}
                      className="admin-search-input"
                    />
                  </div>

                  <span className="admin-badge-count">{meta.total ?? students.length} Data</span>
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
                          <IconEye size={14} /> Detail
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
                    {isLoading ? (
                      <tr>
                        <td colSpan="8" style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>
                          Memuat data pendaftar dari server...
                        </td>
                      </tr>
                    ) : applicantsError ? (
                      <tr>
                        <td colSpan="8" role="alert" style={{ textAlign: 'center', padding: '40px', color: '#dc2626' }}>
                          <div style={{ marginBottom: '8px' }}>
                            <IconAlertCircle size={28} color="#dc2626" />
                          </div>
                          <strong>{applicantsError}</strong>
                          <div style={{ fontSize: '0.82rem', marginTop: '4px' }}>
                            Muat ulang halaman untuk mencoba lagi.
                          </div>
                        </td>
                      </tr>
                    ) : students.length === 0 ? (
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
                      students.map((item, index) => {
                        const isPending = item.status === 'Menunggu' || item.status === 'Diproses' || item.status === 'Perlu Perbaikan';
                        const rowNumber = ((meta.page || 1) - 1) * (meta.limit || 20) + index + 1;

                        return (
                          <tr key={item.id}>
                            <td style={{ color: '#888', fontWeight: 600 }}>{rowNumber}</td>
                            <td>
                              <strong>{item.nickname || item.studentName}</strong>
                              {item.nickname && item.studentName !== item.nickname && (
                                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{item.studentName}</div>
                              )}
                              <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                                {item.id} &bull; {item.program}
                              </div>
                            </td>
                            <td>{item.parentName}</td>
                            <td>
                              <a
                                href={`https://wa.me/${(item.parentPhone || '').replace(/\D/g, '').replace(/^0/, '62')}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="phone-link"
                                title="Hubungi via WhatsApp"
                              >
                                {item.parentPhone}
                              </a>
                            </td>
                            <td>{item.registrationDate}</td>
                            <td>{renderStatusPill(item.status)}</td>
                            <td>
                              <button
                                type="button"
                                onClick={() => handleOpenDetail(item)}
                                className="btn-table-view"
                                title="Lihat kelengkapan berkas, histori & verifikasi"
                              >
                                <IconEye size={16} />
                              </button>
                            </td>
                            <td>
                              <div className="admin-actions-cell">
                                {isPending ? (
                                  <>
                                    <button
                                      type="button"
                                      onClick={() => handleQuickStatus(item.id, 'Diterima')}
                                      className="btn-action-accept"
                                      title="Terima pendaftaran siswa ini"
                                    >
                                      <IconCheck size={13} /> Terima
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleQuickStatus(item.id, 'Ditolak')}
                                      className="btn-action-reject"
                                      title="Tolak pendaftaran siswa ini"
                                    >
                                      <IconX size={13} /> Tolak
                                    </button>
                                  </>
                                ) : (
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <span className="text-verified-label">● Terverifikasi</span>
                                    <button
                                      type="button"
                                      onClick={() => handleOpenDetail(item)}
                                      className="btn-action-reset"
                                      title="Kelola status & catatan"
                                    >
                                      Ubah
                                    </button>
                                  </div>
                                )}

                                {isSuperAdmin && (
                                  <button
                                    type="button"
                                    onClick={() => setDeleteConfirmId(item.id)}
                                    className="btn-action-delete"
                                    title="Hapus data santri ini"
                                  >
                                    <IconTrash size={13} color="#ef4444" />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>

              {meta.totalPages > 1 && (
                <div className="admin-pagination">
                  <span>
                    Halaman {meta.page} dari {meta.totalPages} (Total {meta.total} pendaftar)
                  </span>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline"
                      disabled={page <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                    >
                      Sebelumnya
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline"
                      disabled={page >= meta.totalPages}
                      onClick={() => setPage((p) => p + 1)}
                    >
                      Berikutnya
                    </button>
                  </div>
                </div>
              )}
            </main>
          </>
        )}

        {/* TAB 2: KELOLA PENGUMUMAN */}
        {activeTab === 'announcements' && (
          <main className="admin-main-card">
            <div className="admin-card-header">
              <div className="admin-card-title-group">
                <div className="admin-table-icon">
                  <IconInfo size={18} color="var(--color-primary)" />
                </div>
                <div>
                  <h2 className="admin-section-heading">Manajemen Pengumuman &amp; Surat Edaran</h2>
                  <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                    Terbitkan atau perbarui pengumuman resmi yang tampil di halaman Pengumuman PPDB
                  </div>
                </div>
              </div>
            </div>

            <div className="admin-panel-grid">
              <form onSubmit={handleSubmitAnnouncement} className="admin-subcard">
                <h3 style={{ margin: '0 0 12px 0', fontSize: '1rem' }}>
                  {editingAnnouncementId ? 'Edit Pengumuman' : 'Buat Pengumuman Baru'}
                </h3>
                <div className="form-group">
                  <label className="form-label" htmlFor="ann-title">Judul Pengumuman</label>
                  <input
                    id="ann-title"
                    type="text"
                    className="input-field"
                    required
                    value={annForm.title}
                    onChange={(e) => setAnnForm((p) => ({ ...p, title: e.target.value }))}
                  />
                </div>
                <div className="grid grid-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="ann-category">Kategori</label>
                    <select
                      id="ann-category"
                      className="input-field"
                      value={annForm.category}
                      onChange={(e) => setAnnForm((p) => ({ ...p, category: e.target.value }))}
                    >
                      <option value="Informasi">Informasi</option>
                      <option value="Jadwal">Jadwal</option>
                      <option value="PPDB">PPDB</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="ann-date-text">Label Tanggal</label>
                    <input
                      id="ann-date-text"
                      type="text"
                      className="input-field"
                      required
                      value={annForm.publishedDateText}
                      onChange={(e) => setAnnForm((p) => ({ ...p, publishedDateText: e.target.value }))}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="ann-summary">Ringkasan</label>
                  <textarea
                    id="ann-summary"
                    className="input-field"
                    required
                    value={annForm.summary}
                    onChange={(e) => setAnnForm((p) => ({ ...p, summary: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="ann-body">Isi Lengkap Surat Edaran</label>
                  <textarea
                    id="ann-body"
                    className="input-field"
                    value={annForm.bodyContent}
                    onChange={(e) => setAnnForm((p) => ({ ...p, bodyContent: e.target.value }))}
                  />
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button type="submit" className="btn btn-primary btn-sm">
                    {editingAnnouncementId ? 'Simpan Perubahan' : 'Terbitkan Pengumuman'}
                  </button>
                  {editingAnnouncementId && (
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => {
                        setEditingAnnouncementId(null);
                        setAnnForm({
                          publishedDateText: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }),
                          publishedAt: new Date().toISOString().slice(0, 10),
                          category: 'Informasi',
                          title: '',
                          summary: '',
                          bodyContent: '',
                          isPublished: true,
                        });
                      }}
                    >
                      Batal Edit
                    </button>
                  )}
                </div>
              </form>

              <div className="admin-subcard">
                <h3 style={{ margin: '0 0 12px 0', fontSize: '1rem' }}>
                  Daftar Pengumuman ({announcements.length})
                </h3>
                {loadingAnnouncements ? (
                  <p className="text-muted">Memuat daftar pengumuman...</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {announcements.map((item) => (
                      <div key={item.id} style={{ background: '#fff', padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                        <div className="flex-between" style={{ marginBottom: '6px', gap: '8px' }}>
                          <span className="badge badge-official">{item.category}</span>
                          <span style={{ fontSize: '0.78rem', color: '#64748b' }}>{item.date}</span>
                        </div>
                        <strong style={{ display: 'block', fontSize: '0.92rem', marginBottom: '4px' }}>{item.title}</strong>
                        <p style={{ fontSize: '0.82rem', color: '#64748b', margin: '0 0 10px 0' }}>{item.summary}</p>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => {
                              setEditingAnnouncementId(item.id);
                              setAnnForm({
                                publishedDateText: item.date || '',
                                publishedAt: item.publishedAt || new Date().toISOString().slice(0, 10),
                                category: item.category || 'Informasi',
                                title: item.title || '',
                                summary: item.summary || '',
                                bodyContent: item.bodyContent || '',
                                isPublished: true,
                              });
                            }}
                          >
                            Edit
                          </button>
                          {isSuperAdmin && (
                            <button
                              type="button"
                              className="btn-action-reject"
                              onClick={() => handleDeleteAnnouncement(item.id)}
                            >
                              <IconTrash size={13} /> Hapus
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </main>
        )}

        {/* TAB 3: MASTER DATA & PENGATURAN (ADMIN ONLY) */}
        {activeTab === 'master' && isSuperAdmin && (
          <main className="admin-main-card">
            <div className="admin-card-header">
              <div className="admin-card-title-group">
                <div className="admin-table-icon">
                  <IconSettings size={18} color="var(--color-primary)" />
                </div>
                <div>
                  <h2 className="admin-section-heading">Master Data Lembaga, Kuota &amp; Jadwal PPDB</h2>
                  <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                    Perubahan langsung tersinkron ke halaman publik Beranda, Pendaftaran, dan Footer
                  </div>
                </div>
              </div>
            </div>

            <div className="admin-panel-grid">
              <form onSubmit={handleSaveInstitution} className="admin-subcard">
                <h3 style={{ margin: '0 0 12px 0', fontSize: '1rem' }}>Profil Operasional &amp; Status PPDB</h3>
                <div className="form-group">
                  <label className="form-label" htmlFor="inst-period">Periode Gelombang Aktif</label>
                  <input
                    id="inst-period"
                    type="text"
                    className="input-field"
                    value={instForm.period}
                    onChange={(e) => setInstForm((p) => ({ ...p, period: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="inst-hours">Jam Layanan Sekretariat</label>
                  <input
                    id="inst-hours"
                    type="text"
                    className="input-field"
                    value={instForm.hours}
                    onChange={(e) => setInstForm((p) => ({ ...p, hours: e.target.value }))}
                  />
                </div>
                <div className="grid grid-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="inst-phone">No. Telepon / WA</label>
                    <input
                      id="inst-phone"
                      type="text"
                      className="input-field"
                      value={instForm.phone}
                      onChange={(e) => setInstForm((p) => ({ ...p, phone: e.target.value }))}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="inst-email">Email Resmi</label>
                    <input
                      id="inst-email"
                      type="email"
                      className="input-field"
                      value={instForm.email}
                      onChange={(e) => setInstForm((p) => ({ ...p, email: e.target.value }))}
                    />
                  </div>
                </div>
                <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input
                    id="reg-open-toggle"
                    type="checkbox"
                    checked={regOpenFlag}
                    onChange={(e) => setRegOpenFlag(e.target.checked)}
                    style={{ width: '16px', height: '16px' }}
                  />
                  <label htmlFor="reg-open-toggle" style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                    Buka Formulir Pendaftaran Online (`registration_open`)
                  </label>
                </div>
                <button type="submit" className="btn btn-primary btn-sm">
                  Simpan Profil &amp; Pengaturan
                </button>
              </form>

              <div className="admin-subcard">
                <h3 style={{ margin: '0 0 12px 0', fontSize: '1rem' }}>Kuota &amp; Rasio Program Kelas</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {classes.map((cls) => {
                    const draft = programDrafts[cls.id] || { quotaCapacity: cls.quotaCapacity ?? 20, ratio: cls.ratio || '' };
                    return (
                      <div key={cls.id || cls.name} style={{ background: '#fff', padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                        <strong style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>{cls.name}</strong>
                        <div className="grid grid-2" style={{ gap: '8px' }}>
                          <div>
                            <label className="form-label" style={{ fontSize: '0.78rem' }}>Kuota (Santri)</label>
                            <input
                              type="number"
                              min="1"
                              className="input-field"
                              value={draft.quotaCapacity}
                              onChange={(e) =>
                                setProgramDrafts((p) => ({
                                  ...p,
                                  [cls.id]: { ...draft, quotaCapacity: e.target.value },
                                }))
                              }
                            />
                          </div>
                          <div>
                            <label className="form-label" style={{ fontSize: '0.78rem' }}>Rasio Pembimbing</label>
                            <input
                              type="text"
                              className="input-field"
                              value={draft.ratio}
                              onChange={(e) =>
                                setProgramDrafts((p) => ({
                                  ...p,
                                  [cls.id]: { ...draft, ratio: e.target.value },
                                }))
                              }
                            />
                          </div>
                        </div>
                        {cls.id && (
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            style={{ marginTop: '8px' }}
                            onClick={() => handleSaveProgram(cls.id)}
                          >
                            Simpan Kelas
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="admin-subcard" style={{ marginTop: '20px' }}>
              <h3 style={{ margin: '0 0 12px 0', fontSize: '1rem' }}>Jadwal Tahapan PPDB</h3>
              <div className="grid grid-2">
                {schedules.map((sch) => {
                  const draft = scheduleDrafts[sch.id] || { stage: sch.stage, date: sch.date, status: sch.status };
                  return (
                    <div key={sch.id || sch.stage} style={{ background: '#fff', padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                      <div className="form-group" style={{ marginBottom: '8px' }}>
                        <label className="form-label" style={{ fontSize: '0.78rem' }}>Nama Tahapan</label>
                        <input
                          type="text"
                          className="input-field"
                          value={draft.stage}
                          onChange={(e) =>
                            setScheduleDrafts((p) => ({ ...p, [sch.id]: { ...draft, stage: e.target.value } }))
                          }
                        />
                      </div>
                      <div className="grid grid-2" style={{ gap: '8px' }}>
                        <div>
                          <label className="form-label" style={{ fontSize: '0.78rem' }}>Tanggal</label>
                          <input
                            type="text"
                            className="input-field"
                            value={draft.date}
                            onChange={(e) =>
                              setScheduleDrafts((p) => ({ ...p, [sch.id]: { ...draft, date: e.target.value } }))
                            }
                          />
                        </div>
                        <div>
                          <label className="form-label" style={{ fontSize: '0.78rem' }}>Status</label>
                          <input
                            type="text"
                            className="input-field"
                            value={draft.status}
                            onChange={(e) =>
                              setScheduleDrafts((p) => ({ ...p, [sch.id]: { ...draft, status: e.target.value } }))
                            }
                          />
                        </div>
                      </div>
                      {sch.id && (
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          style={{ marginTop: '8px' }}
                          onClick={() => handleSaveSchedule(sch.id)}
                        >
                          Update Jadwal
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </main>
        )}

        {/* TAB 4: WHATSAPP GATEWAY (FONNTE) */}
        {activeTab === 'whatsapp' && (
          <main className="admin-main-card">
            <div className="admin-card-header">
              <div className="admin-card-title-group">
                <div className="admin-table-icon">
                  <IconPhone size={18} color="var(--color-primary)" />
                </div>
                <div>
                  <h2 className="admin-section-heading">WhatsApp Gateway (Fonnte)</h2>
                  <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                    Pantau status koneksi perangkat Fonnte dan kirim pesan WhatsApp kepada wali santri
                  </div>
                </div>
              </div>
              <button type="button" className="btn btn-outline btn-sm" onClick={loadWaDevice} disabled={loadingWaDevice}>
                <IconRefresh size={14} />
                <span>{loadingWaDevice ? 'Memeriksa...' : 'Refresh Status Device'}</span>
              </button>
            </div>

            <div className="admin-panel-grid">
              <div className="admin-subcard">
                <h3 style={{ margin: '0 0 12px 0', fontSize: '1rem' }}>Status Perangkat Terhubung</h3>
                {loadingWaDevice ? (
                  <p className="text-muted">Memeriksa koneksi Fonnte...</p>
                ) : waDevice ? (
                  <div style={{ display: 'grid', gap: '8px', fontSize: '0.88rem' }}>
                    <div>
                      <strong>Status Koneksi:</strong>{' '}
                      <span className={`pill-status ${waDevice.connected ? 'pill-status-success' : 'pill-status-danger'}`}>
                        {waDevice.connected ? 'Terhubung' : 'Terputus'} ({waDevice.deviceStatus || '-'})
                      </span>
                    </div>
                    <div><strong>Nomor Perangkat:</strong> {waDevice.device || '-'}</div>
                    <div><strong>Nama Perangkat:</strong> {waDevice.name || '-'}</div>
                    <div><strong>Paket / Sisa Kuota:</strong> {waDevice.package || '-'} ({waDevice.quota ?? '-'} pesan)</div>
                    <div><strong>Masa Aktif:</strong> {waDevice.expired || '-'}</div>
                    <div><strong>Terkirim:</strong> {waDevice.messagesSent ?? 0} pesan</div>
                  </div>
                ) : (
                  <p className="text-muted">Status perangkat Fonnte tidak tersedia.</p>
                )}
              </div>

              <form onSubmit={handleSendCustomWa} className="admin-subcard">
                <h3 style={{ margin: '0 0 12px 0', fontSize: '1rem' }}>Kirim Pesan WhatsApp Kustom</h3>
                <div className="form-group">
                  <label className="form-label" htmlFor="wa-target">Nomor Tujuan WhatsApp</label>
                  <input
                    id="wa-target"
                    type="text"
                    className="input-field"
                    placeholder="Contoh: 081234567890"
                    value={waCustomForm.target}
                    onChange={(e) => setWaCustomForm((p) => ({ ...p, target: e.target.value }))}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="wa-message">Isi Pesan</label>
                  <textarea
                    id="wa-message"
                    className="input-field"
                    placeholder="Assalamu'alaikum Wr. Wb. ..."
                    value={waCustomForm.message}
                    onChange={(e) => setWaCustomForm((p) => ({ ...p, message: e.target.value }))}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-sm" disabled={sendingCustomWa}>
                  <IconPhone size={14} />
                  <span>{sendingCustomWa ? 'Mengirim...' : 'Kirim Pesan WhatsApp'}</span>
                </button>
              </form>
            </div>
          </main>
        )}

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
                  Apakah Anda yakin ingin menghapus data santri <strong>{deleteConfirmId}</strong> secara permanen dari database PPDB?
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

        {/* Modal Detail Berkas, Status, Histori & Notifikasi WA */}
        {selectedStudent && (
          <div className="admin-modal-overlay" onClick={() => setSelectedStudent(null)}>
            <div className="admin-modal-card admin-modal-card-lg" onClick={(e) => e.stopPropagation()}>
              <div className="admin-modal-header">
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--color-primary)' }}>
                    Detail Berkas &amp; Verifikasi Pendaftar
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
                    <div>{selectedStudent.program || '-'}</div>
                  </div>
                  <div>
                    <strong>NIK Santri:</strong>
                    <div>{selectedStudent.nik || '-'}</div>
                  </div>
                  <div>
                    <strong>Jenis Kelamin:</strong>
                    <div>{selectedStudent.gender || '-'}</div>
                  </div>
                  <div>
                    <strong>No. WhatsApp Orang Tua:</strong>
                    <div>
                      <a
                        href={`https://wa.me/${(selectedStudent.parentPhone || '').replace(/\D/g, '').replace(/^0/, '62')}`}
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

                {/* Verifikasi Dokumen */}
                <div style={{ marginTop: '20px' }}>
                  <h4 style={{ margin: '0 0 10px 0', fontSize: '0.95rem', color: '#333' }}>
                    Dokumen Persyaratan ({loadingDetail ? 'Memuat...' : 'Verifikasi'}):
                  </h4>
                  {Array.isArray(selectedStudent.documents) ? (
                    <ul className="modal-doc-list">
                      {selectedStudent.documents.map((doc) => (
                        <li key={doc.type} style={{ flexWrap: 'wrap', gap: '8px' }}>
                          <div>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                              <IconFileText size={16} color="var(--color-primary)" />
                              {doc.name}
                            </span>
                            <div style={{ fontSize: '0.76rem', color: '#64748b', marginLeft: '24px' }}>
                              File: {doc.fileName}
                            </div>
                          </div>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => handleViewDocument(doc.type)}
                          >
                            Lihat Berkas
                          </button>
                          <select
                            className="admin-select-filter"
                            style={{ background: '#fff', border: '1px solid #cbd5e1', borderRadius: '6px', padding: '4px 8px' }}
                            value={doc.verificationStatus || 'Sedang Ditinjau'}
                            onChange={(e) => handleDocStatusChange(doc.type, e.target.value)}
                            aria-label={`Status dokumen ${doc.name}`}
                          >
                            {DOC_STATUS_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>{opt}</option>
                            ))}
                          </select>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ul className="modal-doc-list">
                      <li>
                        <span>Kartu Keluarga (KK)</span>
                        <span className="doc-pill-ready">{selectedStudent.documents?.kk || '-'}</span>
                      </li>
                      <li>
                        <span>Akta Kelahiran</span>
                        <span className="doc-pill-ready">{selectedStudent.documents?.akta || '-'}</span>
                      </li>
                      <li>
                        <span>Pas Foto Santri (3x4)</span>
                        <span className="doc-pill-ready">{selectedStudent.documents?.foto || '-'}</span>
                      </li>
                    </ul>
                  )}
                </div>

                {/* Form Update Status & Catatan Panitia */}
                <form onSubmit={handleSaveDetailStatus} className="admin-subcard" style={{ marginTop: '20px' }}>
                  <h4 style={{ margin: '0 0 10px 0', fontSize: '0.95rem' }}>Pembaruan Status &amp; Catatan Panitia</h4>
                  <div className="form-group" style={{ marginBottom: '10px' }}>
                    <label className="form-label" htmlFor="detail-status-select">Status Pendaftaran</label>
                    <select
                      id="detail-status-select"
                      className="input-field"
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value)}
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group" style={{ marginBottom: '12px' }}>
                    <label className="form-label" htmlFor="detail-status-note">Catatan Panitia (tampil pada Cek Status)</label>
                    <textarea
                      id="detail-status-note"
                      className="input-field"
                      value={editStatusNote}
                      onChange={(e) => setEditStatusNote(e.target.value)}
                      placeholder="Masukkan keterangan hasil verifikasi atau instruksi perbaikan berkas..."
                    />
                  </div>
                  <button type="submit" className="btn btn-primary btn-sm" disabled={savingStatus}>
                    <IconCheck size={14} />
                    <span>{savingStatus ? 'Menyimpan...' : 'Simpan Status & Catatan'}</span>
                  </button>
                </form>

                {/* Kirim Notifikasi WhatsApp ke Orang Tua */}
                <div className="admin-subcard" style={{ marginTop: '16px' }}>
                  <h4 style={{ margin: '0 0 8px 0', fontSize: '0.95rem' }}>Kirim Notifikasi WhatsApp (Fonnte)</h4>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <input
                      type="text"
                      className="input-field"
                      style={{ flex: 1, minWidth: '200px' }}
                      placeholder="Kosongkan untuk pakai template status otomatis..."
                      value={waNotifyMessage}
                      onChange={(e) => setWaNotifyMessage(e.target.value)}
                    />
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={handleNotifyApplicantWa}
                      disabled={sendingWaNotify}
                    >
                      <IconPhone size={14} />
                      <span>{sendingWaNotify ? 'Mengirim...' : 'Kirim Notif WA'}</span>
                    </button>
                  </div>
                </div>

                {/* Histori Status */}
                <div style={{ marginTop: '18px' }}>
                  <h4 style={{ margin: '0 0 8px 0', fontSize: '0.95rem' }}>Riwayat Perubahan Status</h4>
                  {studentHistory.length === 0 ? (
                    <p style={{ fontSize: '0.82rem', color: '#64748b', margin: 0 }}>
                      {loadingDetail ? 'Memuat riwayat...' : 'Belum ada riwayat perubahan status.'}
                    </p>
                  ) : (
                    <ul className="admin-history-list">
                      {studentHistory.map((h) => (
                        <li key={h.id} className="admin-history-item">
                          <div>
                            <strong>{h.previousStatus ? `${h.previousStatus} → ${h.newStatus}` : h.newStatus}</strong>
                            <span style={{ color: '#64748b', marginLeft: '8px' }}>
                              ({h.changedBy || 'Sistem'} &bull; {new Date(h.changedAt).toLocaleString('id-ID')})
                            </span>
                          </div>
                          {h.changeNote && <div style={{ color: '#334155', marginTop: '2px' }}>{h.changeNote}</div>}
                        </li>
                      ))}
                    </ul>
                  )}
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
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

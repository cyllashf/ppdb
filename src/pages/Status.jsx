// src/pages/Status.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePublicData } from '../context/PublicDataContext';
import { checkRegistrationStatus } from '../services/ppdbApi';
import {
  IconSearch,
  IconCheckCircle,
  IconAlertCircle,
  IconClock,
  IconPrinter,
  IconPhone,
  IconSparkles,
  IconFileText,
} from '../components/Icons';

const Status = () => {
  const { institution: INSTITUTION } = usePublicData();
  const [keyword, setKeyword] = useState('');
  const [searchedApplicant, setSearchedApplicant] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const performLookup = async (queryText) => {
    const trimmed = queryText.trim();
    if (!trimmed) return;

    setIsLoading(true);
    setErrorMessage('');
    setHasSearched(false);

    try {
      const res = await checkRegistrationStatus(trimmed);
      setSearchedApplicant(res?.data || null);
      setHasSearched(true);
    } catch (err) {
      if (err?.status === 404 || err?.errorCode === 'APPLICANT_NOT_FOUND') {
        setSearchedApplicant(null);
        setHasSearched(true);
      } else {
        setSearchedApplicant(null);
        setErrorMessage(err?.message || 'Gagal memeriksa status pendaftaran. Silakan coba lagi.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    performLookup(keyword);
  };

  const handleQuickFill = (id) => {
    setKeyword(id);
    performLookup(id);
  };

  const renderBadge = (status) => {
    switch (status) {
      case 'Diterima':
        return (
          <span className="status-badge badge-accepted">
            <IconCheckCircle size={14} color="var(--color-primary)" />
            <span>Diterima (Lolos Seleksi)</span>
          </span>
        );
      case 'Perlu Perbaikan':
        return (
          <span className="status-badge badge-repair">
            <IconAlertCircle size={14} color="var(--color-accent-pink)" />
            <span>Perlu Perbaikan Berkas</span>
          </span>
        );
      case 'Ditolak':
      case 'Tidak Diterima':
        return (
          <span className="status-badge badge-rejected">
            <span>Belum Diterima</span>
          </span>
        );
      case 'Menunggu':
      case 'Diproses':
      default:
        return (
          <span className="status-badge badge-process">
            <IconClock size={14} color="var(--color-accent-yellow-text)" />
            <span>{status === 'Menunggu' ? 'Menunggu Verifikasi' : 'Sedang Diproses (Verifikasi)'}</span>
          </span>
        );
    }
  };

  return (
    <div className="page-container section">
      <div className="container-narrow">
        <div className="section-header" style={{ marginBottom: 'var(--space-28)' }}>
          <span className="section-header-tag text-primary">Layanan Mandiri</span>
          <h2>Pemeriksaan Status Pendaftaran PPDB</h2>
          <p className="text-muted">
            Masukkan Nomor Pendaftaran resmi atau nama lengkap calon santri untuk melihat status verifikasi berkas dan hasil seleksi penerimaan.
          </p>
        </div>

        {/* Kotak Pencarian Nomor Pendaftaran */}
        <div className="card card-top-green" style={{ marginBottom: 'var(--space-28)' }}>
          <form onSubmit={handleSearch}>
            <div className="form-group" style={{ marginBottom: 'var(--space-12)' }}>
              <label htmlFor="searchKeyword" className="form-label">
                Nomor Pendaftaran Santri:
              </label>
              <div className="search-row">
                <input
                  id="searchKeyword"
                  type="text"
                  placeholder="Contoh: RAFI-2026-00124 atau Ahmad Rayyan"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  className="input-field"
                />
                <button type="submit" className="btn btn-primary" disabled={isLoading}>
                  <IconSearch size={18} />
                  <span>{isLoading ? 'Mencari...' : 'Cari Data Santri'}</span>
                </button>
              </div>
            </div>
          </form>

          {errorMessage && (
            <div className="admin-error-box" role="alert" style={{ marginTop: 'var(--space-12)', marginBottom: 0 }}>
              <IconAlertCircle size={18} color="#991b1b" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Quick Demo Chips (Tri-Color Demo Buttons) */}
          <div style={{ borderTop: '1px solid var(--color-border-light)', paddingTop: 'var(--space-12)', fontSize: '0.82rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
              <IconSparkles size={14} color="var(--color-accent-yellow)" />
              <span className="text-muted">Pilih contoh nomor pendaftaran untuk menguji variasi status:</span>
            </div>
            <div style={{ display: 'inline-flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="badge badge-official"
                style={{ cursor: 'pointer', border: '1px solid var(--color-primary)' }}
                onClick={() => handleQuickFill('RAFI-2026-00124')}
              >
                RAFI-2026-00124 (Status Hijau: Diterima)
              </button>
              <button
                type="button"
                className="badge badge-accent"
                style={{ cursor: 'pointer', border: '1px solid var(--color-accent-yellow)' }}
                onClick={() => handleQuickFill('RAFI-2026-00125')}
              >
                RAFI-2026-00125 (Status Kuning: Diproses)
              </button>
              <button
                type="button"
                className="badge badge-pink"
                style={{ cursor: 'pointer', border: '1px solid var(--color-accent-pink)' }}
                onClick={() => handleQuickFill('RAFI-2026-00126')}
              >
                RAFI-2026-00126 (Status Pink: Perlu Perbaikan)
              </button>
            </div>
          </div>
        </div>

        {/* Hasil Pencarian Formal */}
        {hasSearched && (
          searchedApplicant ? (
            <div className={`card card-spacious ${
              searchedApplicant.status === 'Diterima' ? 'card-top-green' :
              searchedApplicant.status === 'Perlu Perbaikan' ? 'card-top-pink' :
              'card-top-yellow'
            }`}>
              {/* Header Hasil */}
              <div className="flex-between" style={{ borderBottom: '2px solid var(--color-primary-dark)', paddingBottom: 'var(--space-16)', marginBottom: 'var(--space-20)', flexWrap: 'wrap', gap: 'var(--space-12)' }}>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Lembar Status Pendaftaran • {INSTITUTION.fullName}
                  </div>
                  <h3 style={{ fontSize: '1.35rem', marginTop: '4px' }}>{searchedApplicant.studentName}</h3>
                </div>
                <div>{renderBadge(searchedApplicant.status)}</div>
              </div>

              {/* Rincian Data Santri */}
              <div className="receipt-grid" style={{ marginBottom: 'var(--space-20)' }}>
                <div className="receipt-label">No. Pendaftaran</div>
                <div className="receipt-value" style={{ fontFamily: 'monospace', fontSize: '1.05rem', color: 'var(--color-primary-dark)' }}>
                  {searchedApplicant.id}
                </div>

                <div className="receipt-label">Jenjang Kelas</div>
                <div className="receipt-value">{searchedApplicant.program}</div>

                <div className="receipt-label">NIK Santri</div>
                <div className="receipt-value">{searchedApplicant.nik}</div>

                <div className="receipt-label">Tempat, Tgl Lahir</div>
                <div className="receipt-value">{searchedApplicant.birthPlace}, {searchedApplicant.birthDate}</div>

                <div className="receipt-label">Orang Tua / Wali</div>
                <div className="receipt-value">{searchedApplicant.parentName}</div>

                <div className="receipt-label">Tanggal Masuk</div>
                <div className="receipt-value">{searchedApplicant.registrationDate}</div>
              </div>

              {/* Catatan Resmi Panitia (Color coded box) */}
              <div className={
                searchedApplicant.status === 'Diterima' ? 'box-highlight-green' :
                searchedApplicant.status === 'Perlu Perbaikan' ? 'box-highlight-pink' :
                'box-highlight-yellow'
              } style={{ marginBottom: 'var(--space-24)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <IconAlertCircle size={18} color="currentColor" />
                  <strong>Catatan Panitia PPDB:</strong>
                </div>
                <p style={{ margin: 0, fontSize: '0.92rem' }}>
                  {searchedApplicant.statusNote}
                </p>
              </div>

              {/* Status Kelengkapan Dokumen */}
              <div style={{ marginBottom: 'var(--space-28)' }}>
                <h4 style={{ marginBottom: 'var(--space-12)', fontSize: '0.95rem' }}>
                  Verifikasi Berkas Administrasi:
                </h4>
                <div className="table-responsive">
                  <table className="table-official">
                    <thead>
                      <tr>
                        <th>Dokumen Persyaratan</th>
                        <th>Status Pemeriksaan Panitia</th>
                      </tr>
                    </thead>
                    <tbody>
                      {searchedApplicant.documents.map((doc, idx) => (
                        <tr key={idx}>
                          <td><strong>{doc.name}</strong></td>
                          <td>
                            <span style={{
                              fontWeight: 600,
                              color: doc.status.includes('Lengkap') ? 'var(--color-primary)' :
                                     doc.status.includes('Perlu') ? 'var(--color-accent-pink)' :
                                     'var(--color-accent-yellow-text)'
                            }}>
                              {doc.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Aksi */}
              <div className="flex-between no-print" style={{ borderTop: '1px solid var(--color-border-light)', paddingTop: 'var(--space-16)', flexWrap: 'wrap', gap: 'var(--space-12)' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => window.print()}
                >
                  <IconPrinter size={18} />
                  <span>Cetak Keterangan Status (PDF)</span>
                </button>

                <div style={{ display: 'flex', gap: 'var(--space-8)', flexWrap: 'wrap' }}>
                  <a
                    href={`https://wa.me/${(INSTITUTION.phone || '081234567890').replace(/\D/g, '').replace(/^0/, '62')}?text=${encodeURIComponent(`Assalamu'alaikum Panitia PPDB ${INSTITUTION.name}, saya ingin konfirmasi pendaftaran nomor ${searchedApplicant.id}`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline"
                  >
                    <IconPhone size={18} color="var(--color-primary)" />
                    <span>Hubungi Sekretariat (WhatsApp)</span>
                  </a>
                  <Link to="/" className="btn btn-primary">
                    Kembali ke Beranda
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="card" style={{ textAlign: 'center', padding: 'var(--space-40) var(--space-20)' }}>
              <div className="icon-box icon-box-green" style={{ width: '56px', height: '56px', margin: '0 auto var(--space-12) auto' }}>
                <IconSearch size={28} />
              </div>
              <h3 style={{ marginBottom: 'var(--space-8)' }}>Data Pendaftaran Tidak Ditemukan</h3>
              <p className="text-muted" style={{ maxWidth: '480px', margin: '0 auto var(--space-16) auto', fontSize: '0.92rem' }}>
                Tidak ditemukan data dengan kata kunci "<strong>{keyword}</strong>". Pastikan nomor pendaftaran yang Anda masukkan benar (contoh: <code>RAFI-2026-00124</code>) atau gunakan nomor pendaftaran saat mengisi formulir.
              </p>
              <div style={{ display: 'flex', gap: 'var(--space-8)', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => handleQuickFill('RAFI-2026-00124')}
                >
                  Gunakan Nomor Contoh
                </button>
                <Link to="/registration" className="btn btn-primary">
                  <IconFileText size={18} />
                  <span>Isi Formulir Baru</span>
                </Link>
              </div>
            </div>
          )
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

export default Status;

// src/pages/Registration.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { INSTITUTION } from '../data/dummyData';
import { useAdminData } from '../context/AdminDataContext';
import {
  IconPrinter,
  IconCheckCircle,
  IconFileText,
  IconSearch,
  IconShield,
  IconAlertCircle,
  IconArrowRight,
} from '../components/Icons';

const Registration = () => {
  const { addStudent } = useAdminData();
  const [formData, setFormData] = useState({
    // Bagian 1: Data Calon Siswa
    studentName: '',
    nickname: '',
    nik: '',
    gender: 'Laki-laki',
    birthPlace: 'Bandung',
    birthDate: '2021-06-15',
    program: 'RA Kelompok A',

    // Bagian 2: Data Orang Tua
    fatherName: '',
    motherName: '',
    parentPhone: '',
    parentJob: 'Karyawan Swasta',
    address: '',

    // Bagian 3: Dokumen (Simulasi)
    kkFile: '',
    aktaFile: '',
    fotoFile: '',

    // Bagian 4: Pernyataan
    agreeTerms: false,
  });

  const [errors, setErrors] = useState({});
  const [submittedSlip, setSubmittedSlip] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === 'file') {
      const fileName = files && files[0] ? files[0].name : '';
      setFormData((prev) => ({ ...prev, [name]: fileName }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value,
      }));
    }

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const err = {};
    if (!formData.studentName.trim()) err.studentName = 'Nama lengkap calon santri wajib diisi sesuai Akta.';
    if (!formData.nickname.trim()) err.nickname = 'Nama panggilan calon santri wajib diisi.';
    if (!formData.nik.trim()) {
      err.nik = 'NIK calon santri wajib diisi.';
    } else if (!/^\d{16}$/.test(formData.nik.trim())) {
      err.nik = 'NIK harus terdiri dari 16 digit angka.';
    }
    if (!formData.birthPlace.trim()) err.birthPlace = 'Tempat lahir wajib diisi.';
    if (!formData.birthDate) err.birthDate = 'Tanggal lahir wajib diisi.';

    if (!formData.fatherName.trim() && !formData.motherName.trim()) {
      err.fatherName = 'Nama orang tua/wali wajib diisi sekurang-kurangnya salah satu.';
    }
    if (!formData.parentPhone.trim()) {
      err.parentPhone = 'Nomor WhatsApp / HP aktif wajib diisi.';
    } else if (!/^(\+62|62|0)8[1-9][0-9]{6,10}$/.test(formData.parentPhone.trim().replace(/\D/g, ''))) {
      err.parentPhone = 'Format nomor telepon tidak valid (contoh: 081234567890).';
    }
    if (!formData.address.trim()) err.address = 'Alamat domisili lengkap wajib diisi.';

    if (!formData.agreeTerms) {
      err.agreeTerms = 'Anda wajib mencentang persetujuan kebenaran data.';
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      window.scrollTo({ top: 180, behavior: 'smooth' });
      return;
    }

    // Generate slip pendaftaran resmi (Simulasi)
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const slip = {
      registrationId: `RAFI-2026-${randomNum}`,
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
      ...formData,
    };

    setSubmittedSlip(slip);
    if (addStudent) {
      addStudent(slip);
    }
    window.scrollTo({ top: 100, behavior: 'smooth' });
  };

  return (
    <div className="page-container section">
      <div className="container-narrow">
        {/* Jika Formulir Berhasil Dikirim: Tampilkan Tanda Terima Resmi */}
        {submittedSlip ? (
          <div className="card" style={{ padding: 'var(--space-32)' }}>
            <div style={{ textAlign: 'center', marginBottom: 'var(--space-20)' }} className="no-print">
              <span className="badge badge-official" style={{ marginBottom: 'var(--space-8)' }}>
                <IconCheckCircle size={14} color="var(--color-primary)" />
                <span>Pendaftaran Berhasil Dicatat</span>
              </span>
              <h2>Bukti Pendaftaran Peserta Didik Baru</h2>
              <p className="text-muted" style={{ maxWidth: '540px', margin: '0 auto' }}>
                Formulir pendaftaran ananda telah diterima oleh sistem PPDB {INSTITUTION.name}. Simpan lembar tanda terima ini sebagai bukti pendaftaran resmi.
              </p>
            </div>

            {/* Lembar Tanda Terima Format Surat Resmi */}
            <div className="receipt-paper">
              <div className="receipt-letterhead">
                <div>
                  <div className="receipt-org-title">{INSTITUTION.fullName}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                    {INSTITUTION.ministry} • NPSN: {INSTITUTION.npsn}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--color-text-light)' }}>
                    {INSTITUTION.address}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span className="badge badge-accent" style={{ fontSize: '0.9rem', padding: '6px 12px' }}>
                    {submittedSlip.registrationId}
                  </span>
                </div>
              </div>

              <div className="receipt-doc-title">
                TANDA TERIMA PENDAFTARAN SANTRI BARU TA {INSTITUTION.year}
              </div>

              <div className="receipt-grid">
                <div className="receipt-label">No. Pendaftaran</div>
                <div className="receipt-value">{submittedSlip.registrationId}</div>

                <div className="receipt-label">Tanggal Masuk</div>
                <div className="receipt-value">{submittedSlip.date}</div>

                <div className="receipt-label">Nama Santri</div>
                <div className="receipt-value">{submittedSlip.studentName} ({submittedSlip.nickname})</div>

                <div className="receipt-label">NIK Santri</div>
                <div className="receipt-value">{submittedSlip.nik}</div>

                <div className="receipt-label">Jenjang / Kelas</div>
                <div className="receipt-value">{submittedSlip.program}</div>

                <div className="receipt-label">TTL</div>
                <div className="receipt-value">{submittedSlip.birthPlace}, {submittedSlip.birthDate}</div>

                <div className="receipt-label">Orang Tua / Wali</div>
                <div className="receipt-value">Ayah: {submittedSlip.fatherName || '-'} | Ibu: {submittedSlip.motherName || '-'}</div>

                <div className="receipt-label">No. WhatsApp</div>
                <div className="receipt-value">{submittedSlip.parentPhone}</div>

                <div className="receipt-label">Alamat Domisili</div>
                <div className="receipt-value">{submittedSlip.address}</div>

                <div className="receipt-label">Status Awal</div>
                <div className="receipt-value">
                  <span className="status-badge badge-process">Diproses (Menunggu Verifikasi Berkas)</span>
                </div>
              </div>

              <div className="box-highlight-pink" style={{ fontSize: '0.86rem', marginTop: 'var(--space-16)' }}>
                <strong style={{ color: 'var(--color-accent-pink)' }}>Petunjuk Selanjutnya:</strong>
                <p style={{ marginTop: '4px', marginBottom: 0 }}>
                  Silakan simpan nomor <strong>{submittedSlip.registrationId}</strong>. Panitia akan memverifikasi berkas dan menghubungi nomor WhatsApp terdaftar untuk mengonfirmasi jadwal sesi observasi ramah anak.
                </p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'var(--space-32)' }}>
                <div style={{ textAlign: 'center', width: '220px' }}>
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Bandung, {submittedSlip.date}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '50px' }}>Sekretariat Panitia PPDB</div>
                  <div style={{ fontWeight: 700, borderTop: '1px solid #000', paddingTop: '4px', fontSize: '0.85rem' }}>
                    Panitia Penerimaan Santri
                  </div>
                </div>
              </div>
            </div>

            {/* Aksi Cetak & Navigasi */}
            <div className="flex-between no-print" style={{ marginTop: 'var(--space-24)', flexWrap: 'wrap', gap: 'var(--space-12)' }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => window.print()}
              >
                <IconPrinter size={18} />
                <span>Cetak Lembar Tanda Terima (PDF)</span>
              </button>

              <div style={{ display: 'flex', gap: 'var(--space-8)' }}>
                <Link to="/status" className="btn btn-accent">
                  <IconSearch size={18} />
                  <span>Cek Status Pendaftaran</span>
                </Link>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setSubmittedSlip(null)}
                >
                  Isi Formulir Baru
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Formulir Pendaftaran Formal (Tri-Color Accent Flow) */
          <div>
            <div style={{ marginBottom: 'var(--space-24)' }}>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: 'var(--space-8)' }}>
                <span className="badge badge-official">
                  <IconShield size={14} color="var(--color-primary)" />
                  <span>Formulir Resmi PPDB</span>
                </span>
                <span className="badge badge-accent">
                  Tahun Ajaran {INSTITUTION.year}
                </span>
              </div>
              <h2>Pendaftaran Peserta Didik Baru</h2>
              <p className="text-muted">
                Mohon mengisi seluruh data calon peserta didik dan data orang tua/wali dengan benar dan teliti sesuai dokumen resmi (Kartu Keluarga & Akta Kelahiran).
              </p>
            </div>

            <div className="box-highlight-yellow" style={{ marginBottom: 'var(--space-24)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <IconAlertCircle size={18} color="var(--color-accent-yellow-text)" />
                <strong>Petunjuk Pengisian:</strong>
              </div>
              <div style={{ fontSize: '0.85rem', marginLeft: '26px' }}>
                Tanda bintang (<span style={{ color: 'var(--color-error)' }}>*</span>) menunjukkan kolom yang wajib diisi. Pastikan nomor kontak WhatsApp aktif agar panitia dapat menyampaikan jadwal observasi santri.
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              {/* Bagian I: Data Calon Peserta Didik (Aksen Hijau) */}
              <div className="form-section card-top-green">
                <h3 className="form-section-title">
                  <span className="badge badge-official">1</span>
                  <span>Identitas Calon Peserta Didik</span>
                </h3>
                <p className="form-section-desc">
                  Data diri calon peserta didik sesuai dokumen Akta Kelahiran resmi.
                </p>

                <div className="form-group">
                  <label className="form-label" htmlFor="studentName">
                    Nama Lengkap Calon Santri <span className="required">*</span>
                  </label>
                  <input
                    id="studentName"
                    name="studentName"
                    type="text"
                    className={`input-field ${errors.studentName ? 'input-error' : ''}`}
                    placeholder="Contoh: Muhammad Rayyan Al-Ghifari"
                    value={formData.studentName}
                    onChange={handleChange}
                  />
                  {errors.studentName && <div className="form-error">{errors.studentName}</div>}
                </div>

                <div className="grid grid-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="nickname">
                      Nama Panggilan <span className="required">*</span>
                    </label>
                    <input
                      id="nickname"
                      name="nickname"
                      type="text"
                      className={`input-field ${errors.nickname ? 'input-error' : ''}`}
                      placeholder="Contoh: Rayyan"
                      value={formData.nickname}
                      onChange={handleChange}
                    />
                    {errors.nickname && <div className="form-error">{errors.nickname}</div>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="nik">
                      Nomor Induk Kependudukan (NIK 16 Digit) <span className="required">*</span>
                    </label>
                    <input
                      id="nik"
                      name="nik"
                      type="text"
                      maxLength="16"
                      className={`input-field ${errors.nik ? 'input-error' : ''}`}
                      placeholder="3273012304190001"
                      value={formData.nik}
                      onChange={handleChange}
                    />
                    {errors.nik && <div className="form-error">{errors.nik}</div>}
                  </div>
                </div>

                <div className="grid grid-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="gender">
                      Jenis Kelamin <span className="required">*</span>
                    </label>
                    <select
                      id="gender"
                      name="gender"
                      className="input-field"
                      value={formData.gender}
                      onChange={handleChange}
                    >
                      <option value="Laki-laki">Laki-laki</option>
                      <option value="Perempuan">Perempuan</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="program">
                      Pilihan Jenjang Kelas <span className="required">*</span>
                    </label>
                    <select
                      id="program"
                      name="program"
                      className="input-field"
                      value={formData.program}
                      onChange={handleChange}
                    >
                      <option value="Kelompok Bermain (KB)">Kelompok Bermain (KB, Usia 3 – 4 Thn)</option>
                      <option value="RA Kelompok A">RA Kelompok A (Usia 4 – 5 Thn)</option>
                      <option value="RA Kelompok B">RA Kelompok B (Usia 5 – 6 Thn)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="birthPlace">
                      Tempat Lahir <span className="required">*</span>
                    </label>
                    <input
                      id="birthPlace"
                      name="birthPlace"
                      type="text"
                      className={`input-field ${errors.birthPlace ? 'input-error' : ''}`}
                      placeholder="Contoh: Bandung"
                      value={formData.birthPlace}
                      onChange={handleChange}
                    />
                    {errors.birthPlace && <div className="form-error">{errors.birthPlace}</div>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="birthDate">
                      Tanggal Lahir <span className="required">*</span>
                    </label>
                    <input
                      id="birthDate"
                      name="birthDate"
                      type="date"
                      className={`input-field ${errors.birthDate ? 'input-error' : ''}`}
                      value={formData.birthDate}
                      onChange={handleChange}
                    />
                    {errors.birthDate && <div className="form-error">{errors.birthDate}</div>}
                  </div>
                </div>
              </div>

              {/* Bagian II: Data Orang Tua / Wali (Aksen Kuning Emas) */}
              <div className="form-section card-top-yellow">
                <h3 className="form-section-title">
                  <span className="badge badge-accent">2</span>
                  <span>Identitas Orang Tua / Wali Murid</span>
                </h3>
                <p className="form-section-desc">
                  Informasi orang tua atau wali yang bertanggung jawab atas calon peserta didik.
                </p>

                <div className="grid grid-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="fatherName">
                      Nama Ayah Kandung
                    </label>
                    <input
                      id="fatherName"
                      name="fatherName"
                      type="text"
                      className={`input-field ${errors.fatherName ? 'input-error' : ''}`}
                      placeholder="Contoh: Dedi Setiawan"
                      value={formData.fatherName}
                      onChange={handleChange}
                    />
                    {errors.fatherName && <div className="form-error">{errors.fatherName}</div>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="motherName">
                      Nama Ibu Kandung
                    </label>
                    <input
                      id="motherName"
                      name="motherName"
                      type="text"
                      className="input-field"
                      placeholder="Contoh: Rina Marlina"
                      value={formData.motherName}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="grid grid-2">
                  <div className="form-group">
                    <label className="form-label" htmlFor="parentPhone">
                      Nomor WhatsApp / HP Aktif <span className="required">*</span>
                    </label>
                    <input
                      id="parentPhone"
                      name="parentPhone"
                      type="tel"
                      className={`input-field ${errors.parentPhone ? 'input-error' : ''}`}
                      placeholder="Contoh: 081234567890"
                      value={formData.parentPhone}
                      onChange={handleChange}
                    />
                    <div className="form-helper">Digunakan panitia untuk menyampaikan informasi hasil seleksi dan jadwal observasi.</div>
                    {errors.parentPhone && <div className="form-error">{errors.parentPhone}</div>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="parentJob">
                      Pekerjaan Orang Tua / Wali
                    </label>
                    <input
                      id="parentJob"
                      name="parentJob"
                      type="text"
                      className="input-field"
                      placeholder="Contoh: Pegawai Swasta / Wiraswasta"
                      value={formData.parentJob}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="address">
                    Alamat Domisili Lengkap (Sesuai Kartu Keluarga) <span className="required">*</span>
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    rows="3"
                    className={`input-field ${errors.address ? 'input-error' : ''}`}
                    placeholder="Nama Jalan, No. Rumah, RT/RW, Kelurahan, Kecamatan, Kota/Kabupaten"
                    value={formData.address}
                    onChange={handleChange}
                  />
                  {errors.address && <div className="form-error">{errors.address}</div>}
                </div>
              </div>

              {/* Bagian III: Kelengkapan Berkas Administrasi (Aksen Soft Pink) */}
              <div className="form-section card-top-pink">
                <h3 className="form-section-title">
                  <span className="badge badge-pink">3</span>
                  <span>Lampiran Berkas Persyaratan (Simulasi)</span>
                </h3>
                <p className="form-section-desc">
                  Unggah salinan dokumen pendukung dalam format gambar (JPG/PNG) atau PDF.
                </p>

                <div className="grid grid-3">
                  <div className="form-group">
                    <label className="form-label" htmlFor="kkFile">
                      Salinan Kartu Keluarga (KK)
                    </label>
                    <input
                      id="kkFile"
                      name="kkFile"
                      type="file"
                      className="input-field"
                      onChange={handleChange}
                      accept="image/*,application/pdf"
                    />
                    <div className="form-helper">{formData.kkFile ? `Terpilih: ${formData.kkFile}` : 'Format: PDF atau JPG'}</div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="aktaFile">
                      Salinan Akta Kelahiran
                    </label>
                    <input
                      id="aktaFile"
                      name="aktaFile"
                      type="file"
                      className="input-field"
                      onChange={handleChange}
                      accept="image/*,application/pdf"
                    />
                    <div className="form-helper">{formData.aktaFile ? `Terpilih: ${formData.aktaFile}` : 'Format: PDF atau JPG'}</div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="fotoFile">
                      Pas Foto Santri (3x4)
                    </label>
                    <input
                      id="fotoFile"
                      name="fotoFile"
                      type="file"
                      className="input-field"
                      onChange={handleChange}
                      accept="image/*"
                    />
                    <div className="form-helper">{formData.fotoFile ? `Terpilih: ${formData.fotoFile}` : 'Format: JPG atau PNG'}</div>
                  </div>
                </div>

                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: 'var(--space-8)' }}>
                  <em>Catatan: Pada tahap demonstrasi UI ini, berkas diproses secara lokal di browser Anda dan tidak disimpan di server pihak ketiga.</em>
                </div>
              </div>

              {/* Bagian IV: Pakta Integritas & Konfirmasi */}
              <div className="card" style={{ marginBottom: 'var(--space-24)', backgroundColor: 'var(--color-primary-surface)' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <input
                    id="agreeTerms"
                    name="agreeTerms"
                    type="checkbox"
                    checked={formData.agreeTerms}
                    onChange={handleChange}
                    style={{ marginTop: '4px', width: '18px', height: '18px', cursor: 'pointer' }}
                  />
                  <label htmlFor="agreeTerms" style={{ fontSize: '0.88rem', cursor: 'pointer', lineHeight: 1.5 }}>
                    <strong>Pernyataan Kebenaran Data:</strong> Saya menyatakan bahwa seluruh data calon peserta didik yang tercantum pada formulir ini adalah benar dan dapat dipertanggungjawabkan sesuai dokumen resmi kependudukan.
                  </label>
                </div>
                {errors.agreeTerms && <div className="form-error" style={{ marginTop: '8px' }}>{errors.agreeTerms}</div>}
              </div>

              {/* Tombol Aksi */}
              <div className="flex-between" style={{ flexWrap: 'wrap', gap: 'var(--space-12)' }}>
                <Link to="/" className="btn btn-outline">
                  Kembali ke Beranda
                </Link>
                <button type="submit" className="btn btn-primary btn-lg">
                  <span>Kirim Formulir Pendaftaran</span>
                  <IconArrowRight size={18} />
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Registration;

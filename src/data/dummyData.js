// src/data/dummyData.js
// Seluruh data fiktif / simulasi untuk prototipe UI Sistem PPDB RA. Fithrah Insani

export const INSTITUTION = {
  name: "RA. Fithrah Insani",
  fullName: "Raudhatul Athfal Fithrah Insani",
  ministry: "Kementerian Agama Republik Indonesia",
  npsn: "69981234",
  accreditation: "Terakreditasi A (BAN-PDM)",
  year: "2026/2027",
  period: "Gelombang I: 1 Maret – 30 April 2026",
  address: "Jl. Melati Indah No. 12, Antapani, Kota Bandung, Jawa Barat 40291",
  phone: "0812-3456-7890",
  email: "ppdb@rafithrahinsani.sch.id",
  hours: "Senin – Jumat, 08.00 – 14.30 WIB",
  headmaster: "Dra. Hj. Siti Khadijah, M.Pd.",
};

export const HERO = {
  title: "Penerimaan Peserta Didik Baru",
  subtitle: "Tahun Ajaran 2026/2027 • RA. Fithrah Insani",
  description: "Selamat datang di portal resmi Sistem Informasi PPDB RA. Fithrah Insani. Kami menyelenggarakan pendidikan anak usia dini berbasis nilai-nilai fitrah Islami, pembiasaan adab, dan kurikulum ramah anak yang terpercaya.",
  imageUrl: "https://picsum.photos/seed/school/1200/600",
  ctaText: "Formulir Pendaftaran",
  ctaLink: "/registration",
  secondaryText: "Cek Status Pendaftaran",
  secondaryLink: "/status",
};

export const INFO_CARDS = [
  {
    icon: "calendar",
    title: "Jadwal Gelombang I",
    content: "Pendaftaran online & penyerahan berkas dibuka 1 Maret s/d 30 April 2026.",
  },
  {
    icon: "clipboard",
    title: "Persyaratan Berkas",
    content: "Akta Kelahiran anak, Kartu Keluarga (KK), KTP orang tua, dan Pas Foto 3x4.",
  },
  {
    icon: "school",
    title: "Profil & Akreditasi",
    content: "Terakreditasi A, guru bersertifikasi PAUD, fasilitas sentra bermain ramah anak.",
  },
];

export const STEPS = [
  { step: 1, label: "Pendaftaran Online", desc: "Orang tua mengisi formulir identitas calon santri dan data wali secara lengkap." },
  { step: 2, label: "Pemeriksaan Dokumen", desc: "Panitia memverifikasi kelengkapan berkas Kartu Keluarga, Akta Kelahiran, dan foto." },
  { step: 3, label: "Observasi Ramah Anak", desc: "Sesi tatap muka santai untuk mengenali kesiapan motorik, adab, dan bahasa ananda." },
  { step: 4, label: "Pengumuman & Daftar Ulang", desc: "Pengecekan hasil kelulusan secara online dan konfirmasi administrasi sekolah." },
];

export const CLASSES = [
  {
    name: "Kelompok Bermain (KB)",
    age: "Usia 3 – 4 Tahun",
    ratio: "1 Guru : 7 Murid",
    focus: "Stimulasi sensori-motorik, sosialisasi mandiri, toilet training, dan pengenalan adab harian.",
    quota: "20 Santri",
  },
  {
    name: "RA Kelompok A",
    age: "Usia 4 – 5 Tahun",
    ratio: "1 Guru : 8 Murid",
    focus: "Pengembangan pra-keaksaraan, hafalan surat-surat pendek, doa harian, dan kreativitas sentra.",
    quota: "30 Santri",
  },
  {
    name: "RA Kelompok B",
    age: "Usia 5 – 6 Tahun",
    ratio: "1 Guru : 10 Murid",
    focus: "Kesiapan matang menuju jenjang SD/MI, logika dasar, kelancaran Iqro, dan kemandirian sholat.",
    quota: "30 Santri",
  },
];

export const SCHEDULE_TABLE = [
  { stage: "Pendaftaran Online Gelombang I", date: "1 Maret – 30 April 2026", status: "Sedang Berlangsung" },
  { stage: "Verifikasi Berkas Administrasi", date: "2 – 4 Mei 2026", status: "Tahap Berikutnya" },
  { stage: "Sesi Observasi Santri Ramah Anak", date: "5 – 8 Mei 2026", status: "Tahap Berikutnya" },
  { stage: "Rapat Penetapan Hasil Seleksi", date: "10 Mei 2026", status: "Internal Panitia" },
  { stage: "Pengumuman Hasil Resmi", date: "12 Mei 2026", status: "Daring (Online)" },
  { stage: "Pelaksanaan Daftar Ulang", date: "13 – 20 Mei 2026", status: "Sekretariat PPDB" },
];

export const REQUIREMENTS = [
  "Usia calon peserta didik minimal 3 tahun per 1 Juli 2026.",
  "Satu lembar salinan Akta Kelahiran calon peserta didik.",
  "Satu lembar salinan Kartu Keluarga (KK) terbaru.",
  "Satu lembar salinan KTP kedua orang tua / wali murid.",
  "Pas foto berwarna terbaru calon peserta didik ukuran 3x4 (2 lembar).",
  "Salinan buku catatan kesehatan / imunisasi (KIA) jika ada.",
];

export const ANNOUNCEMENTS = [
  {
    id: 1,
    date: "15 Mei 2026",
    category: "Jadwal",
    title: "Surat Edaran Jadwal Pelaksanaan Observasi Santri Baru",
    summary: "Pemberitahuan kepada seluruh orang tua pendaftar bahwa sesi observasi tatap muka ramah anak dijadwalkan secara bertahap mulai pukul 08.30 WIB di ruang sentra RA Fithrah Insani.",
  },
  {
    id: 2,
    date: "01 Mei 2026",
    category: "Informasi",
    title: "Petunjuk Teknis Penyerahan Berkas Fisik & Daftar Ulang",
    summary: "Informasi resmi mengenai kelengkapan map berkas fisik yang diserahkan saat kegiatan pertemuan wali murid dan konfirmasi administrasi seragam santri.",
  },
  {
    id: 3,
    date: "20 April 2026",
    category: "PPDB",
    title: "Ketentuan Usia Masuk dan Alokasi Kuota Kelas RA Fithrah Insani",
    summary: "Rincian alokasi kuota penerimaan tahun ajaran 2026/2027 untuk jenjang Kelompok Bermain (KB), RA-A, dan RA-B sesuai petunjuk teknis Kementerian Agama.",
  },
];

// Sample records for Status Lookup
export const SAMPLE_APPLICANTS = [
  {
    id: "RAFI-2026-00124",
    studentName: "Ahmad Rayyan Al-Ghifari",
    nickname: "Rayyan",
    nik: "3273012304190001",
    gender: "Laki-laki",
    birthPlace: "Bandung",
    birthDate: "2021-04-12",
    program: "RA Kelompok A",
    parentName: "Dedi Setiawan",
    parentPhone: "0812-2345-6789",
    registrationDate: "2026-03-05",
    status: "Diterima",
    statusNote: "Selamat! Seluruh berkas administrasi dan observasi telah memenuhi syarat. Silakan mengunduh surat kelulusan dan melakukan daftar ulang.",
    documents: [
      { name: "Akta Kelahiran", status: "Lengkap & Terverifikasi" },
      { name: "Kartu Keluarga (KK)", status: "Lengkap & Terverifikasi" },
      { name: "Pas Foto 3x4", status: "Lengkap & Terverifikasi" },
    ],
  },
  {
    id: "RAFI-2026-00125",
    studentName: "Maryam Khairunnisa",
    nickname: "Maryam",
    nik: "3273026708210002",
    gender: "Perempuan",
    birthPlace: "Bandung",
    birthDate: "2022-08-27",
    program: "Kelompok Bermain (KB)",
    parentName: "Farhan Hakim",
    parentPhone: "0857-1122-3344",
    registrationDate: "2026-03-12",
    status: "Diproses",
    statusNote: "Berkas formulir telah diterima sekretariat. Saat ini panitia sedang melakukan verifikasi data administrasi awal.",
    documents: [
      { name: "Akta Kelahiran", status: "Sedang Ditinjau" },
      { name: "Kartu Keluarga (KK)", status: "Sedang Ditinjau" },
      { name: "Pas Foto 3x4", status: "Sedang Ditinjau" },
    ],
  },
  {
    id: "RAFI-2026-00126",
    studentName: "Muhammad Zidan Pratama",
    nickname: "Zidan",
    nik: "3273051402200003",
    gender: "Laki-laki",
    birthPlace: "Cimahi",
    birthDate: "2020-11-14",
    program: "RA Kelompok B",
    parentName: "Hendra Pratama",
    parentPhone: "0878-9900-1122",
    registrationDate: "2026-03-15",
    status: "Perlu Perbaikan",
    statusNote: "Hasil pemindaian (scan) Akta Kelahiran yang dilampirkan buram dan tidak terbaca jelas. Mohon serahkan salinan fisik atau kirim ulang ke sekretariat.",
    documents: [
      { name: "Akta Kelahiran", status: "Perlu Perbaikan (Buram)" },
      { name: "Kartu Keluarga (KK)", status: "Lengkap & Terverifikasi" },
      { name: "Pas Foto 3x4", status: "Lengkap & Terverifikasi" },
    ],
  },
];

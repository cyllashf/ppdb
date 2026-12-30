// src/data/dummyData.js
// Seluruh data informasi sekolah & simulasi untuk Sistem PPDB RA Fithrah Insani

export const INSTITUTION = {
  name: "RA Fithrah Insani",
  fullName: "RA Fithrah Insani",
  ministry: "Kementerian Agama Republik Indonesia",
  npsn: "69733307",
  accreditation: "Terakreditasi A",
  year: "2027",
  period: "15 November – 15 Desember 2027",
  address: "Jl. Raya Ciapus No.171, Kota Batu, Kec. Ciomas, Kabupaten Bogor, Jawa Barat 16610",
  phone: "085710035221",
  whatsappNumber: "6285710035221",
  email: "rafithrahinsani@gmail.com",
  hours: "Senin - Kamis, 08.00 - 13.00",
  headmaster: "Dra. Hj. Siti Khadijah, M.Pd.",
};

export const HERO = {
  title: "Penerimaan Peserta Didik Baru",
  subtitle: "Tahun 2027 • RA Fithrah Insani",
  description: "Selamat datang di portal resmi Sistem Informasi PPDB RA Fithrah Insani. Kami menyelenggarakan pendidikan anak usia dini berbasis nilai-nilai fitrah Islami, pembiasaan adab, dan kurikulum ramah anak yang terpercaya.",
  imageUrl: "/hero-school.jpg",
  ctaText: "Formulir Pendaftaran",
  ctaLink: "/registration",
};

export const INFO_CARDS = [
  {
    icon: "calendar",
    title: "Jadwal Pendaftaran",
    content: "Pendaftaran dibuka 15 November – 15 Desember 2027.",
  },
  {
    icon: "clipboard",
    title: "Persyaratan Berkas",
    content: "Fotokopi Kartu Keluarga (KK), Fotokopi KTP orang tua, dan Akta kelahiran.",
  },
  {
    icon: "school",
    title: "Profil & Akreditasi",
    content: "Terakreditasi A, guru bersertifikasi PAUD, fasilitas sentra bermain ramah anak.",
  },
];

export const STEPS = [
  {
    step: 1,
    label: "Daftar Online",
    desc: "Calon peserta didik melakukan pendaftaran secara online melalui website.",
  },
  {
    step: 2,
    label: "Pemeriksaan Dokumen oleh Admin",
    desc: "Admin melakukan pemeriksaan terhadap dokumen dan persyaratan yang telah dikirimkan oleh pendaftar.",
  },
  {
    step: 3,
    label: "Pengumuman Masuk Sekolah",
    desc: "Calon peserta didik mendapatkan informasi hasil pendaftaran atau pengumuman masuk sekolah.",
  },
];

export const CLASSES = [
  {
    name: "Play Group (PG)",
    apiValue: "Kelompok Bermain (KB)",
    age: "Usia 3 – 4 Tahun",
    highlights: [
      "Stimulasi sensori-motorik.",
      "Sosialisasi mandiri.",
      "Toilet training.",
      "Pengenalan adab harian.",
    ],
  },
  {
    name: "Kelas A",
    apiValue: "RA Kelompok A",
    age: "Usia 4 – 5 Tahun",
    highlights: [
      "Pengembangan pra-keaksaraan.",
      "Kemandirian.",
      "Bersosialisasi.",
    ],
  },
  {
    name: "Kelas B",
    apiValue: "RA Kelompok B",
    age: "Usia 5 – 6 Tahun",
    highlights: [
      "Kelancaran membaca Iqro.",
      "Pembelajaran tentang ibadah.",
      "Pengembangan kemandirian.",
    ],
  },
];

export const SCHEDULE_TABLE = [
  { stage: "Pendaftaran", date: "15 November – 15 Desember 2027", status: "Agenda Utama" },
];

export const REQUIREMENTS = [
  "Fotokopi Kartu Keluarga (KK).",
  "Fotokopi KTP orang tua.",
  "Akta kelahiran.",
];

export const ANNOUNCEMENTS = [
  {
    id: 2,
    date: "01 November 2027",
    category: "Informasi",
    title: "Petunjuk Teknis Penyerahan Berkas Fisik & Daftar Ulang",
    summary: "Informasi resmi mengenai kelengkapan map berkas fisik yang diserahkan saat kegiatan pertemuan wali murid dan konfirmasi administrasi seragam calon peserta didik.",
  },
  {
    id: 3,
    date: "20 Oktober 2027",
    category: "PPDB",
    title: "Ketentuan Usia Masuk dan Alokasi Kuota Kelas RA Fithrah Insani",
    summary: "Rincian ketentuan penerimaan tahun 2027 untuk jenjang Play Group (PG), Kelas A, dan Kelas B sesuai petunjuk teknis Kementerian Agama.",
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

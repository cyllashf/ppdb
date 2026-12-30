// src/data/heroSlides.js
// Konfigurasi foto slideshow pada banner utama Dashboard User (Halaman Beranda).
//
// Cara menambah / mengganti foto:
// 1. Letakkan file foto kegiatan sekolah di folder: public/images/activities/
// 2. Perbarui atau tambahkan objek baru di array HERO_SLIDES di bawah ini.

const baseUrl = import.meta.env.BASE_URL || '/';
const assetUrl = (relativePath) =>
  `${baseUrl.replace(/\/+$/, '/')}${relativePath.replace(/^\/+/, '')}`;

export const HERO_SLIDES = [
  {
    id: 'school-main',
    src: assetUrl('hero-school.jpg'),
    alt: 'Kebersamaan calon peserta didik dan guru di halaman gedung RA Fithrah Insani',
    caption: 'Kebersamaan Calon Peserta Didik & Guru di RA Fithrah Insani',
    objectPosition: 'center 72%',
    isPlaceholder: false,
  },
  {
    id: 'activity-menanam',
    src: assetUrl('images/activities/kegiatan-menanam.jpg'),
    alt: 'Calon peserta didik belajar menanam tanaman bersama di ruang kelas',
    caption: 'Belajar & Eksperimen Menanam di Kelas',
    objectPosition: 'center 42%',
    isPlaceholder: false,
  },
  {
    id: 'activity-sholat',
    src: assetUrl('images/activities/kegiatan-sholat.jpg'),
    alt: 'Kegiatan pembiasaan ibadah sholat bersama di halaman RA Fithrah Insani',
    caption: 'Pembiasaan Ibadah Harian Bersama',
    objectPosition: 'center 58%',
    isPlaceholder: false,
  },
  {
    id: 'activity-bermain',
    src: assetUrl('images/activities/kegiatan-bermain.jpg'),
    alt: 'Kebersamaan guru dan anak-anak di area bermain RA Fithrah Insani',
    caption: 'Keceriaan & Kebersamaan di Area Bermain',
    objectPosition: 'center 45%',
    isPlaceholder: false,
  },
];

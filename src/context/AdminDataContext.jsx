// src/context/AdminDataContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { SAMPLE_APPLICANTS } from '../data/dummyData';

const AdminDataContext = createContext();

// Format data awal sesuai referensi gambar
const INITIAL_STUDENTS = [
  {
    id: 'RAFI-2026-00124',
    studentName: 'Ahmad Rayyan Al-Ghifari',
    nickname: 'Rayyan',
    parentName: 'Dedi Setiawan',
    parentPhone: '081223456789',
    registrationDate: '24/04/2026',
    status: 'Menunggu', // Menunggu, Diterima, Ditolak
    program: 'RA Kelompok A',
    gender: 'Laki-laki',
    nik: '3273012304190001',
    address: 'Jl. Melati No. 4, Bandung',
    documents: {
      kk: 'kk_rayyan.pdf',
      akta: 'akta_rayyan.pdf',
      foto: 'foto_rayyan.jpg',
    },
  },
  {
    id: 'RAFI-2026-00125',
    studentName: 'Meita Anggraini',
    nickname: 'Meita',
    parentName: 'Dudung Surahmat',
    parentPhone: '085711223344',
    registrationDate: '24/04/2026',
    status: 'Ditolak',
    program: 'Kelompok Bermain (KB)',
    gender: 'Perempuan',
    nik: '3273026708210002',
    address: 'Jl. Cempaka Putih No. 12, Bandung',
    documents: {
      kk: 'kk_meita.pdf',
      akta: 'akta_meita.pdf',
      foto: 'foto_meita.jpg',
    },
  },
  {
    id: 'RAFI-2026-00126',
    studentName: 'Cylia Aurelia',
    nickname: 'Cyl',
    parentName: 'Yyan Sofyan',
    parentPhone: '085892113344',
    registrationDate: '24/04/2026',
    status: 'Menunggu',
    program: 'RA Kelompok A',
    gender: 'Perempuan',
    nik: '3273051402200003',
    address: 'Jl. Antapani Tengah No. 8, Bandung',
    documents: {
      kk: 'kk_cylia.pdf',
      akta: 'akta_cylia.pdf',
      foto: 'foto_cylia.jpg',
    },
  },
  {
    id: 'RAFI-2026-00127',
    studentName: 'Intan Permata Sari',
    nickname: 'Intan',
    parentName: 'Mira Andini',
    parentPhone: '089565432190',
    registrationDate: '22/04/2026',
    status: 'Diterima',
    program: 'RA Kelompok B',
    gender: 'Perempuan',
    nik: '3273094405190004',
    address: 'Komplek Guruminda Blok B3, Bandung',
    documents: {
      kk: 'kk_intan.pdf',
      akta: 'akta_intan.pdf',
      foto: 'foto_intan.jpg',
    },
  },
  {
    id: 'RAFI-2026-00128',
    studentName: 'Nasyifa Azzahra',
    nickname: 'Nasyif',
    parentName: 'Asep Saepudin',
    parentPhone: '089657889900',
    registrationDate: '22/04/2026',
    status: 'Diterima',
    program: 'RA Kelompok A',
    gender: 'Perempuan',
    nik: '3273081109200005',
    address: 'Jl. Ters. Jakarta No. 19, Bandung',
    documents: {
      kk: 'kk_nasyif.pdf',
      akta: 'akta_nasyif.pdf',
      foto: 'foto_nasyif.jpg',
    },
  },
];

export const AdminDataProvider = ({ children }) => {
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem('rafi_ppdb_students');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to parse students from localStorage', e);
    }
    return INITIAL_STUDENTS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('rafi_ppdb_students', JSON.stringify(students));
    } catch (e) {
      console.error('Failed to save students to localStorage', e);
    }
  }, [students]);

  // Tambah pendaftar baru (misalnya dari formulir pendaftaran)
  const addStudent = (newApplicant) => {
    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;
    const newEntry = {
      id: newApplicant.registrationId || `RAFI-2026-${Math.floor(10000 + Math.random() * 90000)}`,
      studentName: newApplicant.studentName || '',
      nickname: newApplicant.nickname || '',
      parentName: newApplicant.fatherName || newApplicant.motherName || 'Orang Tua Santri',
      parentPhone: newApplicant.parentPhone || '-',
      registrationDate: formattedDate,
      status: 'Menunggu',
      program: newApplicant.program || 'RA Kelompok A',
      gender: newApplicant.gender || 'Laki-laki',
      nik: newApplicant.nik || '-',
      address: newApplicant.address || '-',
      documents: {
        kk: newApplicant.kkFile || 'kk_lampiran.pdf',
        akta: newApplicant.aktaFile || 'akta_lampiran.pdf',
        foto: newApplicant.fotoFile || 'foto_lampiran.jpg',
      },
    };
    setStudents((prev) => [newEntry, ...prev]);
  };

  // Update status (Terima, Tolak, Menunggu)
  const updateStudentStatus = (id, newStatus) => {
    setStudents((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
  };

  // Hapus data pendaftar
  const deleteStudent = (id) => {
    setStudents((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <AdminDataContext.Provider
      value={{
        students,
        addStudent,
        updateStudentStatus,
        deleteStudent,
      }}
    >
      {children}
    </AdminDataContext.Provider>
  );
};

export const useAdminData = () => useContext(AdminDataContext);


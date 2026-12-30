// src/context/AdminDataContext.jsx
import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import {
  getDashboardSummary,
  getApplicants,
  getApplicantDetail,
  getApplicantHistory,
  updateApplicantStatus,
  updateApplicantDocumentStatus,
  deleteApplicant,
  exportApplicantsCsv,
} from '../services/ppdbApi';

const AdminDataContext = createContext();

const EMPTY_SUMMARY = {
  stats: {
    totalCount: 0,
    waitingCount: 0,
    repairCount: 0,
    acceptedCount: 0,
    rejectedCount: 0,
  },
  programBreakdown: [],
};

export const AdminDataProvider = ({ children }) => {
  const [students, setStudents] = useState([]);
  const [meta, setMeta] = useState({ page: 1, limit: 20, total: 0, totalPages: 1 });
  const [summary, setSummary] = useState(EMPTY_SUMMARY);
  const [isLoading, setIsLoading] = useState(false);
  const [applicantsError, setApplicantsError] = useState('');
  // Disimpan di ref (bukan state) agar identitas fetchApplicants tetap stabil.
  // Jika memakai state, tiap fetch membuat fungsi baru dan useEffect dashboard memuat ulang tanpa henti.
  const lastQueryRef = useRef({ status: 'Semua', program: 'Semua', search: '', page: 1, limit: 20 });
  const requestIdRef = useRef(0);

  const fetchSummary = useCallback(async () => {
    const res = await getDashboardSummary();
    if (res?.data) {
      setSummary(res.data);
    }
    return res?.data;
  }, []);

  const fetchApplicants = useCallback(async (params = {}) => {
    setIsLoading(true);
    setApplicantsError('');
    const merged = { ...lastQueryRef.current, ...params };
    lastQueryRef.current = merged;
    const requestId = ++requestIdRef.current;
    try {
      const res = await getApplicants({
        status: merged.status || 'Semua',
        program: merged.program || 'Semua',
        search: merged.search || undefined,
        page: merged.page || 1,
        limit: merged.limit || 20,
      });
      // Abaikan respons lama yang datang terlambat.
      if (requestId !== requestIdRef.current) return res;
      setStudents(Array.isArray(res?.data) ? res.data : []);
      if (res?.meta) {
        setMeta(res.meta);
      }
      return res;
    } catch (err) {
      if (requestId === requestIdRef.current) {
        setStudents([]);
        setApplicantsError(err?.message || 'Gagal memuat data pendaftar.');
      }
      throw err;
    } finally {
      if (requestId === requestIdRef.current) setIsLoading(false);
    }
  }, []);

  const refreshAll = useCallback(async (params) => {
    await Promise.all([
      fetchSummary(),
      fetchApplicants(params),
    ]);
  }, [fetchSummary, fetchApplicants]);

  const updateStudentStatus = useCallback(async (id, newStatus, statusNote = '') => {
    const res = await updateApplicantStatus(id, {
      status: newStatus,
      statusNote: statusNote || undefined,
    });
    await refreshAll();
    return res;
  }, [refreshAll]);

  const updateDocumentStatus = useCallback(async (id, docType, verificationStatus, remarks = '') => {
    const res = await updateApplicantDocumentStatus(id, docType, {
      verificationStatus,
      remarks: remarks || undefined,
    });
    return res;
  }, []);

  const deleteStudent = useCallback(async (id) => {
    const res = await deleteApplicant(id);
    await refreshAll();
    return res;
  }, [refreshAll]);

  const fetchApplicantDetail = useCallback(async (id) => {
    const res = await getApplicantDetail(id);
    return res?.data || null;
  }, []);

  const fetchApplicantHistory = useCallback(async (id) => {
    const res = await getApplicantHistory(id);
    return Array.isArray(res?.data) ? res.data : [];
  }, []);

  const exportCsv = useCallback(async (params = {}) => {
    return exportApplicantsCsv({
      status: params.status && params.status !== 'Semua' ? params.status : undefined,
      program: params.program && params.program !== 'Semua' ? params.program : undefined,
      search: params.search || undefined,
    });
  }, []);

  return (
    <AdminDataContext.Provider
      value={{
        students,
        meta,
        summary,
        isLoading,
        applicantsError,
        fetchSummary,
        fetchApplicants,
        refreshAll,
        fetchApplicantDetail,
        fetchApplicantHistory,
        updateStudentStatus,
        updateDocumentStatus,
        deleteStudent,
        exportCsv,
      }}
    >
      {children}
    </AdminDataContext.Provider>
  );
};

export const useAdminData = () => useContext(AdminDataContext);

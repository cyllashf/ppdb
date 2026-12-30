// src/services/ppdbApi.js
import { apiRequest, apiDownloadFile, apiFetchBlob } from './apiClient';

// A. System Health
export const getHealth = () => apiRequest('/health');

// B. Auth
export const loginAdmin = ({ username, password }) =>
  apiRequest('/auth/login', {
    method: 'POST',
    body: { username, password },
  });

export const getCurrentAdmin = () =>
  apiRequest('/auth/me', { auth: true });

export const logoutAdmin = () =>
  apiRequest('/auth/logout', { method: 'POST', auth: true });

// C. Public Content
export const getHomeData = () => apiRequest('/public/home');
export const getInstitutionInfo = () => apiRequest('/public/institution');
export const getProgramClasses = () => apiRequest('/public/programs');
export const getPpdbSchedules = () => apiRequest('/public/schedules');
export const getPpdbRequirements = () => apiRequest('/public/requirements');

// D. Announcements
export const getAnnouncements = (category) =>
  apiRequest('/announcements', {
    query: category && category !== 'Semua' ? { category } : undefined,
  });

export const getAnnouncementDetail = (id) => apiRequest(`/announcements/${encodeURIComponent(id)}`);

export const createAnnouncement = (payload) =>
  apiRequest('/admin/announcements', {
    method: 'POST',
    body: payload,
    auth: true,
  });

export const updateAnnouncement = (id, payload) =>
  apiRequest(`/admin/announcements/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: payload,
    auth: true,
  });

export const deleteAnnouncement = (id) =>
  apiRequest(`/admin/announcements/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    auth: true,
  });

// E. Registrations (Public)
export const submitRegistration = (payload) =>
  apiRequest('/registrations', {
    method: 'POST',
    body: payload,
  });

export const checkRegistrationStatus = (keyword) =>
  apiRequest('/registrations/status', {
    query: { keyword },
  });

// F. Admin Applicants & Reports
export const getDashboardSummary = () =>
  apiRequest('/admin/dashboard/summary', { auth: true });

export const getApplicants = (params = {}) =>
  apiRequest('/admin/applicants', {
    query: params,
    auth: true,
  });

export const getApplicantDetail = (id) =>
  apiRequest(`/admin/applicants/${encodeURIComponent(id)}`, { auth: true });

export const updateApplicantStatus = (id, { status, statusNote }) =>
  apiRequest(`/admin/applicants/${encodeURIComponent(id)}/status`, {
    method: 'PATCH',
    body: { status, statusNote },
    auth: true,
  });

export const updateApplicantDocumentStatus = (id, docType, { verificationStatus, remarks }) =>
  apiRequest(`/admin/applicants/${encodeURIComponent(id)}/documents/${encodeURIComponent(docType)}`, {
    method: 'PATCH',
    body: { verificationStatus, remarks },
    auth: true,
  });

export const getApplicantDocumentBlob = (id, docType) =>
  apiFetchBlob(`/admin/applicants/${encodeURIComponent(id)}/documents/${encodeURIComponent(docType)}/file`);

export const getApplicantHistory = (id) =>
  apiRequest(`/admin/applicants/${encodeURIComponent(id)}/history`, { auth: true });

export const deleteApplicant = (id) =>
  apiRequest(`/admin/applicants/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    auth: true,
  });

export const exportApplicantsCsv = (params = {}) =>
  apiDownloadFile('/admin/reports/applicants/export', {
    query: params,
    auth: true,
    defaultFilename: `PPDB_RA_Fithrah_Insani_${new Date().toISOString().slice(0, 10)}.csv`,
  });

// G. Admin Master Data & Settings (Admin Only)
export const updateInstitutionProfile = (payload) =>
  apiRequest('/admin/institution', {
    method: 'PUT',
    body: payload,
    auth: true,
  });

export const updateProgramClass = (id, payload) =>
  apiRequest(`/admin/programs/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: payload,
    auth: true,
  });

export const updateScheduleStage = (id, payload) =>
  apiRequest(`/admin/schedules/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: payload,
    auth: true,
  });

export const updatePpdbSetting = (key, value) =>
  apiRequest(`/admin/settings/${encodeURIComponent(key)}`, {
    method: 'PUT',
    body: { value },
    auth: true,
  });

// H. WhatsApp Gateway (Fonnte)
export const getWhatsappDeviceStatus = () =>
  apiRequest('/admin/whatsapp/device', { auth: true });

export const sendCustomWhatsapp = ({ target, message }) =>
  apiRequest('/admin/whatsapp/send', {
    method: 'POST',
    body: { target, message },
    auth: true,
  });

export const notifyApplicantWhatsapp = (id, message = '') =>
  apiRequest(`/admin/applicants/${encodeURIComponent(id)}/notify-whatsapp`, {
    method: 'POST',
    body: { message },
    auth: true,
  });

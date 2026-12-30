// src/context/PublicDataContext.jsx
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  INSTITUTION,
  HERO,
  INFO_CARDS,
  STEPS,
  CLASSES,
  SCHEDULE_TABLE,
  REQUIREMENTS,
} from '../data/dummyData';
import { getHomeData, getInstitutionInfo } from '../services/ppdbApi';

const PublicDataContext = createContext();

export const PublicDataProvider = ({ children }) => {
  const [institution, setInstitution] = useState(INSTITUTION);
  const [hero, setHero] = useState(HERO);
  const [infoCards, setInfoCards] = useState(INFO_CARDS);
  const [steps, setSteps] = useState(STEPS);
  const [classes, setClasses] = useState(CLASSES);
  const [schedules, setSchedules] = useState(SCHEDULE_TABLE);
  const [requirements, setRequirements] = useState(
    REQUIREMENTS.map((text, idx) => ({ id: idx + 1, text, isMandatory: true }))
  );
  const [settings, setSettings] = useState({
    registration_open: 'true',
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isConnected, setIsConnected] = useState(false);

  const refreshPublicData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [homeRes, instRes] = await Promise.all([
        getHomeData(),
        getInstitutionInfo().catch(() => null),
      ]);

      const homeData = homeRes?.data;
      if (homeData) {
        if (homeData.institution) {
          setInstitution((prev) => ({
            ...prev,
            ...homeData.institution,
            // Pertahankan identitas & kontak resmi terbaru di sisi frontend tanpa mengubah backend
            name: INSTITUTION.name,
            fullName: INSTITUTION.fullName,
            npsn: INSTITUTION.npsn,
            accreditation: INSTITUTION.accreditation,
            year: INSTITUTION.year,
            period: INSTITUTION.period,
            address: INSTITUTION.address,
            phone: INSTITUTION.phone,
            whatsappNumber: INSTITUTION.whatsappNumber,
            email: INSTITUTION.email,
            hours: INSTITUTION.hours,
          }));
        }
        if (homeData.hero) {
          setHero((prev) => ({
            ...prev,
            ...homeData.hero,
            subtitle: HERO.subtitle,
            description: HERO.description,
          }));
        }
        if (Array.isArray(homeData.infoCards) && homeData.infoCards.length > 0) {
          setInfoCards(homeData.infoCards);
        }
        // Pertahankan tahapan, kelas, dan persyaratan resmi yang telah ditetapkan untuk Beranda
        setSteps(STEPS);
        setClasses(CLASSES);
        if (Array.isArray(homeData.schedules) && homeData.schedules.length > 0) {
          setSchedules(homeData.schedules);
        }
        setRequirements(
          REQUIREMENTS.map((text, idx) => ({ id: idx + 1, text, isMandatory: true }))
        );
      }

      if (instRes?.data?.settings) {
        setSettings(instRes.data.settings);
      }

      setIsConnected(true);
    } catch {
      // Tetap gunakan fallback lokal bila server API belum aktif
      setIsConnected(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshPublicData();
  }, [refreshPublicData]);

  const isRegistrationOpen = String(settings?.registration_open ?? 'true').toLowerCase() !== 'false';

  return (
    <PublicDataContext.Provider
      value={{
        institution,
        hero,
        infoCards,
        steps,
        classes,
        schedules,
        requirements,
        settings,
        isRegistrationOpen,
        isLoading,
        isConnected,
        refreshPublicData,
      }}
    >
      {children}
    </PublicDataContext.Provider>
  );
};

export const usePublicData = () => useContext(PublicDataContext);

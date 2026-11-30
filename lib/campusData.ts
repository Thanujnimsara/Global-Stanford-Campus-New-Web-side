"use client";

import { useState, useEffect } from "react";
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, doc, collection, onSnapshot } from "firebase/firestore";

export interface CampusInfo {
  campusName: string;
  tagline: string;
  hotline: string;
  whatsapp: string;
  email: string;
  address: string;
  bannerTitle?: string;
  bannerSubtitle?: string;
  updatedAt?: string;
}

export interface CampusCourse {
  id: string;
  title: string;
  category?: string;
  stream?: string;
  duration?: string;
  credits?: string;
  fee?: string;
  description?: string;
  featured?: boolean;
  highlight?: boolean;
  status?: string;
  updatedAt?: string;
}

export interface CampusNotice {
  id: string;
  title: string;
  priority?: "Urgent" | "Event" | "General" | "Exam" | string;
  category?: string;
  body: string;
  date?: string;
  audience?: string;
  createdAt?: string;
}

const defaultFirebaseConfig = {
  apiKey: "AIzaSyB_GSC_CAMPUS_SECURE_KEY_2026_PROD",
  authDomain: "global-stanford-campus.firebaseapp.com",
  projectId: "global-stanford-campus",
  storageBucket: "global-stanford-campus.appspot.com",
  messagingSenderId: "109823485721",
  appId: "1:109823485721:web:gsc9823ad7612f01a",
  measurementId: "G-GSCPROD2026",
};

const LS_KEYS = {
  CONFIG: "gsc_firebase_config",
  INFO: "gsc_campus_info",
  COURSES: "gsc_campus_courses",
  NOTICES: "gsc_campus_notices",
};

export const defaultCampusInfo: CampusInfo = {
  campusName: "Global Stanford Campus",
  tagline: "Premier Higher Educational Institute in Sri Lanka • UGC Recognised Pathways",
  hotline: "0117 173 030",
  whatsapp: "074 262 3123",
  email: "info@globalstanfordcampus.com",
  address: "No. 255, 3rd Floor, Pixel Building, Kandy Road, Dalugama, Kelaniya, Sri Lanka",
  bannerTitle: "Shape Your Global Career With World-Recognized Higher Education",
  bannerSubtitle: "Global Stanford Campus brings recognized higher education closer to you with regional centres spanning Western, Central, Southern, Uva, Eastern, and Northern provinces.",
};

export const defaultNotices: CampusNotice[] = [
  {
    id: "notice-intake-2026",
    title: "2026/2027 Academic Year Admissions",
    priority: "Urgent",
    category: "2026 INTAKE",
    body: "Applications are open for 24 Diplomas and 1-Year Fast-Track BBA Top-Up programmes across all centres.",
    date: "2026 INTAKE",
    audience: "All Students",
  },
  {
    id: "notice-fintech",
    title: "Hilton Executive FinTech Cohort",
    priority: "Event",
    category: "AFTA FINTECH",
    body: "Upcoming weekend executive masterclass and networking sessions at Hilton Colombo with HKU curriculum.",
    date: "AFTA FINTECH",
    audience: "Executive Cohort",
  },
  {
    id: "notice-convocation",
    title: "Annual Convocation Registration",
    priority: "General",
    category: "BMICH AWARDS",
    body: "Graduating students are invited to complete graduation registration for the upcoming BMICH ceremony.",
    date: "BMICH AWARDS",
    audience: "Graduating Students",
  },
];

function getClientDb() {
  if (typeof window === "undefined") return null;

  try {
    let config = defaultFirebaseConfig;
    const saved = localStorage.getItem(LS_KEYS.CONFIG);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.projectId) {
        config = { ...defaultFirebaseConfig, ...parsed };
      }
    }

    const app = !getApps().length ? initializeApp(config) : getApp();
    return getFirestore(app);
  } catch (e) {
    console.warn("Client Firebase initialization note:", e);
    return null;
  }
}

/**
 * Hook to retrieve real-time Campus Details from Firebase + Admin Panel Local Sync
 */
export function useCampusInfo() {
  const [info, setInfo] = useState<CampusInfo>(defaultCampusInfo);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // 1. Initial check from LocalStorage
    try {
      const saved = localStorage.getItem(LS_KEYS.INFO);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed) setInfo((prev) => ({ ...prev, ...parsed }));
      }
    } catch (e) {
      console.warn("Error reading local campus info", e);
    }
    setLoaded(true);

    // 2. Cross-tab/event sync
    const handleStorage = (e: StorageEvent) => {
      if (e.key === LS_KEYS.INFO && e.newValue) {
        try {
          setInfo((prev) => ({ ...prev, ...JSON.parse(e.newValue!) }));
        } catch {}
      }
    };
    const handleCustomEvent = () => {
      try {
        const saved = localStorage.getItem(LS_KEYS.INFO);
        if (saved) setInfo((prev) => ({ ...prev, ...JSON.parse(saved) }));
      } catch {}
    };

    window.addEventListener("storage", handleStorage);
    window.addEventListener("gsc-info-updated", handleCustomEvent);

    // 3. Real-time Firestore Listener
    const db = getClientDb();
    let unsub = () => {};

    if (db) {
      try {
        const docRef = doc(db, "campusInfo", "main");
        unsub = onSnapshot(
          docRef,
          (snap) => {
            if (snap.exists()) {
              const liveData = snap.data() as Partial<CampusInfo>;
              setInfo((prev) => ({ ...prev, ...liveData }));
              try {
                localStorage.setItem(LS_KEYS.INFO, JSON.stringify(liveData));
              } catch {}
            }
          },
          (err) => {
            console.warn("Firestore campusInfo listener note:", err.message);
          }
        );
      } catch (err) {
        console.warn("Could not bind Firestore listener:", err);
      }
    }

    return () => {
      unsub();
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("gsc-info-updated", handleCustomEvent);
    };
  }, []);

  return { info, loaded };
}

/**
 * Hook to retrieve real-time Courses from Firebase + Admin Panel Local Sync
 */
export function useCampusCourses() {
  const [courses, setCourses] = useState<CampusCourse[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_KEYS.COURSES);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCourses(parsed);
        }
      }
    } catch {}
    setLoaded(true);

    const handleStorage = (e: StorageEvent) => {
      if (e.key === LS_KEYS.COURSES && e.newValue) {
        try {
          setCourses(JSON.parse(e.newValue));
        } catch {}
      }
    };
    const handleCustom = () => {
      try {
        const saved = localStorage.getItem(LS_KEYS.COURSES);
        if (saved) setCourses(JSON.parse(saved));
      } catch {}
    };

    window.addEventListener("storage", handleStorage);
    window.addEventListener("gsc-courses-updated", handleCustom);

    const db = getClientDb();
    let unsub = () => {};

    if (db) {
      try {
        const colRef = collection(db, "courses");
        unsub = onSnapshot(
          colRef,
          (snap) => {
            if (!snap.empty) {
              const list = snap.docs.map((d) => ({ id: d.id, ...d.data() })) as CampusCourse[];
              setCourses(list);
              try {
                localStorage.setItem(LS_KEYS.COURSES, JSON.stringify(list));
              } catch {}
            }
          },
          (err) => {
            console.warn("Firestore courses listener note:", err.message);
          }
        );
      } catch (err) {
        console.warn("Could not bind courses listener:", err);
      }
    }

    return () => {
      unsub();
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("gsc-courses-updated", handleCustom);
    };
  }, []);

  return { courses, loaded };
}

/**
 * Hook to retrieve real-time Notices from Firebase + Admin Panel Local Sync
 */
export function useCampusNotices() {
  const [notices, setNotices] = useState<CampusNotice[]>(defaultNotices);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LS_KEYS.NOTICES);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setNotices(parsed);
        }
      }
    } catch {}
    setLoaded(true);

    const handleStorage = (e: StorageEvent) => {
      if (e.key === LS_KEYS.NOTICES && e.newValue) {
        try {
          const list = JSON.parse(e.newValue);
          if (Array.isArray(list) && list.length > 0) setNotices(list);
        } catch {}
      }
    };
    const handleCustom = () => {
      try {
        const saved = localStorage.getItem(LS_KEYS.NOTICES);
        if (saved) {
          const list = JSON.parse(saved);
          if (Array.isArray(list) && list.length > 0) setNotices(list);
        }
      } catch {}
    };

    window.addEventListener("storage", handleStorage);
    window.addEventListener("gsc-notices-updated", handleCustom);

    const db = getClientDb();
    let unsub = () => {};

    if (db) {
      try {
        const colRef = collection(db, "notices");
        unsub = onSnapshot(
          colRef,
          (snap) => {
            if (!snap.empty) {
              const list = snap.docs.map((d) => ({ id: d.id, ...d.data() })) as CampusNotice[];
              setNotices(list);
              try {
                localStorage.setItem(LS_KEYS.NOTICES, JSON.stringify(list));
              } catch {}
            }
          },
          (err) => {
            console.warn("Firestore notices listener note:", err.message);
          }
        );
      } catch (err) {
        console.warn("Could not bind notices listener:", err);
      }
    }

    return () => {
      unsub();
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("gsc-notices-updated", handleCustom);
    };
  }, []);

  return { notices, loaded };
}

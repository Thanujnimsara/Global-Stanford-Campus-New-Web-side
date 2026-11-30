"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  GraduationCap,
  Award,
  BookOpen,
  Users,
  MapPin,
  Phone,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Building,
  Laptop,
  Briefcase,
  HelpCircle,
  ExternalLink,
  ChevronDown,
  Clock,
  Play,
  Pause,
  Maximize2,
  ChevronLeft,
  X,
} from "lucide-react";
import { useCampusInfo, useCampusCourses, useCampusNotices, defaultNotices } from "@/lib/campusData";

export default function HomePage() {
  const { info } = useCampusInfo();
  const { courses } = useCampusCourses();
  const { notices } = useCampusNotices();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  // Dynamic 6-Photo Convocation & Student Life Carousel (Rawmata yana widiyata)
  const convocationSlides = [
    {
      src: "/images/convocation/grad_stage_hall.jpg",
      tag: "Main Stage Honours",
      title: "Global Stanford Campus Convocation",
      desc: "Distinguished academic leadership conferring undergraduate and postgraduate degrees on the grand stage.",
    },
    {
      src: "/images/convocation/grad_group_huge.jpg",
      tag: "Historic Congregation",
      title: "Over 1,000 Proud Graduates",
      desc: "A milestone assembly of tomorrow's leaders, scholars, and industry innovators gathered before the grand monumental pavilion.",
    },
    {
      src: "/images/convocation/grad_audience.jpg",
      tag: "Auditorium Ceremony",
      title: "A New Chapter of Excellence",
      desc: "Graduates seated proudly in ceremonial robes, ready to conquer the global corporate and technology world.",
    },
    {
      src: "/images/convocation/grad_procession_traditional.jpg",
      tag: "Cultural Heritage",
      title: "Solemn Academic Procession",
      desc: "Honouring Sri Lankan heritage with traditional ceremonial fanfare and the university mace procession.",
    },
    {
      src: "/images/convocation/grad_red_carpet.jpg",
      tag: "Red Carpet Pathway",
      title: "Pathway to Global Success",
      desc: "Scholars marching with pride through the international flags pavilion on their graduation day.",
    },
    {
      src: "/images/convocation/grad_elephants.jpg",
      tag: "Cherished Memories",
      title: "Commemorative Keepsakes",
      desc: "Celebrating lifelong memories, hard-earned triumphs, and the bond of the Global Stanford alumni network.",
    },
  ];

  // Dynamic Hero Background Slideshow with Smooth Ken Burns Motion
  const heroBackgrounds = [
    {
      src: "/images/hero-bg-1.jpg",
      alt: "Global Stanford Campus Convocation Ceremony",
    },
    {
      src: "/images/hero-bg-2.jpg",
      alt: "Academic Excellence & Graduation at Global Stanford Campus",
    },
    {
      src: "/images/hero-bg-3.jpg",
      alt: "World-Class Library & Research at Global Stanford Campus",
    },
  ];
  const [currentBgIndex, setCurrentBgIndex] = useState(0);

  useEffect(() => {
    const bgInterval = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % heroBackgrounds.length);
    }, 5500);
    return () => clearInterval(bgInterval);
  }, [heroBackgrounds.length]);

  // Typewriter effect for "Global Stanford Campus"
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    const text = "Global Stanford Campus";
    let currentIndex = 0;
    let isDeleting = false;
    let timeoutId: NodeJS.Timeout;

    const typeLoop = () => {
      if (!isDeleting) {
        if (currentIndex <= text.length) {
          setTypedText(text.slice(0, currentIndex));
          currentIndex++;
          timeoutId = setTimeout(typeLoop, 110);
        } else {
          timeoutId = setTimeout(() => {
            isDeleting = true;
            typeLoop();
          }, 3500);
        }
      } else {
        if (currentIndex > 0) {
          currentIndex--;
          setTypedText(text.slice(0, currentIndex));
          timeoutId = setTimeout(typeLoop, 50);
        } else {
          isDeleting = false;
          timeoutId = setTimeout(typeLoop, 500);
        }
      }
    };

    timeoutId = setTimeout(typeLoop, 300);
    return () => clearTimeout(timeoutId);
  }, []);

  const stats = [
    { number: "19+", label: "Years of Academic Roots", sub: "Est. 2007 in Sri Lanka" },
    { number: "4,500+", label: "Qualified Graduates", sub: "Across All Disciplines" },
    { number: "24+", label: "Diploma & Degree Streams", sub: "Undergraduate to PhD" },
    { number: "6", label: "Regional Campuses", sub: "Island-wide Network" },
    { number: "100%", label: "UGC Recognised Pathways", sub: "Global University Articulations" },
  ];

  interface CampusItem {
    city: string;
    type: string;
    phone: string;
    mobile: string;
    addr: string;
    diploma?: string;
  }

  const campuses: CampusItem[] = [
    { city: "Kelaniya", type: "Main Campus & Head Office", phone: "0117 173 030", mobile: "074 262 3123", diploma: "0744 124 772", addr: "No. 255, 3rd Floor, Pixel Building, Kandy Road, Dalugama" },
    { city: "Kandy", type: "Regional Centre (Central)", phone: "0812 121 821", mobile: "0744 124 765", diploma: "0744 124 773", addr: "No. 483 B, 1st Floor, William Gopallawa Mw, Kandy" },
    { city: "Matara", type: "Regional Centre (Southern)", phone: "041 765 5556", mobile: "077 449 5915", diploma: "0744 124 770", addr: "312/A/1/2, 2nd Floor, Wickramasinghe Building, Nupe, Matara" },
    { city: "Badulla", type: "Regional Centre (Uva)", phone: "055 405 3030", mobile: "077 462 3123", diploma: "0744 124 771", addr: "No. 18/1, 1st Floor, Bank Road, Badulla" },
    { city: "Ampara", type: "Regional Centre (Eastern)", phone: "074 200 2860", mobile: "074 200 2860", addr: "People's Ceylon Upper Floor, Temple Junction, Ampara" },
    { city: "Jaffna", type: "Regional Centre (Northern)", phone: "0744 124 772", mobile: "0744 124 772", addr: "Hospital Road, Jaffna" },
  ];

  const faqs = [
    {
      q: "Are degrees from Global Stanford Campus recognized by UGC Sri Lanka?",
      a: "Yes. All Bachelor's degrees, BBA top-ups, MBA, and PhD programs offered through Global Stanford Campus are delivered via UGC-recognized partner universities and established higher educational frameworks.",
    },
    {
      q: "What is the 1-Year Fast-Track BBA Top-Up Degree?",
      a: "The Top-Up pathway allows candidates holding an HND, Advanced Diploma, full professional qualification (CIMA, CIM, ABE), or relevant work experience to enter directly into the final year (120 Credits) and graduate in 12 months.",
    },
    {
      q: "Can I study while working full-time?",
      a: "Yes! All programmes feature flexible weekend batches (Saturday or Sunday) along with live interactive online lectures and 24/7 LMS access designed specifically for working executives and professionals.",
    },
    {
      q: "What certifications are provided by Asian FinTech Academy (AFTA) & GAFM?",
      a: "AFTA programs feature curriculum based on HKU (Hong Kong University) FinTech courses, with residential/executive sessions held at Hilton Colombo. GAFM USA board certifications operate under globally accredited international professional frameworks.",
    },
  ];

  return (
    <div className="bg-[#f8fafc] text-slate-900 pt-20">
      {/* Top Real-time Notice Ticker Strip from Admin Panel */}
      {notices && notices.length > 0 && (
        <div className="bg-gradient-to-r from-[#09172f] via-[#122e5a] to-[#09172f] text-white border-b-2 border-sliit-orange/40 py-2.5 px-4 text-xs sticky top-20 z-40 shadow-sm backdrop-blur-md">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider shrink-0 ${
                notices[0].priority === "Urgent" ? "bg-red-500 text-white animate-pulse" : "bg-sliit-orange text-white"
              }`}>
                {notices[0].priority || "Notice"}
              </span>
              <p className="font-medium truncate text-slate-200 text-xs sm:text-[13px]">
                <strong className="text-white">{notices[0].title}:</strong> {notices[0].body}
              </p>
            </div>
            <a
              href={`https://wa.me/${(info.whatsapp || "94742623123").replace(/[^0-9]/g, '')}?text=Hello%20Global%20Stanford%20Campus%2C%20I%20would%20like%20details%20about%3A%20${encodeURIComponent(notices[0].title)}`}
              target="_blank"
              rel="noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 text-sliit-orange hover:text-white font-bold shrink-0 transition-colors"
            >
              <span>Inquire / Apply</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 1. SLIIT STYLE HERO BANNER                                     */}
      {/* ============================================================== */}
      <section className="relative min-h-[90vh] lg:min-h-[94vh] flex items-center overflow-hidden bg-slate-950 isolate">
        {/* Dynamic Multi-Image Background Slider with Smooth Ken-Burns Motion & Crossfade */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          {heroBackgrounds.map((bg, idx) => {
            const isActive = idx === currentBgIndex;
            return (
              <div
                key={bg.src}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                <img
                  src={bg.src}
                  alt={bg.alt}
                  loading={idx === 0 ? "eager" : "lazy"}
                  className={`w-full h-full object-cover object-center transition-transform duration-[7000ms] ease-out ${
                    isActive ? "scale-110 translate-x-1.5 translate-y-1" : "scale-100 translate-x-0 translate-y-0"
                  }`}
                />
              </div>
            );
          })}
          {/* Cinematic University Overlay: Deep protective navy on left for 100% white text contrast, but translucent on right so the beautiful images clearly show through */}
          <div className="absolute inset-0 z-20 bg-gradient-to-r from-[#071326]/90 via-[#091b38]/55 to-[#091b38]/20" />
          <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#071326]/85 via-transparent to-[#071326]/30" />
        </div>

        {/* Hero Content */}
        <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40 w-full flex flex-col justify-center">
          <div className="max-w-3xl space-y-6">
            {/* Accreditation Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-sliit-orange animate-pulse"></span>
              <span>UGC RECOGNISED PATHWAYS • EST. 2007</span>
            </div>

            {/* Typewriter Animated Headline */}
            <div className="space-y-2">
              <span className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-200 tracking-wide block font-serif italic">
                Welcome to,
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-white tracking-tight leading-tight flex items-center flex-wrap min-h-[1.25em]">
                <span className="text-white drop-shadow-md">{typedText}</span>
                <span className="inline-block w-1 sm:w-1.5 h-10 sm:h-12 lg:h-16 bg-sliit-orange ml-2 animate-pulse rounded-full" />
              </h1>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                href="/programmes"
                className="px-7 py-3.5 rounded-xl bg-sliit-orange hover:bg-sliit-orange-600 text-white font-black text-sm uppercase tracking-wider shadow-lg shadow-sliit-orange/30 transition-all hover:scale-[1.03] flex items-center gap-2"
              >
                <span>CHOOSE YOUR PROGRAMME</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/about"
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 backdrop-blur-md transition-all flex items-center gap-2"
              >
                <span>About Our Campus</span>
                <ArrowRight className="w-4 h-4 text-sliit-orange" />
              </Link>
            </div>

            {/* Slide Navigation Indicators */}
            <div className="flex items-center gap-2 pt-3">
              {heroBackgrounds.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentBgIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
                    idx === currentBgIndex
                      ? "w-9 bg-sliit-orange shadow-md shadow-sliit-orange/50"
                      : "w-2.5 bg-white/40 hover:bg-white/70"
                  }`}
                  aria-label={`Switch to background slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 2. SLIIT STYLE METRIC STATS BANNER                             */}
      {/* ============================================================== */}
      <section className="bg-[#112850] text-white py-12 px-4 sm:px-6 lg:px-8 border-y border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 lg:gap-8 text-center">
            {stats.map((s, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-sliit-orange tracking-tight">
                  {s.number}
                </div>
                <div className="text-sm font-bold text-slate-100">{s.label}</div>
                <div className="text-[11px] text-slate-400 font-medium">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 3. DYNAMIC FULL-SCREEN CONVOCATION & CAMPUS LIFE SHOWCASE      */}
      {/* ============================================================== */}
      <section id="convocation-showcase" className="relative py-16 sm:py-24 bg-gradient-to-b from-[#07152b] via-[#091e3d] to-[#07152b] text-white overflow-hidden border-b border-white/10">
        {/* Ambient background glow accents */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sliit-orange/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Section Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-14 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sliit-orange/15 border border-sliit-orange/30 text-sliit-orange text-xs font-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Celebrating Academic Triumph</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
            Life, Pride & Convocations at{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sliit-orange via-amber-300 to-sliit-orange">
              Global Stanford Campus
            </span>
          </h2>

          <p className="max-w-2xl mx-auto text-slate-300 text-sm sm:text-base leading-relaxed">
            Witness the inspiring journey of over 10,000 ambitious graduates celebrating internationally accredited qualifications and stepping boldly into global leadership.
          </p>

          {/* Interactive Marquee Controls */}
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setIsCarouselPaused((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 text-xs font-semibold backdrop-blur-sm border border-white/10 transition-colors"
              title={isCarouselPaused ? "Resume rotation" : "Pause rotation"}
            >
              {isCarouselPaused ? (
                <>
                  <Play className="w-3 h-3 text-sliit-orange fill-sliit-orange" />
                  <span>Resume Rotation</span>
                </>
              ) : (
                <>
                  <Pause className="w-3 h-3 text-sliit-orange" />
                  <span>Pause Rotation</span>
                </>
              )}
            </button>
            <span className="text-xs text-slate-400 font-medium hidden sm:inline">
              Hover over any photo to pause & explore
            </span>
          </div>
        </div>

        {/* FULL SCREEN / FULL-WIDTH CONTINUOUS ROTATING CAROUSEL (Rawmata yana widiyata) */}
        <div className="relative w-full overflow-hidden py-4 select-none">
          {/* Edge shadow fades for seamless continuous look */}
          <div className="absolute top-0 bottom-0 left-0 w-12 sm:w-28 bg-gradient-to-r from-[#07152b] to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-12 sm:w-28 bg-gradient-to-l from-[#07152b] to-transparent z-10 pointer-events-none" />

          {/* The Infinite Scrolling Track */}
          <div
            className="animate-infinite-loop flex gap-4 sm:gap-6 items-center"
            style={{
              animationPlayState: isCarouselPaused ? "paused" : "running",
            }}
          >
            {[...convocationSlides, ...convocationSlides].map((slide, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedPhotoIndex(idx % convocationSlides.length)}
                className="group relative shrink-0 w-[300px] sm:w-[400px] lg:w-[460px] h-[210px] sm:h-[280px] lg:h-[320px] rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-white/15 shadow-2xl shadow-black/50 cursor-pointer transition-all duration-500 hover:scale-[1.03] hover:border-sliit-orange/80 hover:shadow-sliit-orange/20"
              >
                {/* Background Image */}
                <img
                  src={slide.src}
                  alt={slide.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Dark Vignette & Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* Top Badge */}
                <div className="absolute top-3.5 left-3.5 z-10">
                  <span className="px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-black/60 text-sliit-orange border border-sliit-orange/30 backdrop-blur-md">
                    {slide.tag}
                  </span>
                </div>

                {/* Top-Right Quick Zoom Button */}
                <div className="absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-md border border-white/20">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>

                {/* Bottom Content / Caption */}
                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 z-10 space-y-1 transform transition-transform duration-300 group-hover:-translate-y-1">
                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug drop-shadow-sm group-hover:text-sliit-orange transition-colors">
                    {slide.title}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                    {slide.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section Action Links */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/convocation24"
            className="px-6 py-3.5 rounded-xl bg-sliit-orange hover:bg-sliit-orange-600 text-white font-bold text-xs sm:text-sm tracking-wide shadow-lg shadow-sliit-orange/30 transition-all hover:scale-105 flex items-center gap-2"
          >
            <span>Explore Convocation 2024 Gallery</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/programmes"
            className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/20 backdrop-blur-md transition-all flex items-center gap-2"
          >
            <GraduationCap className="w-4 h-4 text-sliit-orange" />
            <span>Discover Academic Pathways</span>
          </Link>
        </div>

        {/* LIGHTBOX MODAL FOR FULL-SCREEN VIEW */}
        {selectedPhotoIndex !== null && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fade-in"
            onClick={() => setSelectedPhotoIndex(null)}
          >
            <div
              className="relative max-w-5xl w-full bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl space-y-4 p-4 sm:p-6"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedPhotoIndex(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-red-600 text-white flex items-center justify-center transition-colors border border-white/20"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Prev / Next Buttons */}
              <button
                type="button"
                onClick={() =>
                  setSelectedPhotoIndex(
                    (selectedPhotoIndex - 1 + convocationSlides.length) % convocationSlides.length
                  )
                }
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/60 hover:bg-sliit-orange text-white flex items-center justify-center transition-colors border border-white/20 shadow-lg"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedPhotoIndex((selectedPhotoIndex + 1) % convocationSlides.length)
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/60 hover:bg-sliit-orange text-white flex items-center justify-center transition-colors border border-white/20 shadow-lg"
                aria-label="Next photo"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Active Image */}
              <div className="relative w-full max-h-[70vh] flex items-center justify-center bg-black/50 rounded-2xl overflow-hidden">
                <img
                  src={convocationSlides[selectedPhotoIndex].src}
                  alt={convocationSlides[selectedPhotoIndex].title}
                  className="max-w-full max-h-[70vh] object-contain rounded-xl"
                />
              </div>

              {/* Caption */}
              <div className="px-2 pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-t border-slate-800">
                <div>
                  <span className="text-[11px] font-black uppercase tracking-wider text-sliit-orange">
                    {convocationSlides[selectedPhotoIndex].tag}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    {convocationSlides[selectedPhotoIndex].title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300">
                    {convocationSlides[selectedPhotoIndex].desc}
                  </p>
                </div>
                <div className="text-xs text-slate-400 font-mono shrink-0">
                  {selectedPhotoIndex + 1} of {convocationSlides.length}
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ============================================================== */}
      {/* 4. SLIIT STYLE "A LEGACY OF EXCELLENCE" SHOWCASE               */}
      {/* ============================================================== */}
      <section className="bg-white py-20 lg:py-28 px-4 sm:px-6 lg:px-8 border-y border-slate-200/80 overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-16">
          {/* Top Showcase: Dual-Column Layout as seen on SLIIT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Heading, Narrative, Link, Celebration Photo + Orange Badge */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-4">
                <span className="inline-block text-xs font-black uppercase tracking-[0.2em] text-sliit-orange">
                  A Legacy of Excellence
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-slate-900 tracking-tight leading-[1.15]">
                  A Legacy of Excellence with Thousands of Success Stories
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
                  With over 19 years of institutional excellence and roots dating back to 2007, Global Stanford Campus has empowered generations of graduates through innovation, academic excellence, and a strong commitment to student success.
                </p>
                <div className="pt-1">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-sliit-orange hover:text-sliit-orange-hover group transition-colors"
                  >
                    <span>Our Story</span>
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              {/* Photo Card with Overlapping Orange Badge */}
              <div className="relative pt-4 sm:pt-6">
                <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-100 bg-slate-100 group">
                  <img
                    src="/images/gsc-graduates-celebration.jpg"
                    alt="Global Stanford Campus Graduates Celebrating Convocation"
                    className="w-full h-72 sm:h-80 md:h-96 object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent pointer-events-none"></div>
                </div>

                {/* Overlapping Orange Badge (Bottom Right) */}
                <div className="absolute -bottom-6 right-4 sm:right-8 bg-gradient-to-br from-[#f58220] to-[#e07110] text-white p-5 sm:p-6 rounded-3xl shadow-2xl shadow-orange-500/25 border-4 border-white min-w-[170px] sm:min-w-[200px] text-center sm:text-left">
                  <div className="text-3xl sm:text-4xl font-black tracking-tight leading-none text-white">
                    4,500+
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-white/95 mt-1">
                    Graduates Empowered
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Navy Experience Badge + Portrait Photo + Narrative + 2 Stats */}
            <div className="lg:col-span-6 space-y-8 pt-6 lg:pt-0">
              {/* Top Row: Navy Badge + Main Graduation Portrait */}
              <div className="flex flex-col sm:flex-row items-stretch gap-4 sm:gap-6">
                {/* Navy Experience Badge */}
                <div className="bg-[#16366b] text-white p-6 sm:p-7 rounded-3xl shadow-xl flex flex-col justify-center items-center text-center shrink-0 sm:w-44 border-4 border-white/15">
                  <span className="text-4xl sm:text-5xl font-black tracking-tight leading-none text-white">
                    19+
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-200 mt-2">
                    Years Experience
                  </span>
                </div>

                {/* Graduation Portrait Photo */}
                <div className="flex-1 relative rounded-3xl overflow-hidden shadow-xl border border-slate-100 bg-slate-100 group">
                  <img
                    src="/images/gsc-graduates-portrait.jpg"
                    alt="Global Stanford Campus Convocation Graduates in Academic Regalia"
                    className="w-full h-64 sm:h-72 md:h-80 object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent pointer-events-none"></div>
                </div>
              </div>

              {/* Bottom narrative */}
              <div className="space-y-6 pt-2">
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
                  Our commitment to academic excellence is driven by a distinguished faculty who bring both expertise and mentorship to the classroom. Students benefit from personalised guidance, access to modern facilities, and an inclusive environment that fosters critical thinking, creativity, and lifelong learning.
                </p>

                {/* Two Stat Callouts with Dark Navy Icons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-sliit-navy/30 transition-colors">
                    <div className="w-11 h-11 rounded-xl bg-[#16366b] text-white flex items-center justify-center shrink-0 shadow-sm">
                      <GraduationCap className="w-6 h-6 text-sliit-gold" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Experience</p>
                      <p className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
                        Over 19+ Years of Academic Heritage
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-sliit-orange/30 transition-colors">
                    <div className="w-11 h-11 rounded-xl bg-[#16366b] text-white flex items-center justify-center shrink-0 shadow-sm">
                      <Award className="w-6 h-6 text-sliit-orange" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Alumni Network</p>
                      <p className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
                        Over 4,500+ Success Stories
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Supporting 4-Pillar Advantage Cards */}
          <div className="pt-8 border-t border-slate-200/80">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-slate-50/70 rounded-2xl p-6 shadow-sm hover:shadow-cardHover border border-slate-200/80 transition-all space-y-3 hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-sliit-navy-50 text-sliit-navy flex items-center justify-center font-bold">
                  <ShieldCheck className="w-6 h-6 text-sliit-orange" />
                </div>
                <h3 className="font-bold text-base text-slate-900">UGC Recognised Pathways</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  Degree pathways articulated through prestigious UGC-recognized international partner universities.
                </p>
              </div>

              <div className="bg-slate-50/70 rounded-2xl p-6 shadow-sm hover:shadow-cardHover border border-slate-200/80 transition-all space-y-3 hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-sliit-navy-50 text-sliit-navy flex items-center justify-center font-bold">
                  <Briefcase className="w-6 h-6 text-sliit-orange" />
                </div>
                <h3 className="font-bold text-base text-slate-900">1-Year Top-Up Completion</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  Direct final-year entry for HND, CIMA, or experienced diploma holders, saving you 2 years while attaining a full 120-credit BBA degree.
                </p>
              </div>

              <div className="bg-slate-50/70 rounded-2xl p-6 shadow-sm hover:shadow-cardHover border border-slate-200/80 transition-all space-y-3 hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-sliit-navy-50 text-sliit-navy flex items-center justify-center font-bold">
                  <Laptop className="w-6 h-6 text-sliit-orange" />
                </div>
                <h3 className="font-bold text-base text-slate-900">Smart Modern Classrooms</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  Equipped with interactive smart displays, enterprise LMS, hybrid streaming for distance learners, and 24/7 digital library access.
                </p>
              </div>

              <div className="bg-slate-50/70 rounded-2xl p-6 shadow-sm hover:shadow-cardHover border border-slate-200/80 transition-all space-y-3 hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-sliit-navy-50 text-sliit-navy flex items-center justify-center font-bold">
                  <Award className="w-6 h-6 text-sliit-orange" />
                </div>
                <h3 className="font-bold text-base text-slate-900">Global FinTech &amp; GAFM</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  Direct partnerships with Asian FinTech Academy (AFTA) and GAFM USA with executive masterclasses at luxury hotels like Hilton Colombo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 5. SLIIT STYLE CAMPUS LIFE & FACILITIES (REAL PHOTOS)          */}
      {/* ============================================================== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs font-black uppercase tracking-wider text-sliit-orange">
            Experience GSC
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Discover Life at Global Stanford Campus
          </h2>
          <p className="text-slate-600 text-sm max-w-xl mx-auto font-normal">
            Take a look at our grand convocation ceremonies, smart learning facilities, and vibrant academic community.
          </p>
        </div>

        {/* Photo Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 relative rounded-3xl overflow-hidden shadow-card group h-72 sm:h-96">
            <img
              src="/images/gsc_convocation_bmich_group.jpeg"
              alt="BMICH Convocation"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 text-white">
              <span className="px-3 py-1 rounded-full bg-sliit-orange text-white text-[10px] font-black uppercase w-max mb-2">
                Annual Convocation
              </span>
              <h3 className="text-xl sm:text-2xl font-bold leading-tight">
                Grand Convocation at BMICH Colombo
              </h3>
              <p className="text-xs text-slate-200 mt-1">
                Celebrating thousands of qualified graduates awarded international degrees and diplomas.
              </p>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden shadow-card group h-72 sm:h-96">
            <img
              src="/images/gsc_smart_classroom.jpeg"
              alt="Smart Classrooms"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 text-white">
              <span className="px-3 py-1 rounded-full bg-sliit-navy text-white text-[10px] font-black uppercase w-max mb-2">
                Modern Infrastructure
              </span>
              <h3 className="text-lg font-bold leading-tight">
                Smart Digital Classrooms
              </h3>
              <p className="text-xs text-slate-200 mt-1">
                Interactive multimedia lecture theatres and executive teaching facilities.
              </p>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden shadow-card group h-64 sm:h-80">
            <img
              src="/images/gsc_academic_procession.jpeg"
              alt="Academic Procession"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 text-white">
              <span className="px-3 py-1 rounded-full bg-sliit-orange text-white text-[10px] font-black uppercase w-max mb-2">
                Faculty Heritage
              </span>
              <h3 className="text-base font-bold">Academic Procession</h3>
              <p className="text-xs text-slate-200 mt-0.5">
                Led by prominent professors and industry scholars.
              </p>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden shadow-card group h-64 sm:h-80 bg-[#072d38]">
            <img
              src="/images/afta_fintech_banner.jpeg"
              alt="Hilton Colombo Cohort"
              className="w-full h-full object-cover object-left group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 text-white">
              <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-black uppercase w-max mb-2">
                Executive Workshops
              </span>
              <h3 className="text-base font-bold">Hilton Colombo Cohorts</h3>
              <p className="text-xs text-slate-200 mt-0.5">
                FinTech masterclasses and corporate executive forums.
              </p>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden shadow-card group h-64 sm:h-80">
            <img
              src="/images/gsc_convocation_1.jpeg"
              alt="Graduate Honors"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 text-white">
              <span className="px-3 py-1 rounded-full bg-sliit-navy text-white text-[10px] font-black uppercase w-max mb-2">
                Student Honors
              </span>
              <h3 className="text-base font-bold">Empowering Leaders</h3>
              <p className="text-xs text-slate-200 mt-0.5">
                Guiding students towards prestigious global careers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 6. SLIIT STYLE DISTINGUISHED FACULTY CARDS                    */}
      {/* ============================================================== */}
      <section className="bg-slate-100/60 py-20 px-4 sm:px-6 lg:px-8 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-sliit-orange">
                Academic Leadership
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-1">
                Distinguished Lecturer Panel
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm mt-1">
                Over 28 qualified professors, PhD holders, industry consultants, and senior lecturers.
              </p>
            </div>
            <Link
              href="/faculty"
              className="inline-flex items-center gap-2 text-xs font-bold text-sliit-navy hover:text-sliit-orange transition-colors"
            >
              <span>Explore All 28 Lecturers</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: "Dr. Sandya Kumari", role: "Dean / Senior Lecturer", img: "/images/staff_portraits/staff_sandya_kumari.jpeg", dept: "Management" },
              { name: "Sampath Bandara", role: "Head of Academic Programs", img: "/images/staff_portraits/staff_sampath_bandara.jpeg", dept: "Academics" },
              { name: "Asanka Weerasinghe", role: "Consultant / Lecturer", img: "/images/staff_portraits/staff_asanka_weerasinghe.jpeg", dept: "FinTech" },
              { name: "Prof. Jude Devabandu", role: "Visiting Professor", img: "/images/staff_portraits/staff_jude_devabandu.jpeg", dept: "Education" },
              { name: "Faizar Farook", role: "Corporate Lecturer", img: "/images/staff_portraits/staff_faizar.jpeg", dept: "Business" },
              { name: "K. Prashanthan", role: "Senior Lecturer", img: "/images/staff_portraits/staff_prashanthan.jpeg", dept: "Information Tech" },
            ].map((f, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-4 text-center border border-slate-200/90 shadow-card hover:shadow-cardHover transition-all flex flex-col items-center group"
              >
                <div className="w-20 h-20 rounded-full overflow-hidden mb-3 border-2 border-slate-200 group-hover:border-sliit-orange transition-colors">
                  <img src={f.img} alt={f.name} className="w-full h-full object-cover" />
                </div>
                <h4 className="font-bold text-xs text-slate-900 group-hover:text-sliit-navy transition-colors">
                  {f.name}
                </h4>
                <p className="text-[10px] text-sliit-orange font-bold mt-0.5">{f.role}</p>
                <span className="mt-2 text-[9px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                  {f.dept}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 7. SLIIT STYLE ISLAND-WIDE CAMPUSES CARDS                     */}
      {/* ============================================================== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs font-black uppercase tracking-wider text-sliit-orange">
            Regional Presence
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Island-wide Campus Network
          </h2>
          <p className="text-slate-600 text-sm max-w-xl mx-auto font-normal">
            Accessible higher education across Sri Lanka with modern regional learning centres.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campuses.map((c, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-card hover:shadow-cardHover transition-all space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-base font-black text-slate-900">{c.city}</span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sliit-orange/10 text-sliit-orange">
                    {c.type}
                  </span>
                </div>
                <p className="text-xs text-slate-500">{c.addr}</p>
                <div className="space-y-1 pt-2 text-xs">
                  {c.phone && c.phone !== c.mobile && (
                    <p className="flex items-center gap-2 text-slate-700">
                      <Phone className="w-3.5 h-3.5 text-sliit-orange" />
                      <span>{c.diploma ? "Land" : "Tel"}: <a href={`tel:${c.phone.replace(/\s+/g, '')}`} className="font-mono font-bold hover:underline">{c.phone}</a></span>
                    </p>
                  )}
                  <p className="flex items-center gap-2 text-slate-700">
                    <Phone className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{c.diploma ? "Call Center" : "Hotline"}: <a href={`tel:${c.mobile.replace(/\s+/g, '')}`} className="font-mono font-bold hover:underline">{c.mobile}</a></span>
                  </p>
                  {c.diploma && (
                    <p className="flex items-center gap-2 text-slate-700">
                      <Phone className="w-3.5 h-3.5 text-sliit-navy" />
                      <span>Diploma: <a href={`tel:${c.diploma.replace(/\s+/g, '')}`} className="font-mono font-bold hover:underline">{c.diploma}</a></span>
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <Link href="/branches" className="text-xs font-bold text-sliit-navy hover:underline">
                  Branch Details
                </Link>
                <a
                  href={`https://wa.me/94741623123?text=Hello%2C%20I%20would%20like%20to%20visit%20the%20${encodeURIComponent(
                    c.city
                  )}%20campus.`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-sliit-orange hover:bg-sliit-orange-600 text-white font-bold text-[11px]"
                >
                  Contact Branch
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================== */}
      {/* 8. SLIIT STYLE INTAKE & EVENTS ANNOUNCEMENT BANNER             */}
      {/* ============================================================== */}
      <section className="bg-[#0f264d] text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-sliit-orange">
                What’s Happening at GSC
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1">
                Upcoming Intakes &amp; Academic Notices
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(notices && notices.length > 0 ? notices.slice(0, 3) : defaultNotices).map((n, nIdx) => (
              <div
                key={n.id || nIdx}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 flex gap-4 items-start hover:border-sliit-orange/40 transition-colors"
              >
                <div
                  className={`w-14 h-14 rounded-xl text-white flex flex-col items-center justify-center shrink-0 font-black ${
                    n.priority === "Urgent"
                      ? "bg-sliit-orange"
                      : nIdx === 1
                      ? "bg-sliit-navy-600"
                      : "bg-emerald-600"
                  }`}
                >
                  <span className="text-sm leading-none font-black truncate max-w-[50px] text-center">
                    {n.priority || (nIdx === 0 ? "2026" : nIdx === 1 ? "AFTA" : "BMICH")}
                  </span>
                  <span className="text-[9px] uppercase tracking-wider mt-1 text-slate-200">
                    {n.category || (nIdx === 0 ? "INTAKE" : nIdx === 1 ? "FINTECH" : "NOTICE")}
                  </span>
                </div>
                <div className="space-y-1.5 flex-1 min-w-0">
                  <h4 className="font-bold text-sm text-white truncate">{n.title}</h4>
                  <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
                    {n.body}
                  </p>
                  <a
                    href={`https://wa.me/${(info.whatsapp || "94742623123").replace(/[^0-9]/g, '')}?text=Hello%20Global%20Stanford%20Campus%2C%20I%20would%20like%20details%20regarding%20notice%3A%20${encodeURIComponent(n.title)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-sliit-orange hover:underline pt-1"
                  >
                    <span>Inquire for this Notice</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 9. SLIIT STYLE SEARCHABLE FAQ ACCORDION                        */}
      {/* ============================================================== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-3">
          <span className="text-xs font-black uppercase tracking-wider text-sliit-orange">
            Clear Answers
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm">
            Everything you need to know about UGC recognition, study formats, 12-month top-ups, and GAFM certifications.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((f, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs"
            >
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full p-5 text-left flex items-center justify-between font-bold text-sm text-slate-900 hover:text-sliit-navy transition-colors"
              >
                <span>{f.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                    activeFaq === idx ? "rotate-180 text-sliit-orange" : ""
                  }`}
                />
              </button>
              {activeFaq === idx && (
                <div className="px-5 pb-5 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3 animate-fade-in font-normal">
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================== */}
      {/* 10. FINAL SLIIT HIGH-CONVERTING CTA BANNER                     */}
      {/* ============================================================== */}
      <section className="bg-gradient-to-r from-[#0a1833] via-[#16366b] to-[#0f264d] text-white py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <span className="px-4 py-1.5 rounded-full bg-sliit-orange text-white text-xs font-black uppercase tracking-wider inline-block">
            Start Your Academic Journey Today
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            Ready to Earn Your UGC Recognised Degree?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Speak directly with an admissions advisor for personalized evaluation, fee structures, and immediate enrollment.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/programmes"
              className="px-8 py-3.5 rounded-xl bg-sliit-orange hover:bg-sliit-orange-600 text-white font-black text-sm uppercase tracking-wider shadow-xl shadow-sliit-orange/40 transition-all hover:scale-105 flex items-center gap-2"
            >
              <span>EXPLORE ALL PROGRAMMES</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/branches"
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 transition-all flex items-center gap-2"
            >
              <Building className="w-4 h-4 text-slate-300" />
              <span>Find Your Regional Campus</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

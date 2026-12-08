import React, { useState, useEffect, useRef } from "react";
import { useTheme } from "../contexts/ThemeContext";
import {
  FaFolder,
  FaCalendarAlt,
  FaChevronDown,
  FaChevronLeft,
  FaChevronRight,
  FaTimes,
  FaCamera,
  FaRegClock,
  FaArrowRight
} from "react-icons/fa";

// ─── Image imports ────────────────────────────────────────────────────────────
import img1 from "../../assets/images/Gala2025/IMG (1).jpg";
import img2 from "../../assets/images/Gala2025/IMG (2).jpg";
import img3 from "../../assets/images/Gala2025/IMG (3).jpg";
import img4 from "../../assets/images/Gala2025/IMG (4).jpg";
import img5 from "../../assets/images/Gala2025/IMG (5).jpg";
import img6 from "../../assets/images/Gala2025/IMG (6).jpg";
import img7 from "../../assets/images/Gala2025/IMG (7).jpg";
import img8 from "../../assets/images/Gala2025/IMG (8).jpg";
import img9 from "../../assets/images/Gala2025/IMG (9).jpg";
import img10 from "../../assets/images/Gala2025/IMG (10).jpg";
import img11 from "../../assets/images/Gala2025/IMG (11).jpg";
import img12 from "../../assets/images/Gala2025/IMG (12).jpg";
import img13 from "../../assets/images/Gala2025/IMG (13).jpg";
import img14 from "../../assets/images/Gala2025/IMG (14).jpg";
import img15 from "../../assets/images/Gala2025/IMG (15).jpg";
import img16 from "../../assets/images/Gala2025/IMG (16).jpg";
import img17 from "../../assets/images/Gala2025/IMG (17).jpg";
import img18 from "../../assets/images/Gala2025/IMG (18).jpg";
import img19 from "../../assets/images/Gala2025/IMG (19).jpg";
import img20 from "../../assets/images/Gala2025/IMG (20).jpg";
import img21 from "../../assets/images/Gala2025/IMG (21).jpg";
import img22 from "../../assets/images/Gala2025/IMG (22).jpg";
import img23 from "../../assets/images/Gala2025/IMG (23).jpg";
import img24 from "../../assets/images/Gala2025/IMG (24).jpg";
import img25 from "../../assets/images/Gala2025/IMG (25).jpg";
import img26 from "../../assets/images/Gala2025/IMG (26).jpg";
import img27 from "../../assets/images/Gala2025/IMG (27).jpg";
import img28 from "../../assets/images/Gala2025/IMG (28).jpg";
import img29 from "../../assets/images/Gala2025/IMG (29).jpg";
import img30 from "../../assets/images/Gala2025/IMG (30).jpg";
import img31 from "../../assets/images/Gala2025/IMG (31).jpg";
import img33 from "../../assets/images/Gala2025/IMG (33).jpg";
import img34 from "../../assets/images/Gala2025/IMG (34).jpg";
import img35 from "../../assets/images/Gala2025/IMG (35).jpg";
import img36 from "../../assets/images/Gala2025/IMG (36).jpg";
import img37 from "../../assets/images/Gala2025/IMG (37).jpg";
import img38 from "../../assets/images/Gala2025/IMG (38).jpg";
import img39 from "../../assets/images/Gala2025/IMG (39).jpg";
import img40 from "../../assets/images/Gala2025/IMG (40).jpg";
import img41 from "../../assets/images/Gala2025/IMG (41).jpg";
import img42 from "../../assets/images/Gala2025/IMG (42).jpg";
import img43 from "../../assets/images/Gala2025/IMG (43).jpg";
import img44 from "../../assets/images/Gala2025/IMG (44).jpg";
import img45 from "../../assets/images/Gala2025/IMG (45).jpg";
import img46 from "../../assets/images/Gala2025/IMG (46).jpg";
import img47 from "../../assets/images/Gala2025/IMG (47).jpg";
import img48 from "../../assets/images/Gala2025/IMG (16).jpg"; // mapped from original
import img49 from "../../assets/images/Gala2025/IMG (17).jpg"; // mapped from original
import img50 from "../../assets/images/Gala2025/IMG (50).jpg";
import img51 from "../../assets/images/Gala2025/IMG (51).jpg";
import img53 from "../../assets/images/Gala2025/IMG (53).jpg";
import img54 from "../../assets/images/Gala2025/IMG (54).jpg";
import img55 from "../../assets/images/Gala2025/IMG (55).jpg";
import img56 from "../../assets/images/Gala2025/IMG (56).jpg";
import img57 from "../../assets/images/Gala2025/IMG (57).jpg";
import img58 from "../../assets/images/Gala2025/IMG (58).jpg";
import img59 from "../../assets/images/Gala2025/IMG (59).jpg";
import img60 from "../../assets/images/Gala2025/IMG (60).jpg";
import img61 from "../../assets/images/Gala2025/IMG (61).jpg";
import img62 from "../../assets/images/Gala2025/IMG (62).jpg";
import img64 from "../../assets/images/Gala2025/IMG (64).jpg";
import img65 from "../../assets/images/Gala2025/IMG (65).jpg";
import img66 from "../../assets/images/Gala2025/IMG (66).jpg";
import img67 from "../../assets/images/Gala2025/IMG (67).jpg";
import img68 from "../../assets/images/Gala2025/IMG (68).jpg";
import img69 from "../../assets/images/Gala2025/IMG (69).jpg";
import img71 from "../../assets/images/Gala2025/IMG (71).jpg";
import img72 from "../../assets/images/Gala2025/IMG (72).jpg";
import img74 from "../../assets/images/Gala2025/IMG (74).jpg";
import img75 from "../../assets/images/Gala2025/IMG (75).jpg";

// ─── gala 2026 ───────
import img76 from "../../assets/images/Gala2026/IMG (1).jpg";
import img77 from "../../assets/images/Gala2026/IMG (2).jpg";
import img78 from "../../assets/images/Gala2026/IMG (3).jpg";
import img79 from "../../assets/images/Gala2026/IMG (4).jpg";
import img80 from "../../assets/images/Gala2026/IMG (5).jpg";
import img81 from "../../assets/images/Gala2026/IMG (6).jpg";
import img82 from "../../assets/images/Gala2026/IMG (7).jpg";
import img83 from "../../assets/images/Gala2026/IMG (8).jpg";
import img84 from "../../assets/images/Gala2026/IMG (9).jpg";
import img85 from "../../assets/images/Gala2026/IMG (10).jpg";
import img86 from "../../assets/images/Gala2026/IMG (11).jpg";
import img87 from "../../assets/images/Gala2026/IMG (12).jpg";
import img88 from "../../assets/images/Gala2026/IMG (13).jpg";
import img89 from "../../assets/images/Gala2026/IMG (14).jpg";
import img90 from "../../assets/images/Gala2026/IMG (15).jpg";
import img91 from "../../assets/images/Gala2026/IMG (16).jpg";
import img92 from "../../assets/images/Gala2026/IMG (17).jpg";
import img93 from "../../assets/images/Gala2026/IMG (18).jpg";
import img94 from "../../assets/images/Gala2026/IMG (19).jpg";
import img95 from "../../assets/images/Gala2026/IMG (20).jpg";
import img96 from "../../assets/images/Gala2026/IMG (21).jpg";
import img97 from "../../assets/images/Gala2026/IMG (22).jpg";
import img98 from "../../assets/images/Gala2026/IMG (23).jpg";
import img99 from "../../assets/images/Gala2026/IMG (24).jpg";
import img100 from "../../assets/images/Gala2026/IMG (25).jpg";
import img101 from "../../assets/images/Gala2026/IMG (26).jpg";
import img102 from "../../assets/images/Gala2026/IMG (27).jpg";
import img103 from "../../assets/images/Gala2026/IMG (28).jpg";
import img104 from "../../assets/images/Gala2026/IMG (29).jpg";
import img105 from "../../assets/images/Gala2026/IMG (30).jpg";
import img106 from "../../assets/images/Gala2026/IMG (31).jpg";
import img107 from "../../assets/images/Gala2026/IMG (32).jpg";
import img108 from "../../assets/images/Gala2026/IMG (33).jpg";
import img109 from "../../assets/images/Gala2026/IMG (34).jpg";
import img110 from "../../assets/images/Gala2026/IMG (35).jpg";
import img111 from "../../assets/images/Gala2026/IMG (36).jpg";
import img112 from "../../assets/images/Gala2026/IMG (37).jpg";
import img113 from "../../assets/images/Gala2026/IMG (38).jpg";
import img114 from "../../assets/images/Gala2026/IMG (39).jpg";
import img115 from "../../assets/images/Gala2026/IMG (40).jpg";
import img116 from "../../assets/images/Gala2026/IMG (41).jpg";
import img117 from "../../assets/images/Gala2026/IMG (42).jpg";
import img118 from "../../assets/images/Gala2026/IMG (43).jpg";
import img119 from "../../assets/images/Gala2026/IMG (44).jpg";
import img120 from "../../assets/images/Gala2026/IMG (45).jpg";
import img121 from "../../assets/images/Gala2026/IMG (46).jpg";
import img122 from "../../assets/images/Gala2026/IMG (47).jpg";
import img123 from "../../assets/images/Gala2026/IMG (48).jpg";
import img124 from "../../assets/images/Gala2026/IMG (49).jpg";
import img125 from "../../assets/images/Gala2026/IMG (50).jpg";
import img126 from "../../assets/images/Gala2026/IMG (51).jpg";
import img127 from "../../assets/images/Gala2026/IMG (52).jpg";
import img128 from "../../assets/images/Gala2026/IMG (53).jpg";
import img129 from "../../assets/images/Gala2026/IMG (54).jpg";
import img130 from "../../assets/images/Gala2026/IMG (55).jpg";
import img131 from "../../assets/images/Gala2026/IMG (56).jpg";
import img132 from "../../assets/images/Gala2026/IMG (57).jpg";
import img133 from "../../assets/images/Gala2026/IMG (58).jpg";
import img134 from "../../assets/images/Gala2026/IMG (59).jpg";
import img135 from "../../assets/images/Gala2026/IMG (60).jpg";
import img136 from "../../assets/images/Gala2026/IMG (61).jpg";
import img137 from "../../assets/images/Gala2026/IMG (62).jpg";
import img138 from "../../assets/images/Gala2026/IMG (63).jpg";
import img139 from "../../assets/images/Gala2026/IMG (64).jpg";
import img140 from "../../assets/images/Gala2026/IMG (65).jpg";
import img141 from "../../assets/images/Gala2026/IMG (66).jpg";
import img142 from "../../assets/images/Gala2026/IMG (67).jpg";
import img143 from "../../assets/images/Gala2026/IMG (68).jpg";
import img144 from "../../assets/images/Gala2026/IMG (69).jpg";
import img145 from "../../assets/images/Gala2026/IMG (70).jpg";
import img146 from "../../assets/images/Gala2026/IMG (71).jpg";
import img147 from "../../assets/images/Gala2026/IMG (72).jpg";
import img148 from "../../assets/images/Gala2026/IMG (73).jpg";
import img149 from "../../assets/images/Gala2026/IMG (74).jpg";
import img150 from "../../assets/images/Gala2026/IMG (75).jpg";
import img151 from "../../assets/images/Gala2026/IMG (76).jpg";
import img152 from "../../assets/images/Gala2026/IMG (77).jpg";
import img153 from "../../assets/images/Gala2026/IMG (78).jpg";
import img154 from "../../assets/images/Gala2026/IMG (79).jpg";
import img155 from "../../assets/images/Gala2026/IMG (80).jpg";
import img156 from "../../assets/images/Gala2026/IMG (81).jpg";
import img157 from "../../assets/images/Gala2026/IMG (82).jpg";
import img158 from "../../assets/images/Gala2026/IMG (83).jpg";
import img159 from "../../assets/images/Gala2026/IMG (84).jpg";
import img160 from "../../assets/images/Gala2026/IMG (85).jpg";
import img161 from "../../assets/images/Gala2026/IMG (86).jpg";
import img162 from "../../assets/images/Gala2026/IMG (87).jpg";
import img163 from "../../assets/images/Gala2026/IMG (88).jpg";
import img164 from "../../assets/images/Gala2026/IMG (89).jpg";
import img165 from "../../assets/images/Gala2026/IMG (90).jpg";
import img166 from "../../assets/images/Gala2026/IMG (91).jpg";
import img167 from "../../assets/images/Gala2026/IMG (92).jpg";
import img168 from "../../assets/images/Gala2026/IMG (93).jpg";
import img169 from "../../assets/images/Gala2026/IMG (94).jpg";
import img170 from "../../assets/images/Gala2026/IMG (95).jpg";
import img171 from "../../assets/images/Gala2026/IMG (96).jpg";
import img172 from "../../assets/images/Gala2026/IMG (97).jpg";
import img173 from "../../assets/images/Gala2026/IMG (98).jpg";
import img174 from "../../assets/images/Gala2026/IMG (99).jpg";
// ─── Data structure ────────────────────────────────────────────────────────────
// NOTE: Images are distributed across categories as placeholders.
// Reassign each array to the correct images for your project.

const GALLERY_DATA = {
  projects: {
    label: "Projects by Year",
    icon: <FaFolder />,
    years: {
      2025: {
        "Frontline Medical Support": [],
        "Educational Programmes": [],
        "Community Health Programme": [],
      },
      2026: {
        "Frontline Medical Support": [],
        "Educational Programmes": [],
        "Community Health Programme": [],
      },
      2027: {},
    },
  },
  events: {
    label: "Event Gallery",
    icon: <FaCalendarAlt />,
    years: {
      2025: {
        Gala: [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13, img14, img15, img16, img17, img18, img19, img20, img21, img22, img23, img24, img25, img26, img27, img28, img29, img30, img31, img33, img34, img35, img36, img37, img38, img39, img40, img41, img42, img43, img44, img45, img46, img47, img50, img51, img53, img54, img55, img56, img57, img58, img59, img60, img61, img62, img64, img65, img66, img67, img68, img69, img71, img72, img74, img75],
        // "Example Event 1": [],
        // "Example Event 2": [],
      },
      2026: {
        Gala: [
  img79, img80, img81, img82, img83, img84, img85, img86, img87, img88,
  img89, img90, img91, img92, img93, img94, img95, img96, img97, img98,
  img99, img100, img101, img102, img103, img104, img105, img106, img107, img108,
  img109, img110, img111, img112, img113, img114, img115, img116, img117, img118,
  img119, img120, img121, img122, img123, img124, img125, img126, img127, img128,
  img129, img130, img131, img132, img133, img134, img135, img136, img137, img138,
  img139, img140, img141, img142, img143, img144, img145, img146, img147, img148,
  img149, img150, img151, img152, img153, img154, img155, img156, img157, img158,
  img159, img160, img161, img162, img163, img164, img165, img166, img167, img168,
  img169, img170, img171, img172, img173, img174
],
        // "Example Event 1": [],
        // "Example Event 2": [],
      },
      2027: {},
    },
  },
};

// ─── Lightbox ─────────────────────────────────────────────────────────────────
const Lightbox = ({ images, index, onClose, onPrev, onNext }) => {
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, onNext, onPrev]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: "rgba(10,14,20,0.92)" }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl mx-4 flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Counter */}
        <span
          className="mb-3 text-sm font-medium tracking-widest uppercase"
          style={{ color: "#9CA3AF" }}
        >
          {index + 1} / {images.length}
        </span>

        {/* Image */}
        <img
          src={images[index]}
          alt={`Preview ${index + 1}`}
          className="w-full rounded-xl object-contain"
          style={{ maxHeight: "80vh" }}
        />

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-0 right-0 w-9 h-9 flex items-center justify-center rounded-full text-white font-bold transition-colors"
          style={{ background: "#1a1a1a", border: "1px solid #374151" }}
          aria-label="Close"
        >
          <FaTimes />
        </button>

        {/* Prev */}
        <button
          onClick={onPrev}
          className="absolute left-0 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full text-white text-xl transition-all hover:scale-110"
          style={{ background: "rgba(255,255,255,0.12)", backdropFilter: "blur(4px)" }}
          aria-label="Previous"
        >
          <FaChevronLeft />
        </button>

        {/* Next */}
        <button
          onClick={onNext}
          className="absolute right-0 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full text-white text-xl transition-all hover:scale-110"
          style={{ background: "rgba(255,255,255,0.12)", backdropFilter: "blur(4px)" }}
          aria-label="Next"
        >
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
};

// ─── Lazy Image: loads only when it approaches the viewport ────────────────────
const LazyImage = ({ src, alt, className = "", isDark }) => {
  const containerRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    // Reset when an existing element receives a different image.
    setShouldLoad(false);
    setLoaded(false);
    setFailed(false);

    const element = containerRef.current;
    if (!element) return;

    // Fallback for browsers without IntersectionObserver.
    if (!("IntersectionObserver" in window)) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      {
        root: null,
        rootMargin: "100px 0px", // Load just before entering the screen.
        threshold: 0,
      }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [src]);

  return (
    <div ref={containerRef} className={`relative w-full h-full ${isDark ? "bg-slate-800" : "bg-gray-100"}`}>
      {!loaded && !failed && (
        <div
          className={`absolute inset-0 animate-pulse ${isDark ? "bg-slate-700" : "bg-gray-200"}`}
          aria-hidden="true"
        />
      )}
      {failed && (
        <span className={`absolute inset-0 flex items-center justify-center text-xs ${isDark ? "text-slate-400" : "text-gray-500"}`}>
          Image unavailable
        </span>
      )}
      {shouldLoad && !failed && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`${className} transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </div>
  );
};

// ─── Image Grid ───────────────────────────────────────────────────────────────
const ImageGrid = ({ images, onOpen, isDark }) => {
  if (!images || images.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center py-16 rounded-2xl"
        style={{ background: isDark ? "#182334" : "#F3F4F6", border: `2px dashed ${isDark ? "#41516A" : "#D1D5DB"}` }}
      >
        <span className="text-4xl mb-3"><FaCamera /></span>
        <p className="text-sm font-medium" style={{ color: isDark ? "#94A3B8" : "#9CA3AF" }}>
          No images added yet
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
      {images.map((src, i) => (
        <button
          key={i}
          onClick={() => onOpen(i)}
          className="block overflow-hidden rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-500"
          style={{ aspectRatio: "1 / 1" }}
          aria-label={`Open image ${i + 1}`}
        >
          <LazyImage
            isDark={isDark}
            src={src}
            alt={`Gallery image ${i + 1}`}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </button>
      ))}
    </div>
  );
};

// ─── Sub-section accordion ────────────────────────────────────────────────────
const SubSection = ({ title, images, accent, isDark }) => {
  const [open, setOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <div
      className="rounded-2xl overflow-hidden mb-4"
      style={{ border: `1px solid ${isDark ? "#334155" : "#E5E7EB"}` }}
    >
      {/* Header */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-4 text-left transition-colors"
        style={{ background: open ? (isDark ? "#263447" : accent + "12") : (isDark ? "#1E293B" : "#FAFAFA") }}
      >
        <div className="flex items-center gap-3">
          <span
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{ background: accent }}
          />
          <span className="font-semibold text-base" style={{ color: isDark ? "#F1F5F9" : "#111827" }}>
            {title}
          </span>
          <span
            className="text-xs font-medium px-2 py-0.5 rounded-full"
            style={{ background: accent + (isDark ? "35" : "20"), color: isDark ? "#E2E8F0" : accent }}
          >
            {images.length} photos
          </span>
        </div>
        <span
          className="transition-transform duration-200"
          style={{
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            color: isDark ? "#CBD5E1" : "#6B7280"
          }}
        >
          <FaChevronDown />
        </span>
      </button>

      {/* Body */}
      {open && (
        <div className="p-4" style={{ background: isDark ? "#101C2B" : "#FFFFFF" }}>
          <ImageGrid images={images} onOpen={setLightboxIndex} isDark={isDark} />
        </div>
      )}

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => setLightboxIndex((i) => (i - 1 + images.length) % images.length)}
          onNext={() => setLightboxIndex((i) => (i + 1) % images.length)}
        />
      )}
    </div>
  );
};

// ─── Year panel ───────────────────────────────────────────────────────────────
const YearPanel = ({ year, categories, accentColor, isDark }) => {
  const subAccents = [accentColor, "#0EA5E9", "#8B5CF6", "#10B981"];

  return (
    <div>
      {Object.entries(categories).map(([catName, imgs], idx) => (
        <SubSection
          key={catName}
          title={catName}
          images={imgs}
          accent={subAccents[idx % subAccents.length]}
          isDark={isDark}
        />
      ))}
    </div>
  );
};

// ─── Upcoming year preview ───────────────────────────────────────────────────
// This is a deliberate "coming soon" state, not a fake loading indicator.
const UpcomingYearPreview = ({ sectionKey, accent, isDark }) => {
  const isProjects = sectionKey === "projects";
  const heading = isProjects ? "New projects. New impact." : "More moments to remember.";
  const description = isProjects
    ? "Our 2027 project gallery is taking shape. Photos and highlights will appear here as new programmes are documented."
    : "We're looking ahead to the events of 2027. Return here as new photo collections become available.";

  return (
    <div className={`relative isolate overflow-hidden rounded-3xl border shadow-sm transition-colors duration-300 ${isDark ? "border-slate-700 bg-slate-800" : "border-slate-200 bg-white"}`}>
      <div
        className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full blur-3xl"
        style={{ backgroundColor: `${accent}12` }}
        aria-hidden="true"
      />
      <div className="relative flex flex-col items-start gap-8 px-6 py-10 sm:px-10 sm:py-14 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <span
            className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold tracking-wide"
            style={{ color: isDark ? "#D5E5FF" : accent, borderColor: `${accent}55`, backgroundColor: `${accent}${isDark ? "25" : "0C"}` }}
          >
            <FaRegClock aria-hidden="true" /> COMING IN 2027
          </span>
          <p className={`mt-5 text-xs font-semibold uppercase tracking-[0.22em] ${isDark ? "text-slate-400" : "text-slate-400"}`}>
            The next chapter
          </p>
          <h3 className={`mt-2 text-2xl font-bold tracking-tight sm:text-3xl ${isDark ? "text-white" : "text-slate-900"}`}>
            {heading}
          </h3>
          <p className={`mt-4 max-w-xl text-sm leading-7 sm:text-base ${isDark ? "text-slate-300" : "text-slate-600"}`}>
            {description}
          </p>
          <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold" style={{ color: isDark ? "#A5F3FC" : accent }}>
            Updates will be published here <FaArrowRight aria-hidden="true" />
          </div>
        </div>
        <div
          className="flex w-full shrink-0 flex-col items-center justify-center rounded-2xl border px-8 py-8 sm:w-56"
          style={{ borderColor: `${accent}45`, background: `linear-gradient(145deg, ${accent}${isDark ? "28" : "12"}, ${isDark ? "#0F172A" : "#ffffff"})` }}
          aria-label="2027 gallery coming soon"
        >
          <span className="text-5xl font-extrabold tracking-tighter" style={{ color: isDark ? "#E2E8F0" : accent }}>2027</span>
          <div className="my-4 h-px w-20" style={{ backgroundColor: `${accent}35` }} />
          <span className={`text-xs font-semibold uppercase tracking-widest ${isDark ? "text-slate-300" : "text-slate-500"}`}>Coming soon</span>
        </div>
      </div>
    </div>
  );
};

// ─── Main Section (Projects / Events) ────────────────────────────────────────
const MainSection = ({ sectionKey, sectionData, isDark }) => {
  const years = Object.keys(sectionData.years);
  const [activeYear, setActiveYear] = useState(years[0]);

  const accent = sectionKey === "projects" ? "#0D9488" : "#7C3AED";

  return (
    <section className="mb-16">
      {/* Section heading */}
      <div className="flex items-center gap-3 mb-6">
        <div className="text-2xl" style={{ color: accent }}>
          {sectionData.icon}
        </div>
        <h2 className="text-2xl font-bold tracking-tight" style={{ color: isDark ? "#F8FAFC" : "#111827" }}>
          {sectionData.label}
        </h2>
        <div
          className="flex-1 h-px ml-2"
          style={{ background: "linear-gradient(to right, " + accent + "40, transparent)" }}
        />
      </div>

      {/* Year tabs */}
      <div
        className="flex flex-wrap gap-2 mb-6 p-1 rounded-xl w-fit"
        style={{ background: isDark ? "#1E293B" : "#F3F4F6" }}
      >
        {years.map((y) => (
          <button
            key={y}
            onClick={() => setActiveYear(y)}
            className="px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200"
            style={
              activeYear === y
                ? { background: accent, color: "#fff", boxShadow: "0 2px 8px " + accent + "50" }
                : { background: "transparent", color: isDark ? "#CBD5E1" : "#6B7280" }
            }
          >
            <span className="inline-flex items-center gap-2">
              {y}
              {y === "2027" && (
                <span
                  className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                  style={activeYear === y
                    ? { backgroundColor: "rgba(255,255,255,0.2)", color: "#fff" }
                    : { backgroundColor: `${accent}${isDark ? "35" : "15"}`, color: isDark ? "#F1F5F9" : accent }}
                >
                  Soon
                </span>
              )}
            </span>
          </button>
        ))}
      </div>

      {/* Year content */}
      {activeYear === "2027" ? (
        <UpcomingYearPreview sectionKey={sectionKey} accent={accent} isDark={isDark} />
      ) : (
        <YearPanel
          key={activeYear}
          year={activeYear}
          categories={sectionData.years[activeYear]}
          accentColor={accent}
          isDark={isDark}
        />
      )}
    </section>
  );
};

// ─── Gallery page ─────────────────────────────────────────────────────────────
const Gallery = () => {
  const { isDark } = useTheme();

  return (
    <div className="min-h-screen transition-colors duration-300" style={{ background: isDark ? "#0B1220" : "#F9FAFB" }}>
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {/* Page title */}
        <div className="mb-12">
          <p
            className="text-xs font-semibold tracking-[0.2em] uppercase mb-2"
            style={{ color: isDark ? "#94A3B8" : "#9CA3AF" }}
          >
            IMHO UK Charity
          </p>
          <h1
            className="text-4xl font-extrabold tracking-tight"
            style={{ color: isDark ? "#F8FAFC" : "#0F172A" }}
          >
            Photo Gallery
          </h1>
          <p className="mt-2 text-base" style={{ color: isDark ? "#CBD5E1" : "#6B7280" }}>
            A visual record of our programmes and events.
          </p>
        </div>

        {/* Sections */}
        {Object.entries(GALLERY_DATA).map(([key, data]) => (
          <MainSection key={key} sectionKey={key} sectionData={data} isDark={isDark} />
        ))}
      </div>
    </div>
  );
};

export default Gallery;
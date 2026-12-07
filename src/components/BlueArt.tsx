"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId } from "react";

interface IconProps {
  className?: string;
}

export interface BlueBurstItem {
  id: number;
  xOffset: number;
  rotate: number;
  scale: number;
}

/** Hati vektor biru glossy modern */
export function BlueHeart({ className = "w-8 h-8" }: IconProps) {
  const gradId = useId();
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="55%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <path
        d="M32 56C32 56 8 40.5 8 23.2C8 14.8 14.6 8.5 22.5 8.5C27.2 8.5 30.3 10.9 32 14C33.7 10.9 36.8 8.5 41.5 8.5C49.4 8.5 56 14.8 56 23.2C56 40.5 32 56 32 56Z"
        fill={`url(#${gradId})`}
        stroke="#1E3A8A"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M17 22C17 17.8 20.3 15 24 15"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.78"
        fill="none"
      />
    </svg>
  );
}

/** Bola bumi vektor halus untuk scene DUNIAKU */
export function BlueEarth({ className = "w-28 h-28" }: IconProps) {
  const gradId = useId();
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={gradId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="55%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="52" fill={`url(#${gradId})`} stroke="#1E3A8A" strokeWidth="4" />
      {/* Benua hijau segar */}
      <path
        d="M25 46C31 35 45 30 53 38C58 43 52 54 44 58C35 62 21 56 25 46Z"
        fill="#4ADE80"
      />
      <path
        d="M66 30C78 27 92 36 93 48C94 59 83 65 73 61C63 57 56 34 66 30Z"
        fill="#22C55E"
      />
      <path
        d="M42 74C52 68 67 74 68 85C69 94 57 101 47 97C38 93 34 79 42 74Z"
        fill="#4ADE80"
      />
      {/* Awan lembut */}
      <rect x="44" y="23" width="28" height="9" rx="4.5" fill="#FFFFFF" opacity="0.88" />
      <rect x="19" y="65" width="24" height="8" rx="4" fill="#FFFFFF" opacity="0.82" />
      <rect x="68" y="76" width="28" height="9" rx="4.5" fill="#FFFFFF" opacity="0.85" />
      {/* Kilau */}
      <path
        d="M28 32C34 22 44 17 55 15"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.55"
        fill="none"
      />
    </svg>
  );
}

/** Planet Saturnus biru-ungu lembut untuk scene SEMESTAKU */
export function BluePlanet({ className = "w-24 h-20" }: IconProps) {
  const gradId = useId();
  return (
    <svg viewBox="0 0 120 90" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="30" y1="15" x2="90" y2="75" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93C5FD" />
          <stop offset="50%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#312E81" />
        </linearGradient>
      </defs>
      <ellipse
        cx="60"
        cy="47"
        rx="52"
        ry="15"
        transform="rotate(-16 60 47)"
        fill="none"
        stroke="#FDE047"
        strokeWidth="7"
        opacity="0.9"
      />
      <circle cx="60" cy="45" r="27" fill={`url(#${gradId})`} stroke="#E0E7FF" strokeWidth="2.5" />
      <path
        d="M14 60C30 67 86 49 106 34"
        fill="none"
        stroke="#FACC15"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="48" cy="34" r="5" fill="#FFFFFF" opacity="0.45" />
    </svg>
  );
}

/** Mahkota emas bulat dengan permata biru safir */
export function BlueCrown({ className = "w-16 h-12" }: IconProps) {
  return (
    <svg viewBox="0 0 80 60" className={className} aria-hidden="true">
      <path
        d="M10 46L6 18L24 30L40 10L56 30L74 18L70 46H10Z"
        fill="#FACC15"
        stroke="#B45309"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <rect x="10" y="46" width="60" height="8" rx="4" fill="#F59E0B" stroke="#B45309" strokeWidth="3" />
      <circle cx="40" cy="32" r="5.5" fill="#38BDF8" stroke="#1E3A8A" strokeWidth="2" />
      <circle cx="22" cy="36" r="4" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="2" />
      <circle cx="58" cy="36" r="4" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="2" />
    </svg>
  );
}

/** Kamera lucu biru untuk scene minta PAP */
export function BlueCamera({ className = "w-14 h-12" }: IconProps) {
  return (
    <svg viewBox="0 0 72 56" className={className} aria-hidden="true">
      <path
        d="M22 12L26 6H46L50 12H60C64.4 12 68 15.6 68 20V44C68 48.4 64.4 52 60 52H12C7.6 52 4 48.4 4 44V20C4 15.6 7.6 12 12 12H22Z"
        fill="#60A5FA"
        stroke="#1E3A8A"
        strokeWidth="3.5"
      />
      <circle cx="36" cy="32" r="12" fill="#0F2A5F" stroke="#DBEAFE" strokeWidth="3" />
      <circle cx="36" cy="32" r="6" fill="#38BDF8" />
      <circle cx="33" cy="29" r="2.2" fill="#FFFFFF" />
      <circle cx="57" cy="21" r="3.5" fill="#FEF08A" />
    </svg>
  );
}

/** Bintang kilau halus 4-arah */
export function BlueSparkle({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        d="M16 2C17.4 10.6 21.4 14.6 30 16C21.4 17.4 17.4 21.4 16 30C14.6 21.4 10.6 17.4 2 16C10.6 14.6 14.6 10.6 16 2Z"
        fill="#FACC15"
        stroke="#F59E0B"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Not musik biru */
export function BlueNote({ className = "w-7 h-7" }: IconProps) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <path
        d="M14 25V8L30 5V21"
        fill="none"
        stroke="#1D4ED8"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="26" r="5" fill="#38BDF8" stroke="#1D4ED8" strokeWidth="2.5" />
      <circle cx="26" cy="22" r="5" fill="#38BDF8" stroke="#1D4ED8" strokeWidth="2.5" />
    </svg>
  );
}

const AMBIENT_BLUE_HEARTS = [
  { id: 1, left: "5%", top: "10%", size: "w-7 h-7", delay: 0, duration: 3.0, repeatDelay: 0.4, driftX: 8 },
  { id: 2, left: "86%", top: "9%", size: "w-9 h-9", delay: 0.8, duration: 3.3, repeatDelay: 0.5, driftX: -8 },
  { id: 3, left: "11%", top: "30%", size: "w-6 h-6", delay: 1.5, duration: 2.8, repeatDelay: 0.5, driftX: 9 },
  { id: 4, left: "88%", top: "35%", size: "w-5 h-5", delay: 0.4, duration: 3.1, repeatDelay: 0.7, driftX: -7 },
  { id: 5, left: "7%", top: "53%", size: "w-6 h-6", delay: 1.1, duration: 3.0, repeatDelay: 0.4, driftX: 8 },
  { id: 6, left: "87%", top: "59%", size: "w-7 h-7", delay: 0.5, duration: 3.4, repeatDelay: 0.5, driftX: -8 },
  { id: 7, left: "12%", top: "76%", size: "w-7 h-7", delay: 1.8, duration: 3.1, repeatDelay: 0.6, driftX: 6 },
  { id: 8, left: "83%", top: "82%", size: "w-9 h-9", delay: 0.9, duration: 3.2, repeatDelay: 0.5, driftX: -7 },
  { id: 9, left: "44%", top: "14%", size: "w-5 h-5", delay: 2.0, duration: 2.7, repeatDelay: 0.9, driftX: 6 },
  { id: 10, left: "54%", top: "87%", size: "w-6 h-6", delay: 1.3, duration: 3.1, repeatDelay: 0.7, driftX: -6 },
];

export function BlueBackgroundDecor({
  bursts = [],
}: {
  bursts?: BlueBurstItem[];
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {/* Awan bokeh biru lembut */}
      <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#BAE6FD]/60 blur-3xl" />
      <div className="absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-[#93C5FD]/45 blur-3xl" />
      <div className="absolute -bottom-24 left-1/4 h-80 w-80 rounded-full bg-[#A5F3FC]/50 blur-3xl" />

      {/* Love biru keluar-masuk & hilang-timbul */}
      {AMBIENT_BLUE_HEARTS.map((item) => (
        <motion.div
          key={item.id}
          style={{ left: item.left, top: item.top }}
          initial={{ opacity: 0, scale: 0.25 }}
          animate={{
            opacity: [0, 0.9, 0.9, 0],
            scale: [0.25, 1.18, 0.95, 0.2],
            y: [18, -12, -26],
            x: [0, item.driftX, -item.driftX, 0],
            rotate: [-10, 10, -8],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            repeatDelay: item.repeatDelay,
            ease: "easeInOut",
          }}
          className="absolute"
        >
          <BlueHeart className={item.size} />
        </motion.div>
      ))}

      {/* Burst hati biru saat interaksi */}
      <AnimatePresence>
        {bursts.map((burst) => (
          <motion.div
            key={burst.id}
            initial={{
              opacity: 1,
              y: "64vh",
              x: `calc(50vw + ${burst.xOffset}px)`,
              scale: 0.5,
              rotate: 0,
            }}
            animate={{
              opacity: [1, 1, 0],
              y: "16vh",
              x: `calc(50vw + ${burst.xOffset * 1.7}px)`,
              scale: burst.scale,
              rotate: burst.rotate,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.25, ease: "easeOut" }}
            className="fixed left-0 top-0"
          >
            <BlueHeart className="w-8 h-8" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

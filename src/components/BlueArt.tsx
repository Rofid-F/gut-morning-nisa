"use client";

import { AnimatePresence, motion } from "framer-motion";

interface IconProps {
  className?: string;
}

export interface BlueBurstItem {
  id: number;
  xOffset: number;
  rotate: number;
  scale: number;
}

/** Hati doodle spidol tangan bertinta navy */
export function BlueHeart({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M32 55C32 55 9 39.5 9 23.5C9 15.5 15.2 9.5 22.8 9.5C27.2 9.5 30.2 12 32 15.2C33.8 12 36.8 9.5 41.2 9.5C48.8 9.5 55 15.5 55 23.5C55 39.5 32 55 32 55Z"
        fill="#3B82F6"
        stroke="#162447"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 22.5C17.5 18.5 20.5 16 24 16"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

/** Doodle bumi gambar tangan untuk scene DUNIAKU */
export function BlueEarth({ className = "w-28 h-28" }: IconProps) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <circle
        cx="60"
        cy="60"
        r="50"
        fill="#60A5FA"
        stroke="#162447"
        strokeWidth="4.5"
      />
      <path
        d="M25 48C30 36 44 31 52 38C57 43 52 55 43 59C35 63 22 57 25 48Z"
        fill="#4ADE80"
        stroke="#162447"
        strokeWidth="2.5"
      />
      <path
        d="M66 32C78 29 91 37 92 49C93 59 82 65 73 61C63 57 57 35 66 32Z"
        fill="#4ADE80"
        stroke="#162447"
        strokeWidth="2.5"
      />
      <path
        d="M43 74C52 69 66 75 67 85C68 94 56 100 47 96C39 92 35 79 43 74Z"
        fill="#4ADE80"
        stroke="#162447"
        strokeWidth="2.5"
      />
      <rect x="44" y="23" width="26" height="8" rx="4" fill="#FFFFFF" stroke="#162447" strokeWidth="2" />
      <rect x="68" y="75" width="24" height="8" rx="4" fill="#FFFFFF" stroke="#162447" strokeWidth="2" />
    </svg>
  );
}

/** Doodle planet Saturnus untuk scene SEMESTAKU */
export function BluePlanet({ className = "w-24 h-20" }: IconProps) {
  return (
    <svg viewBox="0 0 120 90" className={className} aria-hidden="true">
      <ellipse
        cx="60"
        cy="47"
        rx="50"
        ry="14"
        transform="rotate(-15 60 47)"
        fill="none"
        stroke="#FDE047"
        strokeWidth="7"
      />
      <circle
        cx="60"
        cy="45"
        r="26"
        fill="#60A5FA"
        stroke="#FFFFFF"
        strokeWidth="3"
      />
      <path
        d="M15 59C31 66 85 49 105 35"
        fill="none"
        stroke="#FACC15"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="49" cy="35" r="4.5" fill="#FFFFFF" opacity="0.7" />
    </svg>
  );
}

/** Doodle mahkota emas spidol tangan */
export function BlueCrown({ className = "w-16 h-12" }: IconProps) {
  return (
    <svg viewBox="0 0 80 60" className={className} aria-hidden="true">
      <path
        d="M10 46L6 18L24 30L40 10L56 30L74 18L70 46H10Z"
        fill="#FDE047"
        stroke="#162447"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect
        x="10"
        y="46"
        width="60"
        height="8"
        rx="3"
        fill="#FACC15"
        stroke="#162447"
        strokeWidth="3.5"
      />
      <circle cx="40" cy="33" r="5" fill="#3B82F6" stroke="#162447" strokeWidth="2.5" />
      <circle cx="22" cy="36" r="3.5" fill="#60A5FA" stroke="#162447" strokeWidth="2" />
      <circle cx="58" cy="36" r="3.5" fill="#60A5FA" stroke="#162447" strokeWidth="2" />
    </svg>
  );
}

/** Doodle kamera spidol biru */
export function BlueCamera({ className = "w-14 h-12" }: IconProps) {
  return (
    <svg viewBox="0 0 72 56" className={className} aria-hidden="true">
      <path
        d="M22 12L26 6H46L50 12H60C64.4 12 68 15.6 68 20V44C68 48.4 64.4 52 60 52H12C7.6 52 4 48.4 4 44V20C4 15.6 7.6 12 12 12H22Z"
        fill="#93C5FD"
        stroke="#162447"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle cx="36" cy="32" r="12" fill="#FFFFFF" stroke="#162447" strokeWidth="3.5" />
      <circle cx="36" cy="32" r="6" fill="#2563EB" />
      <circle cx="33" cy="29" r="2" fill="#FFFFFF" />
      <circle cx="57" cy="21" r="3.5" fill="#FDE047" stroke="#162447" strokeWidth="2" />
    </svg>
  );
}

/** Doodle bintang kilau spidol */
export function BlueSparkle({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        d="M16 2C17.4 10.6 21.4 14.6 30 16C21.4 17.4 17.4 21.4 16 30C14.6 21.4 10.6 17.4 2 16C10.6 14.6 14.6 10.6 16 2Z"
        fill="#FDE047"
        stroke="#162447"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Doodle not musik spidol biru */
export function BlueNote({ className = "w-7 h-7" }: IconProps) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <path
        d="M14 25V8L30 5V21"
        fill="none"
        stroke="#162447"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="26" r="5" fill="#60A5FA" stroke="#162447" strokeWidth="3" />
      <circle cx="26" cy="22" r="5" fill="#60A5FA" stroke="#162447" strokeWidth="3" />
    </svg>
  );
}

const AMBIENT_BLUE_HEARTS = [
  { id: 1, left: "5%", top: "10%", size: "w-7 h-7", delay: 0, duration: 3.0, repeatDelay: 0.4, driftX: 7 },
  { id: 2, left: "86%", top: "9%", size: "w-8 h-8", delay: 0.8, duration: 3.3, repeatDelay: 0.5, driftX: -7 },
  { id: 3, left: "11%", top: "30%", size: "w-6 h-6", delay: 1.5, duration: 2.8, repeatDelay: 0.5, driftX: 8 },
  { id: 4, left: "88%", top: "35%", size: "w-5 h-5", delay: 0.4, duration: 3.1, repeatDelay: 0.7, driftX: -6 },
  { id: 5, left: "7%", top: "53%", size: "w-6 h-6", delay: 1.1, duration: 3.0, repeatDelay: 0.4, driftX: 7 },
  { id: 6, left: "87%", top: "59%", size: "w-7 h-7", delay: 0.5, duration: 3.4, repeatDelay: 0.5, driftX: -7 },
  { id: 7, left: "12%", top: "76%", size: "w-6 h-6", delay: 1.8, duration: 3.1, repeatDelay: 0.6, driftX: 5 },
  { id: 8, left: "83%", top: "82%", size: "w-8 h-8", delay: 0.9, duration: 3.2, repeatDelay: 0.5, driftX: -6 },
  { id: 9, left: "44%", top: "14%", size: "w-5 h-5", delay: 2.0, duration: 2.7, repeatDelay: 0.9, driftX: 5 },
  { id: 10, left: "54%", top: "87%", size: "w-6 h-6", delay: 1.3, duration: 3.1, repeatDelay: 0.7, driftX: -5 },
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
      {/* Love biru doodle keluar-masuk & hilang-timbul */}
      {AMBIENT_BLUE_HEARTS.map((item) => (
        <motion.div
          key={item.id}
          style={{ left: item.left, top: item.top }}
          initial={{ opacity: 0, scale: 0.25 }}
          animate={{
            opacity: [0, 0.88, 0.88, 0],
            scale: [0.25, 1.15, 0.95, 0.2],
            y: [16, -10, -24],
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
              x: `calc(50vw + ${burst.xOffset * 1.65}px)`,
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

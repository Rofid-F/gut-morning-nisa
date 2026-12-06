"use client";

import { AnimatePresence, motion } from "framer-motion";

interface PixelIconProps {
  className?: string;
}

export interface PixelBurstItem {
  id: number;
  xOffset: number;
  rotate: number;
  scale: number;
}

/** Hati pixel bergaya retro 16-bit seperti di mockup */
export function PixelHeart({ className = "w-8 h-8" }: PixelIconProps) {
  return (
    <svg
      viewBox="0 0 16 14"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Outline berry */}
      <path
        d="M2 1h4v1h1v1h2V2h1V1h4v1h1v4h-1v2h-1v1h-1v1h-1v1h-1v1H9v1H7v-1H6v-1H5v-1H4V9H3V8H2V6H1V2h1V1z"
        fill="#7A1942"
      />
      {/* Fill pink cerah */}
      <path
        d="M2 2h4v1h1v1h2V3h1V2h4v4h-1v2h-1v1h-1v1h-1v1H9v1H7v-1H6v-1H5V9H4V8H3V6H2V2z"
        fill="#FF4D8D"
      />
      {/* Shadow pink tua */}
      <path
        d="M13 3h1v3h-1v2h-1v1h-1v1h-1v1H9v1H7v-1H9v-1h1V9h1V8h1V6h1V3z"
        fill="#D9266B"
      />
      {/* Highlight putih */}
      <rect x="3" y="3" width="2" height="1" fill="#FFD6E7" />
      <rect x="3" y="4" width="1" height="2" fill="#FFD6E7" />
    </svg>
  );
}

/** Bumi pixel lucu untuk scene "DUNIAKU" */
export function PixelEarth({ className = "w-24 h-24" }: PixelIconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Outline biru gelap */}
      <path
        d="M5 1h6v1h2v1h1v2h1v6h-1v2h-1v1h-2v1H5v-1H3v-1H2v-2H1V5h1V3h1V2h2V1z"
        fill="#1E3A5F"
      />
      {/* Lautan biru cerah */}
      <path
        d="M5 2h6v1h2v2h1v6h-1v2h-2v1H5v-1H3v-2H2V5h1V3h2V2z"
        fill="#38BDF8"
      />
      {/* Benua hijau */}
      <path d="M4 3h3v2H6v2H4V6H3V4h1V3z" fill="#4ADE80" />
      <path d="M9 4h4v2h-1v2h-2V7H9V4z" fill="#22C55E" />
      <path d="M5 9h3v2H7v2H5v-1H4v-2h1V9z" fill="#4ADE80" />
      <path d="M10 10h3v2h-2v1h-1v-3z" fill="#22C55E" />
      {/* Awan pixel putih */}
      <rect x="6" y="3" width="3" height="1" fill="#FFFFFF" />
      <rect x="3" y="8" width="4" height="1" fill="#FFFFFF" />
      <rect x="9" y="9" width="3" height="1" fill="#FFFFFF" />
      {/* Highlight */}
      <rect x="4" y="3" width="1" height="1" fill="#BAE6FD" />
    </svg>
  );
}

/** Elemen semesta pixel: planet cincin, bulan & bintang untuk scene "SEMESTAKU" */
export function PixelPlanet({ className = "w-20 h-20" }: PixelIconProps) {
  return (
    <svg
      viewBox="0 0 20 16"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Bola planet ungu-pink */}
      <path
        d="M7 2h6v1h1v1h1v6h-1v1h-1v1H7v-1H6v-1H5V4h1V3h1V2z"
        fill="#A855F7"
      />
      <path d="M7 3h5v1h2v3H6V4h1V3z" fill="#C084FC" />
      <rect x="8" y="4" width="2" height="1" fill="#F3E8FF" />
      {/* Cincin Saturnus pixel */}
      <path
        d="M1 9h3V8h3v1h6V8h3V7h3v2h-2v1h-3v1H6v-1H3V9H1z"
        fill="#FDE047"
      />
      <rect x="4" y="10" width="12" height="1" fill="#F59E0B" />
    </svg>
  );
}

/** Mahkota emas pixel untuk scene "meeee ropidi paling ganteng..." */
export function PixelCrown({ className = "w-16 h-12" }: PixelIconProps) {
  return (
    <svg
      viewBox="0 0 18 12"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Outline */}
      <path
        d="M1 3h2v2h2V2h2v3h1V1h2v4h1V2h2v3h2V3h2v7H1V3z"
        fill="#7A1942"
      />
      {/* Emas */}
      <path
        d="M2 4h1v2h3V3h1v3h1V2h2v4h1V3h1v3h3V4h1v5H2V4z"
        fill="#FACC15"
      />
      <rect x="2" y="8" width="14" height="1" fill="#EAB308" />
      {/* Permata pink & biru */}
      <rect x="8" y="5" width="2" height="2" fill="#FF3B82" />
      <rect x="4" y="6" width="1" height="1" fill="#38BDF8" />
      <rect x="13" y="6" width="1" height="1" fill="#38BDF8" />
    </svg>
  );
}

/** Awan hujan sedih pixel untuk scene "aku sedih kalo gak ada kabar..." */
export function PixelRainCloud({ className = "w-20 h-16" }: PixelIconProps) {
  return (
    <svg
      viewBox="0 0 18 14"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path
        d="M5 1h6v1h2v1h2v2h1v3h-1v1H3V8H2V5h1V3h2V1z"
        fill="#475569"
      />
      <path d="M5 2h6v1h2v2h2v3H3V5h2V2z" fill="#94A3B8" />
      <rect x="5" y="3" width="5" height="2" fill="#CBD5E1" />
      {/* Tetesan air mata pixel */}
      <rect x="4" y="10" width="1" height="2" fill="#38BDF8" />
      <rect x="8" y="11" width="1" height="2" fill="#38BDF8" />
      <rect x="12" y="10" width="1" height="2" fill="#38BDF8" />
    </svg>
  );
}

/** Telepon retro pixel untuk scene "call me yaaaaaa cantikkkk" */
export function PixelPhone({ className = "w-14 h-14" }: PixelIconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path
        d="M3 2h4v4H5v4h2v4H3v-1H2v-2H1V5h1V3h1V2z"
        fill="#7A1942"
      />
      <path
        d="M3 3h3v2H4v6h2v2H3v-2H2V5h1V3z"
        fill="#FF4D8D"
      />
      {/* Sinyal dering */}
      <rect x="9" y="4" width="2" height="1" fill="#E03A76" />
      <rect x="11" y="5" width="1" height="2" fill="#E03A76" />
      <rect x="11" y="2" width="3" height="1" fill="#FF8BB7" />
      <rect x="14" y="3" width="1" height="4" fill="#FF8BB7" />
    </svg>
  );
}

/** Kamera pixel retro untuk scene PAP */
export function PixelCamera({ className = "w-14 h-12" }: PixelIconProps) {
  return (
    <svg
      viewBox="0 0 16 13"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path d="M5 1h6v2h4v9H1V3h4V1z" fill="#7A1942" />
      <path d="M6 2h4v2h4v7H2V4h4V2z" fill="#FF8BB7" />
      <rect x="11" y="5" width="2" height="1" fill="#FEF08A" />
      <rect x="6" y="5" width="4" height="4" fill="#3B0D22" />
      <rect x="7" y="6" width="2" height="2" fill="#38BDF8" />
      <rect x="7" y="6" width="1" height="1" fill="#FFFFFF" />
    </svg>
  );
}

/** Bintang kilau pixel 4-arah */
export function PixelSparkle({ className = "w-6 h-6" }: PixelIconProps) {
  return (
    <svg
      viewBox="0 0 9 9"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="4" y="0" width="1" height="9" fill="#FACC15" />
      <rect x="0" y="4" width="9" height="1" fill="#FACC15" />
      <rect x="3" y="3" width="3" height="3" fill="#FEF08A" />
      <rect x="4" y="4" width="1" height="1" fill="#FFFFFF" />
    </svg>
  );
}

/** Not musik pixel untuk finale lagu */
export function PixelNote({ className = "w-7 h-7" }: PixelIconProps) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path d="M5 1h6v2H7v6H5V1z" fill="#7A1942" />
      <rect x="2" y="7" width="4" height="3" fill="#E03A76" />
      <rect x="6" y="2" width="4" height="1" fill="#FF8BB7" />
    </svg>
  );
}

const AMBIENT_HEARTS = [
  { id: 1, left: "5%", top: "10%", size: "w-7 h-7", delay: 0, duration: 3.1, repeatDelay: 0.4, driftX: 6 },
  { id: 2, left: "86%", top: "8%", size: "w-9 h-9", delay: 0.9, duration: 3.4, repeatDelay: 0.6, driftX: -7 },
  { id: 3, left: "10%", top: "30%", size: "w-6 h-6", delay: 1.6, duration: 2.9, repeatDelay: 0.5, driftX: 8 },
  { id: 4, left: "89%", top: "34%", size: "w-5 h-5", delay: 0.3, duration: 3.2, repeatDelay: 0.7, driftX: -6 },
  { id: 5, left: "8%", top: "53%", size: "w-6 h-6", delay: 1.2, duration: 3.0, repeatDelay: 0.4, driftX: 7 },
  { id: 6, left: "87%", top: "58%", size: "w-7 h-7", delay: 0.6, duration: 3.5, repeatDelay: 0.5, driftX: -8 },
  { id: 7, left: "13%", top: "75%", size: "w-7 h-7", delay: 1.9, duration: 3.1, repeatDelay: 0.6, driftX: 5 },
  { id: 8, left: "83%", top: "82%", size: "w-10 h-10", delay: 0.8, duration: 3.3, repeatDelay: 0.5, driftX: -6 },
  { id: 9, left: "46%", top: "14%", size: "w-5 h-5", delay: 2.1, duration: 2.8, repeatDelay: 0.9, driftX: 5 },
  { id: 10, left: "52%", top: "88%", size: "w-6 h-6", delay: 1.4, duration: 3.2, repeatDelay: 0.7, driftX: -5 },
];

export function PixelBackgroundDecor({
  bursts = [],
}: {
  bursts?: PixelBurstItem[];
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {AMBIENT_HEARTS.map((item) => (
        <motion.div
          key={item.id}
          style={{ left: item.left, top: item.top }}
          initial={{ opacity: 0, scale: 0.25 }}
          animate={{
            opacity: [0, 0.95, 0.95, 0],
            scale: [0.25, 1.18, 0.95, 0.2],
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
          <PixelHeart className={item.size} />
        </motion.div>
      ))}

      <AnimatePresence>
        {bursts.map((burst) => (
          <motion.div
            key={burst.id}
            initial={{
              opacity: 1,
              y: "62vh",
              x: `calc(50vw + ${burst.xOffset}px)`,
              scale: 0.5,
              rotate: 0,
            }}
            animate={{
              opacity: [1, 1, 0],
              y: "18vh",
              x: `calc(50vw + ${burst.xOffset * 1.65}px)`,
              scale: burst.scale,
              rotate: burst.rotate,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.25, ease: "easeOut" }}
            className="fixed left-0 top-0"
          >
            <PixelHeart className="w-8 h-8" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

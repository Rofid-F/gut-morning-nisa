"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo } from "react";

export interface BurstHeart {
  id: number;
  xOffset: number;
  rotate: number;
  scale: number;
}

interface FloatingHeartsProps {
  bursts?: BurstHeart[];
}

const AMBIENT_PARTICLES = [
  { id: 1, left: "8%", delay: 0, duration: 11, size: 16, symbol: "❤", color: "#F28B92" },
  { id: 2, left: "18%", delay: 2.2, duration: 13, size: 13, symbol: "✦", color: "#F4A259" },
  { id: 3, left: "31%", delay: 4.5, duration: 12, size: 18, symbol: "❤", color: "#E8636A" },
  { id: 4, left: "48%", delay: 1.1, duration: 14, size: 14, symbol: "☀", color: "#F4A259" },
  { id: 5, left: "64%", delay: 3.4, duration: 10.5, size: 16, symbol: "❤", color: "#F59AA0" },
  { id: 6, left: "77%", delay: 5.0, duration: 13.5, size: 14, symbol: "✦", color: "#F4A259" },
  { id: 7, left: "89%", delay: 1.8, duration: 11.5, size: 17, symbol: "❤", color: "#E8636A" },
];

export default function FloatingHearts({ bursts = [] }: FloatingHeartsProps) {
  const particles = useMemo(() => AMBIENT_PARTICLES, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {/* Warm sunrise ambient blobs */}
      <div className="absolute -top-28 -left-24 h-80 w-80 rounded-full bg-[#FFE0CC]/65 blur-3xl" />
      <div className="absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-[#FFD6DC]/55 blur-3xl" />
      <div className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#FFE8B8]/45 blur-3xl" />

      {/* Slow drifting ambient symbols */}
      {particles.map((item) => (
        <motion.span
          key={item.id}
          initial={{ y: "105vh", opacity: 0 }}
          animate={{
            y: "-10vh",
            opacity: [0, 0.45, 0.45, 0],
            x: [0, 14, -12, 8],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            left: item.left,
            fontSize: item.size,
            color: item.color,
          }}
          className="absolute select-none"
        >
          {item.symbol}
        </motion.span>
      ))}

      {/* Interactive reaction heart bursts */}
      <AnimatePresence>
        {bursts.map((burst) => (
          <motion.span
            key={burst.id}
            initial={{
              opacity: 1,
              y: "78vh",
              x: `calc(50vw + ${burst.xOffset}px)`,
              scale: 0.5,
              rotate: 0,
            }}
            animate={{
              opacity: [1, 1, 0],
              y: "24vh",
              x: `calc(50vw + ${burst.xOffset * 1.6}px)`,
              scale: burst.scale,
              rotate: burst.rotate,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="fixed left-0 top-0 text-2xl select-none drop-shadow-sm"
          >
            ❤️
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}

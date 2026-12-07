"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { BlueHeart, BlueSparkle } from "@/components/BlueArt";

export type FaceAnimMode =
  | "jump"
  | "spin"
  | "wiggle"
  | "shock"
  | "float"
  | "party";

interface AnimatedRofidFaceProps {
  photos: string[];
  alt: string;
  mode?: FaceAnimMode;
  swapIntervalMs?: number;
  sizeClass?: string;
  orbitPhotos?: string[];
  onTapBoost?: () => void;
  priority?: boolean;
}

function getContinuousMotion(mode: FaceAnimMode) {
  switch (mode) {
    case "jump":
      return {
        animate: {
          y: [0, -24, 0, -14, 0],
          scaleY: [1, 1.07, 0.93, 1.04, 1],
          scaleX: [1, 0.94, 1.07, 0.97, 1],
          rotate: [0, -4, 4, -2, 0],
        },
        transition: { duration: 1.5, repeat: Infinity, ease: "easeInOut" as const },
      };
    case "spin":
      return {
        animate: {
          rotate: [0, 360],
          y: [0, -10, 0, -8, 0],
        },
        transition: {
          rotate: { duration: 4.2, repeat: Infinity, ease: "linear" as const },
          y: { duration: 1.6, repeat: Infinity, ease: "easeInOut" as const },
        },
      };
    case "shock":
      return {
        animate: {
          scale: [1, 1.09, 0.96, 1.06, 1],
          x: [0, -5, 5, -4, 4, 0],
          y: [0, -10, 0],
        },
        transition: {
          duration: 1.4,
          repeat: Infinity,
          repeatDelay: 0.6,
          ease: "easeInOut" as const,
        },
      };
    case "float":
      return {
        animate: {
          y: [0, -16, 4, -10, 0],
          rotate: [-5, 5, -3, 4, -5],
        },
        transition: { duration: 3.1, repeat: Infinity, ease: "easeInOut" as const },
      };
    case "party":
      return {
        animate: {
          y: [0, -22, 0, -16, 0],
          rotate: [-10, 10, -8, 12, -10],
          scale: [1, 1.08, 0.96, 1.06, 1],
        },
        transition: { duration: 1.4, repeat: Infinity, ease: "easeInOut" as const },
      };
    case "wiggle":
    default:
      return {
        animate: {
          rotate: [-8, 8, -6, 6, -8],
          y: [0, -10, 0],
        },
        transition: { duration: 1.9, repeat: Infinity, ease: "easeInOut" as const },
      };
  }
}

export default function AnimatedRofidFace({
  photos,
  alt,
  mode = "jump",
  swapIntervalMs = 1500,
  sizeClass = "w-64 h-72 sm:w-72 sm:h-80",
  orbitPhotos,
  onTapBoost,
  priority = false,
}: AnimatedRofidFaceProps) {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [tapSpinCount, setTapSpinCount] = useState(0);

  useEffect(() => {
    if (photos.length <= 1) return;
    const timer = window.setInterval(() => {
      setPhotoIdx((prev) => (prev + 1) % photos.length);
    }, swapIntervalMs);
    return () => window.clearInterval(timer);
  }, [photos.length, swapIntervalMs]);

  const activeSrc = photos[photoIdx % photos.length] || "/photos/2.png";
  const motionSpec = getContinuousMotion(mode);

  const handleFaceTap = () => {
    setTapSpinCount((c) => c + 1);
    if (photos.length > 1) {
      setPhotoIdx((prev) => (prev + 1) % photos.length);
    }
    onTapBoost?.();
  };

  return (
    <div className="relative flex items-center justify-center select-none">
      {/* Miniatur kloning wajah Rofid mutar-mutar & lompat di kiri-kanan */}
      {orbitPhotos && orbitPhotos[0] && (
        <motion.div
          animate={{
            y: [0, -18, 0],
            rotate: [0, 360],
            scale: [0.9, 1.08, 0.9],
          }}
          transition={{
            y: { duration: 1.6, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 3.4, repeat: Infinity, ease: "linear" },
            scale: { duration: 1.6, repeat: Infinity, ease: "easeInOut" },
          }}
          className="relative w-20 h-24 sm:w-24 sm:h-28 -mr-5 z-20 pointer-events-none"
        >
          <Image
            src={orbitPhotos[0]}
            alt="Mini Rofid kiri"
            fill
            unoptimized
            className="object-contain rofid-sticker"
          />
        </motion.div>
      )}

      {/* Wajah Utama Interaktif */}
      <motion.button
        type="button"
        onClick={handleFaceTap}
        aria-label={`${alt} (klik untuk salto!)`}
        animate={{ rotate: tapSpinCount * 360 }}
        whileTap={{ scale: 0.9 }}
        transition={{ type: "spring", stiffness: 220, damping: 16 }}
        className={`relative ${sizeClass} cursor-pointer focus:outline-none z-10`}
      >
        {/* Kilau & hati muncul-hilang di sekitar wajah */}
        <motion.div
          animate={{
            opacity: [0, 1, 1, 0],
            scale: [0.3, 1.2, 1, 0.3],
            y: [10, -10, -18],
          }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-2 top-6 z-20 pointer-events-none"
        >
          <BlueHeart className="w-7 h-7" />
        </motion.div>

        <motion.div
          animate={{
            opacity: [0, 1, 1, 0],
            scale: [0.4, 1.25, 0.9, 0.3],
            rotate: [0, 90, 180],
          }}
          transition={{
            duration: 2.4,
            delay: 0.9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-2 top-4 z-20 pointer-events-none"
        >
          <BlueSparkle className="w-6 h-6" />
        </motion.div>

        {/* Gerakan kontinu + ganti-ganti ekspresi */}
        <motion.div
          animate={motionSpec.animate}
          transition={motionSpec.transition}
          className="relative w-full h-full"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSrc}
              initial={{ opacity: 0, scale: 0.72, rotate: -14 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.75, rotate: 14 }}
              transition={{ type: "spring", stiffness: 320, damping: 18 }}
              className="relative w-full h-full"
            >
              <Image
                src={activeSrc}
                alt={alt}
                fill
                unoptimized
                priority={priority}
                className="object-contain object-bottom rofid-sticker"
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </motion.button>

      {orbitPhotos && orbitPhotos[1] && (
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [360, 0],
            scale: [0.9, 1.1, 0.9],
          }}
          transition={{
            y: { duration: 1.8, delay: 0.4, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 3.8, repeat: Infinity, ease: "linear" },
            scale: { duration: 1.8, delay: 0.4, repeat: Infinity, ease: "easeInOut" },
          }}
          className="relative w-20 h-24 sm:w-24 sm:h-28 -ml-5 z-20 pointer-events-none"
        >
          <Image
            src={orbitPhotos[1]}
            alt="Mini Rofid kanan"
            fill
            unoptimized
            className="object-contain rofid-sticker"
          />
        </motion.div>
      )}
    </div>
  );
}

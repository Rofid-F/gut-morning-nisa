"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useRef, useState } from "react";
import {
  PixelBackgroundDecor,
  type PixelBurstItem,
} from "@/components/PixelArt";
import PixelLoveScroll from "@/components/PixelLoveScroll";
import PixelQuizGate from "@/components/PixelQuizGate";

type MainStage = "quiz" | "story";

export default function MorningExperience() {
  const [stage, setStage] = useState<MainStage>("quiz");
  const [bursts, setBursts] = useState<PixelBurstItem[]>([]);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [musicBlocked, setMusicBlocked] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const burstCounter = useRef(0);
  const hasAutoPlayedFinale = useRef(false);

  const triggerHeartBurst = useCallback(() => {
    const newBursts: PixelBurstItem[] = Array.from({ length: 6 }, (_, i) => {
      burstCounter.current += 1;
      const spread = (i - 2.5) * 34;
      return {
        id: burstCounter.current,
        xOffset: spread + (i % 2 === 0 ? 10 : -10),
        rotate: (i - 2.5) * 14,
        scale: 0.9 + (i % 3) * 0.25,
      };
    });

    setBursts((prev) => [...prev.slice(-18), ...newBursts]);
    window.setTimeout(() => {
      const ids = new Set(newBursts.map((b) => b.id));
      setBursts((prev) => prev.filter((item) => !ids.has(item.id)));
    }, 1350);
  }, []);

  const handleUserInteract = useCallback(() => {
    if (audioRef.current && audioRef.current.readyState === 0) {
      audioRef.current.load();
    }
  }, []);

  const playMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      await audio.play();
      setIsPlayingMusic(true);
      setMusicBlocked(false);
    } catch {
      setIsPlayingMusic(false);
      setMusicBlocked(true);
    }
  }, []);

  const handleToggleMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      setIsPlayingMusic(false);
    } else {
      await playMusic();
    }
  }, [playMusic]);

  const handleReachFinale = useCallback(() => {
    if (hasAutoPlayedFinale.current) return;
    hasAutoPlayedFinale.current = true;
    playMusic();
  }, [playMusic]);

  const handleUnlockStory = useCallback(() => {
    setStage("story");
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const handleReplayAll = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setIsPlayingMusic(false);
    setMusicBlocked(false);
    hasAutoPlayedFinale.current = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden">
      <PixelBackgroundDecor bursts={bursts} />

      <audio
        ref={audioRef}
        src="/audio/until-i-found-you.mp3"
        loop
        preload="auto"
        onPlay={() => setIsPlayingMusic(true)}
        onPause={() => setIsPlayingMusic(false)}
      />

      <AnimatePresence mode="wait">
        {stage === "quiz" ? (
          <motion.main
            key="stage-quiz"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <PixelQuizGate
              onUnlockStory={handleUnlockStory}
              onTriggerHeart={triggerHeartBurst}
              onUserInteract={handleUserInteract}
            />
          </motion.main>
        ) : (
          <motion.main
            key="stage-story"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <PixelLoveScroll
              isPlayingMusic={isPlayingMusic}
              musicBlocked={musicBlocked}
              onReachFinale={handleReachFinale}
              onToggleMusic={handleToggleMusic}
              onTriggerHeart={triggerHeartBurst}
              onReplayAll={handleReplayAll}
            />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}

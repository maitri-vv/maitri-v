import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue } from "framer-motion";
import { Shell } from "@/components/Layout";
import { site } from "@/config/site";
import { MapPin, Search, RotateCw, Eye } from "lucide-react";
import { useVisitor } from "@/context/VisitorContext";

const HEADLINE_TITLES = [
  "Full-Stack Developer",
  "AI Product Designer",
  "Generative AI Builder",
  "3D Web Experience Creator",
];

export function Hero({ onOpenPalette }: { onOpenPalette?: () => void }) {
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [imgIndex, setImgIndex] = useState(0);
  const bannerRef = useRef<HTMLDivElement>(null);

  const [coverIndex, setCoverIndex] = useState(() => {
    const coverMedia = Array.isArray((site as any).coverMedia) && (site as any).coverMedia.length
      ? (site as any).coverMedia
      : [site.bannerImage];

    return Math.floor(Math.random() * coverMedia.length);
  });
  const { count, isLoading } = useVisitor();

  const coverMedia = Array.isArray((site as any).coverMedia) && (site as any).coverMedia.length
    ? (site as any).coverMedia
    : [site.bannerImage];

  const currentCover = coverMedia[coverIndex] ?? coverMedia[0];
  const isCoverVideo = typeof currentCover === "string" && /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(currentCover);
  const hasMultipleCovers = coverMedia.length > 1;

  // --- Pan-to-reveal logic: only enabled when the image is ACTUALLY wider
  // than the banner box once scaled to the box's height. We measure this
  // for real instead of guessing with CSS, so it works for any image size.
  const [naturalSize, setNaturalSize] = useState<{ w: number; h: number } | null>(null);
  const [canPan, setCanPan] = useState(false);

  // How far the banner is pre-shifted to the right on load/reload — a
  // MotionValue so it can be nudged imperatively (once) without fighting
  // the user's own drag afterward, and without re-triggering on every
  // unrelated re-render (e.g. the headline text rotating every few seconds).
  const bannerX = useMotionValue(0);
  const initialShiftAppliedRef = useRef(false);

  useEffect(() => {
    // reset whenever the cover source changes, so we don't briefly reuse
    // stale measurements from the previous image
    setNaturalSize(null);
    setCanPan(false);
    bannerX.set(0);
    initialShiftAppliedRef.current = false;
  }, [currentCover]);

  useEffect(() => {
    const recalc = () => {
      if (!bannerRef.current || !naturalSize) {
        setCanPan(false);
        return;
      }
      const containerW = bannerRef.current.clientWidth;
      const containerH = bannerRef.current.clientHeight;
      const scaledWidth = containerH * (naturalSize.w / naturalSize.h);
      const overflow = scaledWidth - containerW;
      const nowCanPan = overflow > 1;
      setCanPan(nowCanPan);

      // Only nudge the starting position once per image load — later
      // resize events shouldn't yank it back if the user already dragged.
      if (nowCanPan && !initialShiftAppliedRef.current) {
        bannerX.set(-(overflow * 0.02)); // start ~20% panned toward the right
        initialShiftAppliedRef.current = true;
      }
    };
    recalc();
    window.addEventListener("resize", recalc);
    return () => window.removeEventListener("resize", recalc);
  }, [naturalSize]);

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const { naturalWidth, naturalHeight } = e.currentTarget;
    if (naturalWidth && naturalHeight) setNaturalSize({ w: naturalWidth, h: naturalHeight });
  };

  const handleVideoLoaded = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const { videoWidth, videoHeight } = e.currentTarget;
    if (videoWidth && videoHeight) setNaturalSize({ w: videoWidth, h: videoHeight });
  };

  const dragEnabled = hasMultipleCovers || canPan;

  const handleNextImage = () => {
    const nextIndex = (imgIndex + 1) % site.profileImages.length;
    setImgIndex(nextIndex);
    window.dispatchEvent(new CustomEvent("profileImageChanged", { detail: nextIndex }));
  };

  const handleNextCover = (direction: 1 | -1 = 1) => {
    setCoverIndex((prev) => (prev + direction + coverMedia.length) % coverMedia.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % HEADLINE_TITLES.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Cover Banner */}
      <Shell className="px-2 pt-2 sm:px-3 sm:pt-3">
        <div
          ref={bannerRef}
          className="relative h-40 overflow-hidden rounded-xl bg-neutral-950 sm:h-52 border border-[var(--line)]"
        >
          <motion.div
            className={
              hasMultipleCovers || canPan
                ? "h-full w-max cursor-grab active:cursor-grabbing"
                : "h-full w-full"
            }
            style={!hasMultipleCovers ? { x: bannerX } : undefined}
            drag={dragEnabled ? "x" : false}
            dragConstraints={hasMultipleCovers ? { left: 0, right: 0 } : bannerRef}
            dragElastic={hasMultipleCovers ? 0.18 : 0.08}
            dragMomentum={dragEnabled && !hasMultipleCovers}
            onDragEnd={(_, info) => {
              if (hasMultipleCovers) {
                if (Math.abs(info.offset.x) < 70) return;
                handleNextCover(info.offset.x < 0 ? 1 : -1);
              }
            }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
          >
            {isCoverVideo ? (
              <video
                key={currentCover}
                src={currentCover}
                autoPlay
                muted
                loop
                playsInline
                draggable={false}
                onLoadedMetadata={handleVideoLoaded}
                className={
                  hasMultipleCovers || !canPan
                    ? "pointer-events-none h-full w-full select-none object-cover object-center"
                    : "pointer-events-none h-full w-auto max-w-none select-none"
                }
              />
            ) : (
              <img
                key={currentCover}
                src={currentCover}
                alt="Cover banner"
                loading="eager"
                decoding="async"
                draggable={false}
                onLoad={handleImageLoad}
                className={
                  hasMultipleCovers || !canPan
                    ? "pointer-events-none h-full w-full select-none object-cover object-center"
                    : "pointer-events-none h-full w-auto max-w-none select-none"
                }
              />
            )}
          </motion.div>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--bg)]/40 to-transparent" />
          <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.05)_0,rgba(255,255,255,0.05)_1px,transparent_1px,transparent_5px)]" />
          <div className="pointer-events-none absolute inset-0 [background-image:repeating-linear-gradient(90deg,rgba(0,0,0,0.12)_0,rgba(0,0,0,0.12)_1px,transparent_1px,transparent_28px)] opacity-30" />
        </div>
      </Shell>

      {/* Profile Avatar & Identity */}
      <Shell className="px-6 py-8 sm:px-8 sm:py-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="flex flex-col items-center text-center sm:flex-row sm:items-center sm:text-left gap-6 justify-between"
        >
          <div className="flex flex-col items-center text-center sm:flex-row sm:items-center sm:text-left gap-5">
            <div 
              onClick={handleNextImage}
              className="relative grid size-20 shrink-0 place-items-center overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--chip)] shadow-md group cursor-pointer select-none animate-fade-up"
              title="Click to change profile image"
            >
              {/* Main Avatar Image */}
              <img
                src={site.profileImages[imgIndex]}
                alt={site.name}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover pointer-events-none"
              />

              {/* CRT scanline overlay */}
              <div className="absolute inset-0 pointer-events-none rounded-xl overflow-hidden opacity-[0.18] group-hover:opacity-30 transition-opacity bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px]">
                <div className="absolute inset-0 h-1 bg-white/20 blur-[1px] animate-scanline" />
              </div>

              {/* Switch image icon */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNextImage();
                }}
                className="absolute right-1 top-1 rounded-full border border-[var(--line)] bg-[var(--chip)] p-1 text-[var(--muted)] transition-all hover:text-[var(--fg)] hover:scale-110 sm:opacity-100 opacity-0 group-hover:opacity-100 z-20 cursor-pointer shadow-sm"
                aria-label="Switch profile image"
              >
                <RotateCw size={10} strokeWidth={2} />
              </button>
            </div>
            <div>
              <h1 className="font-serif text-3xl sm:text-[38px] leading-none tracking-tight text-[var(--fg)] text-glitch">
                {site.name}
              </h1>
              <div className="h-[20px] overflow-hidden mt-1">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={headlineIndex}
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="font-mono text-[13px] text-[var(--muted)]"
                  >
                    {HEADLINE_TITLES[headlineIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
              <p className="mt-1 flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1 font-mono text-[11px] text-[var(--soft)]">
                <span className="flex items-center gap-1">
                  <MapPin size={12} className="shrink-0" /> {site.location}
                </span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Eye size={12} className="shrink-0" />
                  <span>{isLoading ? "..." : count?.toLocaleString()} views</span>
                </span>
              </p>
            </div>
          </div>

          {/* Quick Command Palette Keyboard Badge */}
          {onOpenPalette && (
            <button
              onClick={onOpenPalette}
              className="flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--chip)] px-3 py-1.5 font-mono text-[11px] text-[var(--muted)] hover:text-[var(--fg)] hover:border-[var(--soft)] transition-colors shadow-sm cursor-pointer"
              title="Open Command Palette (Ctrl+K)"
            >
              <Search size={14} />
              <span>⌘K</span>
            </button>
          )}
        </motion.div>
      </Shell>
    </>
  );
}
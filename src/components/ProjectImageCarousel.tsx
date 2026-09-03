"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ProjectImageCarouselProps = {
  images: string[];
  alt: string;
  className?: string;
};

function Carousel({
  images,
  alt,
  className,
}: ProjectImageCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => setMounted(true), []);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi],
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div className={cn("relative group", className)}>
      {/* Main carousel — clicking the image opens lightbox */}
      <div className="overflow-hidden rounded-lg" ref={emblaRef}>
        <div className="flex">
          {images.map((src, i) => (
            <div
              key={src}
              className="flex-none w-full min-w-0 relative cursor-zoom-in"
              onClick={() => {
                setSelectedIndex(i);
                setLightboxOpen(true);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  setSelectedIndex(i);
                  setLightboxOpen(true);
                }
              }}
              aria-label={`Open image ${i + 1} in lightbox`}
            >
              <div className="relative w-full aspect-[3/2]">
                <Image
                  src={src}
                  alt={`${alt} - ${i + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain"
                  priority={i === 0}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Arrow navigation */}
      {mounted && canScrollPrev && (
        <button
          onClick={(e) => { e.stopPropagation(); scrollPrev(); }}
          className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm border border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background z-10"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
      )}
      {mounted && canScrollNext && (
        <button
          onClick={(e) => { e.stopPropagation(); scrollNext(); }}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm border border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background z-10"
          aria-label="Next image"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      )}

      {/* Thumbnails */}
      {mounted && images.length > 1 && (
        <ThumbnailStrip
          images={images}
          alt={alt}
          selectedIndex={selectedIndex}
          onSelect={scrollTo}
        />
      )}

      {/* Dot indicators (mobile) */}
      {mounted && images.length > 1 && (
        <div className="flex justify-center gap-1.5 mt-3 md:hidden">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              className={cn(
                "w-2 h-2 rounded-full transition-colors",
                i === selectedIndex
                  ? "bg-primary"
                  : "bg-muted-foreground/30 hover:bg-muted-foreground/50",
              )}
              aria-label={`Go to image ${i + 1}`}
            />
          ))}
        </div>
      )}

      {/* Lightbox */}
      {mounted && (
        <Lightbox
          images={images}
          alt={alt}
          startIndex={selectedIndex}
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  );
}

/* ─── Thumbnail Strip ──────────────────────────────────── */

function ThumbnailStrip({
  images,
  alt,
  selectedIndex,
  onSelect,
}: {
  images: string[];
  alt: string;
  selectedIndex: number;
  onSelect: (index: number) => void;
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    containScroll: "keepSnaps",
    dragFree: true,
  });

  useEffect(() => {
    if (emblaApi) emblaApi.scrollTo(selectedIndex);
  }, [emblaApi, selectedIndex]);

  const onThumbClick = useCallback(
    (index: number) => {
      onSelect(index);
    },
    [onSelect],
  );

  return (
    <div className="mt-2 overflow-hidden" ref={emblaRef}>
      <div className="flex gap-2">
        {images.map((src, i) => (
          <button
            key={src}
            onClick={() => onThumbClick(i)}
            className={cn(
              "flex-none w-14 h-10 sm:w-16 sm:h-12 rounded-md overflow-hidden border-2 transition-colors",
              i === selectedIndex
                ? "border-primary"
                : "border-transparent opacity-60 hover:opacity-100",
            )}
            aria-label={`View image ${i + 1}`}
          >
            <Image
              src={src}
              alt={`${alt} thumbnail ${i + 1}`}
              width={64}
              height={48}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── Lightbox ─────────────────────────────────────────── */

function Lightbox({
  images,
  alt,
  startIndex,
  isOpen,
  onClose,
}: {
  images: string[];
  alt: string;
  startIndex: number;
  isOpen: boolean;
  onClose: () => void;
}) {
  const [currentIndex, setCurrentIndex] = useState(startIndex);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setCurrentIndex(startIndex);
    setZoomed(false);
  }, [startIndex]);

  const closeLightbox = useCallback(() => {
    onClose();
    setZoomed(false);
  }, [onClose]);

  const prev = useCallback(() => {
    setCurrentIndex((i) => (i - 1 + images.length) % images.length);
    setZoomed(false);
  }, [images.length]);

  const next = useCallback(() => {
    setCurrentIndex((i) => (i + 1) % images.length);
    setZoomed(false);
  }, [images.length]);

  const toggleZoom = useCallback(() => setZoomed((z) => !z), []);

  // Prevent body scroll when lightbox is open
  useEffect(() => {
    if (!isOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [isOpen]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === " ") {
        e.preventDefault();
        toggleZoom();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, closeLightbox, prev, next, toggleZoom]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/95 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Header bar */}
          <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 py-3 z-10">
            <span className="text-sm text-muted-foreground">
              {currentIndex + 1} / {images.length}
            </span>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleZoom}
                aria-label={zoomed ? "Zoom out" : "Zoom in"}
              >
                {zoomed ? (
                  <ZoomOut className="w-5 h-5" />
                ) : (
                  <ZoomIn className="w-5 h-5" />
                )}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={closeLightbox}
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Image area */}
          <div
            className="flex items-center justify-center w-full h-full overflow-auto"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeLightbox();
            }}
          >
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center p-4"
            >
              <motion.div
                className="relative"
                animate={{ scale: zoomed ? 2 : 1 }}
                transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                style={{ cursor: zoomed ? "zoom-out" : "zoom-in" }}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleZoom();
                }}
              >
                <Image
                  src={images[currentIndex]}
                  alt={`${alt} - ${currentIndex + 1}`}
                  width={1200}
                  height={800}
                  className="max-h-[80vh] w-auto object-contain rounded-lg"
                  draggable={false}
                />
              </motion.div>
            </motion.div>
          </div>

          {/* Navigation arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm border border-border flex items-center justify-center hover:bg-background transition-colors z-10"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm border border-border flex items-center justify-center hover:bg-background transition-colors z-10"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Scroll indicator for zoomed images */}
          {zoomed && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-muted-foreground bg-background/60 backdrop-blur-sm rounded-full px-3 py-1">
              Scroll to explore
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export { Carousel as ProjectImageCarousel };

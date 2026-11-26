"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PortfolioImageSource } from "@/data";

interface PortfolioCarouselProps {
  images: PortfolioImageSource[];
  title: string;
}

export const PortfolioCarousel = ({ images, title }: PortfolioCarouselProps) => {
  const slideCount = images.length;
  const canLoop = slideCount >= 3;
  const hasMultiple = slideCount > 1;

  const trackRef = useRef<HTMLDivElement>(null);
  const prevBtnRef = useRef<HTMLButtonElement>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);

  const pendingTargetRef = useRef<number | null>(null);
  const pendingReplayRef = useRef<"previous" | "next" | null>(null);
  const ignoreSettleAtScrollLeftRef = useRef<number | null>(null);
  const settledIndexRef = useRef<number>(0);
  const userInteractedRef = useRef<boolean>(false);
  const inDomOrderForMarkerRef = useRef<boolean>(false);
  const scrollEndTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [prevDisabled, setPrevDisabled] = useState<boolean>(!canLoop);
  const [nextDisabled, setNextDisabled] = useState<boolean>(false);

  const getSlides = useCallback((track: HTMLDivElement) => {
    return Array.from(track.children) as HTMLElement[];
  }, []);

  const getVisualSlides = useCallback(
    (track: HTMLDivElement) => {
      return getSlides(track).sort((a, b) => a.offsetLeft - b.offsetLeft);
    },
    [getSlides]
  );

  const getSlideCenterOffset = useCallback(
    (track: HTMLDivElement, slide: HTMLElement) => {
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const trackCenter = track.scrollLeft + track.clientWidth / 2;
      return slideCenter - trackCenter;
    },
    []
  );

  const getNearestSlideDomIndex = useCallback(
    (track: HTMLDivElement) => {
      const slides = getSlides(track);
      let nearestIndex = 0;
      let minDistance = Number.POSITIVE_INFINITY;

      for (const slide of slides) {
        const distance = Math.abs(getSlideCenterOffset(track, slide));
        if (distance < minDistance) {
          minDistance = distance;
          nearestIndex = Number(slide.dataset.slideIndex ?? 0);
        }
      }

      return nearestIndex;
    },
    [getSlideCenterOffset, getSlides]
  );

  const compensateAndReorder = useCallback(
    (
      track: HTMLDivElement,
      anchorIndex: number,
      mutateOrder: () => void,
      lockOverflow: boolean
    ) => {
      const slides = getSlides(track);
      const anchorSlide = slides[anchorIndex];
      if (!anchorSlide) return;

      const beforeLeft = anchorSlide.offsetLeft;
      track.dataset.reordering = "true";
      if (lockOverflow) {
        track.dataset.overflowLocked = "true";
      }

      mutateOrder();

      const afterLeft = anchorSlide.offsetLeft;
      const delta = afterLeft - beforeLeft;
      if (delta !== 0) {
        track.scrollLeft += delta;
      }

      delete track.dataset.reordering;

      if (lockOverflow) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            delete track.dataset.overflowLocked;
          });
        });
      }
    },
    [getSlides]
  );

  const scrollToSlideElement = useCallback(
    (track: HTMLDivElement, targetSlide: HTMLElement, targetDomIndex: number) => {
      pendingTargetRef.current = targetDomIndex;
      setActiveIndex(targetDomIndex);
      ignoreSettleAtScrollLeftRef.current = Math.round(track.scrollLeft);

      const delta = getSlideCenterOffset(track, targetSlide);
      track.scrollBy({ left: delta });
    },
    [getSlideCenterOffset]
  );

  const handleStep = useCallback(
    (direction: "previous" | "next") => {
      const track = trackRef.current;
      if (!track) return;

      userInteractedRef.current = true;

      if (inDomOrderForMarkerRef.current) {
        pendingReplayRef.current = direction;
        return;
      }

      const slides = getSlides(track);
      const baseIndex =
        pendingTargetRef.current ?? getNearestSlideDomIndex(track);
      const baseSlide = slides[baseIndex];
      if (!baseSlide) return;

      const visualSlides = getVisualSlides(track);
      const visualPos = visualSlides.indexOf(baseSlide);
      const nextVisualPos =
        direction === "next" ? visualPos + 1 : visualPos - 1;

      if (nextVisualPos < 0 || nextVisualPos >= visualSlides.length) return;

      const targetSlide = visualSlides[nextVisualPos];
      const targetDomIndex = Number(targetSlide.dataset.slideIndex ?? 0);
      scrollToSlideElement(track, targetSlide, targetDomIndex);
    },
    [
      getNearestSlideDomIndex,
      getSlides,
      getVisualSlides,
      scrollToSlideElement,
    ]
  );

  const handleMarkerClick = useCallback(
    (targetDomIndex: number) => {
      const track = trackRef.current;
      if (!track) return;

      userInteractedRef.current = true;
      const slides = getSlides(track);
      const targetSlide = slides[targetDomIndex];
      if (!targetSlide) return;

      const currentDomIndex =
        pendingTargetRef.current ?? getNearestSlideDomIndex(track);

      if (canLoop && targetDomIndex !== currentDomIndex) {
        inDomOrderForMarkerRef.current = true;
        compensateAndReorder(
          track,
          getNearestSlideDomIndex(track),
          () => {
            track.style.removeProperty("--current");
          },
          false
        );
      }

      scrollToSlideElement(track, targetSlide, targetDomIndex);
    },
    [
      canLoop,
      compensateAndReorder,
      getNearestSlideDomIndex,
      getSlides,
      scrollToSlideElement,
    ]
  );

  const handleSettle = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const settledDomIndex = getNearestSlideDomIndex(track);
    const currentScrollLeft = Math.round(track.scrollLeft);

    if (
      pendingTargetRef.current !== null &&
      ignoreSettleAtScrollLeftRef.current === currentScrollLeft &&
      settledDomIndex !== pendingTargetRef.current
    ) {
      return;
    }

    if (
      pendingTargetRef.current !== null &&
      settledDomIndex !== pendingTargetRef.current
    ) {
      return;
    }

    ignoreSettleAtScrollLeftRef.current = null;
    pendingTargetRef.current = null;
    setActiveIndex(settledDomIndex);

    if (canLoop) {
      const currentProp = track.style.getPropertyValue("--current");
      if (currentProp !== String(settledDomIndex)) {
        const skipOverflowLock =
          inDomOrderForMarkerRef.current && pendingReplayRef.current !== null;
        inDomOrderForMarkerRef.current = false;
        compensateAndReorder(
          track,
          settledDomIndex,
          () => {
            track.style.setProperty("--current", String(settledDomIndex));
          },
          !skipOverflowLock
        );
      } else {
        inDomOrderForMarkerRef.current = false;
      }
    } else if (hasMultiple) {
      const nextPrevDisabled = settledDomIndex === 0;
      const nextNextDisabled = settledDomIndex === slideCount - 1;

      if (nextPrevDisabled && document.activeElement === prevBtnRef.current) {
        nextBtnRef.current?.focus();
      } else if (
        nextNextDisabled &&
        document.activeElement === nextBtnRef.current
      ) {
        prevBtnRef.current?.focus();
      }

      setPrevDisabled(nextPrevDisabled);
      setNextDisabled(nextNextDisabled);
    }

    if (userInteractedRef.current && settledDomIndex !== settledIndexRef.current) {
      setStatusMessage(`Imagen ${settledDomIndex + 1} de ${slideCount}`);
    }
    settledIndexRef.current = settledDomIndex;

    if (pendingReplayRef.current) {
      const replayDirection = pendingReplayRef.current;
      pendingReplayRef.current = null;
      handleStep(replayDirection);
    }
  }, [
    canLoop,
    compensateAndReorder,
    getNearestSlideDomIndex,
    handleStep,
    hasMultiple,
    slideCount,
  ]);

  // Initial carousel sync & CSS sibling-count fallback
  useEffect(() => {
    const track = trackRef.current;
    if (!track || !hasMultiple) return;

    if (canLoop) {
      if (!CSS.supports("order: sibling-count()")) {
        track.style.setProperty("--children-count", String(slideCount));
      }
      compensateAndReorder(
        track,
        0,
        () => {
          track.style.setProperty("--current", "0");
        },
        false
      );
    } else {
      setPrevDisabled(true);
      setNextDisabled(slideCount <= 1);
    }
  }, [canLoop, compensateAndReorder, hasMultiple, slideCount]);

  // Scroll + settle listeners
  useEffect(() => {
    const track = trackRef.current;
    if (!track || !hasMultiple) return;

    const supportsScrollEnd = "onscrollend" in window;

    const onScroll = () => {
      if (pendingTargetRef.current === null) {
        if (rafRef.current !== null) {
          cancelAnimationFrame(rafRef.current);
        }
        rafRef.current = requestAnimationFrame(() => {
          const nearest = getNearestSlideDomIndex(track);
          setActiveIndex((prev) => (prev === nearest ? prev : nearest));
        });
      }

      if (!supportsScrollEnd) {
        if (scrollEndTimerRef.current !== null) {
          window.clearTimeout(scrollEndTimerRef.current);
        }
        scrollEndTimerRef.current = window.setTimeout(handleSettle, 120);
      }
    };

    const onDirectInteraction = () => {
      userInteractedRef.current = true;
      pendingTargetRef.current = null;
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("pointerdown", onDirectInteraction, { passive: true });
    track.addEventListener("touchstart", onDirectInteraction, { passive: true });
    track.addEventListener("wheel", onDirectInteraction, { passive: true });

    if (supportsScrollEnd) {
      track.addEventListener("scrollend", handleSettle);
    }

    return () => {
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("pointerdown", onDirectInteraction);
      track.removeEventListener("touchstart", onDirectInteraction);
      track.removeEventListener("wheel", onDirectInteraction);

      if (supportsScrollEnd) {
        track.removeEventListener("scrollend", handleSettle);
      }
      if (scrollEndTimerRef.current !== null) {
        window.clearTimeout(scrollEndTimerRef.current);
      }
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [getNearestSlideDomIndex, handleSettle, hasMultiple]);

  if (slideCount === 0) {
    return null;
  }

  if (!hasMultiple) {
    return (
      <Image
        src={images[0]}
        alt={title}
        width={600}
        height={400}
        className="w-full h-52 sm:h-64 object-cover transition-transform duration-500 group-hover:scale-105"
      />
    );
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={`Galería de ${title}`}
      className="relative"
    >
      {/* Previous / Next Controls placed before track in DOM order */}
      <div className="pointer-events-none absolute inset-y-0 inset-x-2 z-20 flex items-center justify-between">
        <button
          ref={prevBtnRef}
          type="button"
          aria-label="Imagen anterior"
          disabled={!canLoop && prevDisabled}
          onClick={() => handleStep("previous")}
          className="pointer-events-auto touch-manipulation w-8 h-8 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white border border-slate-600/70 backdrop-blur-md flex items-center justify-center shadow-md transition-all duration-200 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-tech-400 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronLeft size={16} />
        </button>
        <button
          ref={nextBtnRef}
          type="button"
          aria-label="Imagen siguiente"
          disabled={!canLoop && nextDisabled}
          onClick={() => handleStep("next")}
          className="pointer-events-auto touch-manipulation w-8 h-8 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white border border-slate-600/70 backdrop-blur-md flex items-center justify-center shadow-md transition-all duration-200 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-tech-400 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Native Scroll-Snap Track */}
      <div
        ref={trackRef}
        tabIndex={0}
        role="group"
        aria-label="Diapositivas"
        data-loop={canLoop ? "true" : "false"}
        className="portfolio-carousel-track focus-visible:outline focus-visible:outline-2 focus-visible:outline-tech-400"
      >
        {images.map((src, index) => (
          <div
            key={index}
            data-slide-index={index}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} de ${slideCount}`}
            className="w-full overflow-hidden"
          >
            <Image
              src={src}
              alt={`${title} - imagen ${index + 1}`}
              width={600}
              height={400}
              className="w-full h-52 sm:h-64 object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        ))}
      </div>

      {/* Live region for settled slide announcements */}
      <p className="sr-only" role="status" aria-live="polite">
        {statusMessage}
      </p>

      {/* Slide Markers */}
      <nav
        aria-label="Elegir imagen"
        className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-slate-950/65 backdrop-blur-md border border-slate-700/50"
      >
        {images.map((_, index) => {
          const isActive = activeIndex === index;
          return (
            <button
              key={index}
              type="button"
              aria-label={`Ir a la imagen ${index + 1}`}
              aria-current={isActive ? "true" : undefined}
              onClick={() => handleMarkerClick(index)}
              className="touch-manipulation w-6 h-6 flex items-center justify-center rounded-full cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-tech-400"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? "w-4 bg-tech-400 ring-1 ring-white/40"
                    : "w-1.5 bg-white/60 hover:bg-white"
                }`}
              />
            </button>
          );
        })}
      </nav>
    </div>
  );
};

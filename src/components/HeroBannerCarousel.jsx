// src/components/HeroBannerCarousel.jsx
// Komponen slideshow foto kegiatan sekolah untuk banner utama Dashboard User (Beranda).
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { IconChevronLeft, IconChevronRight } from './Icons';
import '../styles/heroCarousel.css';

const SWIPE_THRESHOLD_PX = 45;

const HeroBannerCarousel = ({
  slides = [],
  autoPlayInterval = 5000,
  children,
  ariaLabel = 'Galeri foto kegiatan RA Fithrah Insani',
}) => {
  const slideCount = slides.length;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [brokenSlides, setBrokenSlides] = useState({});
  const [isTabVisible, setIsTabVisible] = useState(true);

  const dragStartXRef = useRef(null);
  const viewportRef = useRef(null);

  // Jaga index tetap valid bila jumlah slide berubah
  useEffect(() => {
    if (slideCount > 0 && currentIndex >= slideCount) {
      setCurrentIndex(0);
    }
  }, [slideCount, currentIndex]);

  // Pause autoplay saat tab browser tidak aktif
  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  const goToSlide = useCallback(
    (index) => {
      if (slideCount <= 1) return;
      const wrapped = ((index % slideCount) + slideCount) % slideCount;
      setCurrentIndex(wrapped);
    },
    [slideCount]
  );

  const goToNext = useCallback(() => {
    goToSlide(currentIndex + 1);
  }, [currentIndex, goToSlide]);

  const goToPrev = useCallback(() => {
    goToSlide(currentIndex - 1);
  }, [currentIndex, goToSlide]);

  // Autoplay (berhenti sementara saat hover, focus, drag, atau tab disembunyikan)
  useEffect(() => {
    if (slideCount <= 1 || isPaused || isDragging || !isTabVisible) {
      return undefined;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slideCount);
    }, autoPlayInterval);

    return () => window.clearInterval(timer);
  }, [slideCount, isPaused, isDragging, isTabVisible, autoPlayInterval, currentIndex]);

  // Pointer drag / swipe (bekerja untuk sentuhan mobile & drag mouse desktop)
  const handlePointerDown = (e) => {
    if (slideCount <= 1) return;
    // Jangan mulai drag bila user mengklik tombol, link, atau dot di dalam banner
    if (e.target.closest('button, a')) return;

    dragStartXRef.current = e.clientX;
    setIsDragging(true);
    setDragOffsetPx(0);
    if (e.currentTarget.setPointerCapture) {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // abaikan jika pointer capture tidak didukung
      }
    }
  };

  const handlePointerMove = (e) => {
    if (!isDragging || dragStartXRef.current === null) return;
    const deltaX = e.clientX - dragStartXRef.current;
    setDragOffsetPx(deltaX);
  };

  const finishDrag = (e) => {
    if (!isDragging) return;
    const deltaX = dragOffsetPx;
    setIsDragging(false);
    setDragOffsetPx(0);
    dragStartXRef.current = null;

    if (e && e.currentTarget.releasePointerCapture) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // abaikan
      }
    }

    if (Math.abs(deltaX) >= SWIPE_THRESHOLD_PX) {
      if (deltaX < 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
  };

  const handleKeyDown = (e) => {
    if (slideCount <= 1) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToNext();
    }
  };

  const handleImageError = (slideKey) => {
    setBrokenSlides((prev) => ({ ...prev, [slideKey]: true }));
  };

  if (slideCount === 0) {
    return null;
  }

  const activeSlide = slides[currentIndex] || slides[0];
  const trackStyle = {
    transform:
      dragOffsetPx === 0
        ? `translate3d(-${currentIndex * 100}%, 0, 0)`
        : `translate3d(calc(-${currentIndex * 100}% + ${dragOffsetPx}px), 0, 0)`,
  };

  return (
    <div
      className="hero-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        if (isDragging) finishDrag();
      }}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsPaused(false);
        }
      }}
    >
      <div
        ref={viewportRef}
        className={`hero-carousel-viewport${isDragging ? ' is-dragging' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
      >
        <div
          className={`hero-carousel-track${isDragging ? ' is-dragging' : ''}`}
          style={trackStyle}
        >
          {slides.map((slide, idx) => {
            const slideKey = slide.id || `${idx}-${slide.src}`;
            const errorKey = slide.src || slideKey;
            const isBroken = Boolean(brokenSlides[errorKey]);
            return (
              <div
                key={slideKey}
                className={`hero-carousel-slide${idx === currentIndex ? ' is-active' : ''}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${idx + 1} dari ${slideCount}`}
                aria-hidden={idx !== currentIndex}
              >
                {isBroken ? (
                  <div className="hero-carousel-fallback">
                    <strong>Foto kegiatan belum tersedia</strong>
                    <span>Periksa path file di src/data/heroSlides.js</span>
                  </div>
                ) : (
                  <img
                    src={slide.src}
                    alt={slide.alt || `Foto kegiatan sekolah ${idx + 1}`}
                    className="hero-carousel-img"
                    style={{ objectPosition: slide.objectPosition || 'center center' }}
                    draggable={false}
                    loading="eager"
                    decoding="async"
                    onError={() => handleImageError(errorKey)}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Overlay gelap transparan agar teks tetap kontras tanpa menutupi keindahan foto */}
        <div className="hero-carousel-overlay" aria-hidden="true" />

        {/* Penanda sementara hanya pada slide placeholder */}
        {activeSlide.isPlaceholder && (
          <div className="hero-carousel-demo-tag">
            Placeholder Sementara ({currentIndex + 1}/{slideCount})
          </div>
        )}

        {/* Slot teks sambutan singkat & CTA */}
        {children && (
          <div className="hero-carousel-content">
            <div className="hero-carousel-text-box">{children}</div>
          </div>
        )}

        {/* Tombol panah kiri & kanan */}
        {slideCount > 1 && (
          <>
            <button
              type="button"
              className="hero-carousel-arrow hero-carousel-arrow-prev"
              onClick={goToPrev}
              aria-label="Foto sebelumnya"
            >
              <IconChevronLeft size={22} />
            </button>
            <button
              type="button"
              className="hero-carousel-arrow hero-carousel-arrow-next"
              onClick={goToNext}
              aria-label="Foto berikutnya"
            >
              <IconChevronRight size={22} />
            </button>
          </>
        )}

        {/* Indikator titik (dots) */}
        {slideCount > 1 && (
          <div className="hero-carousel-dots" role="tablist" aria-label="Pilih slide foto">
            {slides.map((slide, idx) => (
              <button
                key={slide.id || idx}
                type="button"
                role="tab"
                aria-selected={idx === currentIndex}
                aria-label={`Tampilkan slide ${idx + 1}`}
                className={`hero-carousel-dot${idx === currentIndex ? ' is-active' : ''}`}
                onClick={() => goToSlide(idx)}
              />
            ))}
          </div>
        )}

        {/* Caption singkat di sudut kanan bawah (tablet/desktop) */}
        {activeSlide.caption && (
          <div className="hero-carousel-caption" title={activeSlide.caption}>
            {activeSlide.caption}
          </div>
        )}
      </div>
    </div>
  );
};

export default HeroBannerCarousel;

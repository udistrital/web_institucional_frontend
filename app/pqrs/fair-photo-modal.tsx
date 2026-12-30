"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  type TouchEvent,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { getFairImageUrl, type FairEvent } from "./ferias-data";
import styles from "./fair-photo-modal.module.css";

export type FairModalSelection = {
  event: FairEvent;
  index: number;
};

type FairPhotoModalProps = {
  selection: FairModalSelection | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
};

const SWIPE_THRESHOLD = 40;

export default function FairPhotoModal({
  selection,
  onClose,
  onChangeIndex,
}: FairPhotoModalProps) {
  const reduceMotion = useReducedMotion();
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const isOpen = selection !== null;
  const totalImages = selection?.event.images.length ?? 0;
  const hasMultipleImages = totalImages > 1;
  const currentIndex = selection ? selection.index : 0;

  const goPrevious = useCallback(() => {
    if (!selection || selection.event.images.length <= 1) return;
    const total = selection.event.images.length;
    onChangeIndex((selection.index - 1 + total) % total);
  }, [onChangeIndex, selection]);

  const goNext = useCallback(() => {
    if (!selection || selection.event.images.length <= 1) return;
    const total = selection.event.images.length;
    onChangeIndex((selection.index + 1) % total);
  }, [onChangeIndex, selection]);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!selection) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowLeft" && hasMultipleImages) {
        event.preventDefault();
        goPrevious();
      } else if (event.key === "ArrowRight" && hasMultipleImages) {
        event.preventDefault();
        goNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrevious, hasMultipleImages, onClose, selection]);

  if (typeof document === "undefined") return null;

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (!hasMultipleImages || touchStartXRef.current === null) return;
    const endX = event.changedTouches[0]?.clientX;
    if (typeof endX !== "number") return;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) < SWIPE_THRESHOLD) return;
    if (deltaX < 0) {
      goNext();
    } else {
      goPrevious();
    }
  };

  const currentImage = selection?.event.images[currentIndex];

  return createPortal(
    <AnimatePresence>
      {selection && currentImage ? (
        <motion.div
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className={styles.modal}
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.97 }}
            transition={{ duration: reduceMotion ? 0 : 0.22 }}
            onClick={(event) => event.stopPropagation()}
          >
            <header className={styles.header}>
              <div className={styles.headerInfo}>
                <span className={styles.yearBadge}>{selection.event.year}</span>
                <h3 className={styles.title} id={titleId}>
                  {selection.event.title}
                </h3>
              </div>
              <div className={styles.headerActions}>
                {hasMultipleImages ? (
                  <span className={styles.counter} aria-live="polite">
                    {currentIndex + 1} / {totalImages}
                  </span>
                ) : null}
                <button
                  ref={closeButtonRef}
                  type="button"
                  className={styles.closeButton}
                  onClick={onClose}
                  aria-label="Cerrar vista ampliada"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>
            </header>

            <div
              className={styles.stage}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {hasMultipleImages ? (
                <button
                  type="button"
                  className={`${styles.navButton} ${styles.navPrev}`}
                  onClick={goPrevious}
                  aria-label="Fotografía anterior"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
              ) : null}

              <div className={styles.imageWrapper}>
                <Image
                  key={currentImage.path}
                  alt={currentImage.alt}
                  className={styles.image}
                  fill
                  sizes="(max-width: 768px) 96vw, 80vw"
                  src={getFairImageUrl(currentImage.path)}
                  unoptimized
                />
              </div>

              {hasMultipleImages ? (
                <button
                  type="button"
                  className={`${styles.navButton} ${styles.navNext}`}
                  onClick={goNext}
                  aria-label="Fotografía siguiente"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              ) : null}
            </div>

            {hasMultipleImages ? (
              <div
                className={styles.thumbnails}
                role="tablist"
                aria-label="Seleccionar fotografía de la actividad"
              >
                {selection.event.images.map((image, idx) => {
                  const isActive = idx === currentIndex;
                  return (
                    <button
                      key={image.path}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Ver fotografía ${idx + 1} de ${totalImages}`}
                      className={`${styles.thumbnailButton} ${
                        isActive ? styles.thumbnailActive : ""
                      }`}
                      onClick={() => onChangeIndex(idx)}
                    >
                      <Image
                        alt=""
                        className={styles.thumbnailImage}
                        fill
                        sizes="5rem"
                        src={getFairImageUrl(image.path)}
                        unoptimized
                      />
                    </button>
                  );
                })}
              </div>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

"use client";

import { useState } from "react";
import styles from "./accessibility-toolbar.module.css";

const MIN_FONT_SCALE = 0.8;
const MAX_FONT_SCALE = 1.5;
const FONT_SCALE_STEP = 0.1;

function FontIncreaseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path
        d="m3.5 19 5-14h3l5 14M5.5 14h9M19 5v6M16 8h6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FontDecreaseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path
        d="m3.5 19 5-14h3l5 14M5.5 14h9M16 8h6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ContrastIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 3a9 9 0 0 0 0 18V3Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function ResetIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 10a8 8 0 1 1 .8 5.5M4 4v6h6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function AccessibilityToolbar() {
  const [fontScale, setFontScale] = useState(1);
  const [highContrast, setHighContrast] = useState(false);
  const hasChanges = fontScale !== 1 || highContrast;

  function changeFontScale(amount: number) {
    const nextScale = Math.min(
      MAX_FONT_SCALE,
      Math.max(MIN_FONT_SCALE, Number((fontScale + amount).toFixed(1))),
    );

    document.documentElement.style.fontSize = `${nextScale * 100}%`;
    setFontScale(nextScale);
  }

  function toggleHighContrast() {
    const nextHighContrast = !highContrast;
    document.documentElement.dataset.highContrast = String(nextHighContrast);
    setHighContrast(nextHighContrast);
  }

  function resetSettings() {
    document.documentElement.style.removeProperty("font-size");
    delete document.documentElement.dataset.highContrast;
    setFontScale(1);
    setHighContrast(false);
  }

  return (
    <nav className={styles.toolbar} aria-label="Opciones de accesibilidad">
      <button
        type="button"
        className={styles.control}
        aria-label="Aumentar tamaño de letra"
        disabled={fontScale >= MAX_FONT_SCALE}
        onClick={() => changeFontScale(FONT_SCALE_STEP)}
      >
        <FontIncreaseIcon />
        <span className={styles.tooltip} aria-hidden="true">
          Aumentar letra
        </span>
      </button>
      <button
        type="button"
        className={styles.control}
        aria-label="Disminuir tamaño de letra"
        disabled={fontScale <= MIN_FONT_SCALE}
        onClick={() => changeFontScale(-FONT_SCALE_STEP)}
      >
        <FontDecreaseIcon />
        <span className={styles.tooltip} aria-hidden="true">
          Disminuir letra
        </span>
      </button>
      <button
        type="button"
        className={styles.control}
        aria-label="Alto contraste"
        aria-pressed={highContrast}
        onClick={toggleHighContrast}
      >
        <ContrastIcon />
        <span className={styles.tooltip} aria-hidden="true">
          Alto contraste
        </span>
      </button>
      {hasChanges && (
        <button
          type="button"
          className={styles.control}
          aria-label="Restablecer opciones de accesibilidad"
          onClick={resetSettings}
        >
          <ResetIcon />
          <span className={styles.tooltip} aria-hidden="true">
            Restablecer
          </span>
        </button>
      )}
    </nav>
  );
}

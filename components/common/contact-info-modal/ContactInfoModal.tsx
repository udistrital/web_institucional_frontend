"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import styles from "./contact-info-modal.module.css";

const TWO_COLUMN_QUERY = "(min-width: 701px) and (max-width: 1400px)";

type ContactInfoModalProps = {
  title: string;
  triggerLabel: string;
  triggerClassName?: string;
  children: ReactNode;
};

export default function ContactInfoModal({
  title,
  triggerLabel,
  triggerClassName,
  children,
}: ContactInfoModalProps) {
  const [abierto, setAbierto] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const className = [styles.trigger, triggerClassName].filter(Boolean).join(" ");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (abierto && !dialog.open) dialog.showModal();
    if (!abierto && dialog.open) dialog.close();
  }, [abierto]);

  useEffect(() => {
    const consulta = window.matchMedia(TWO_COLUMN_QUERY);
    const cerrarFueraDeDosColumnas = () => {
      if (!consulta.matches) setAbierto(false);
    };

    consulta.addEventListener("change", cerrarFueraDeDosColumnas);
    return () =>
      consulta.removeEventListener("change", cerrarFueraDeDosColumnas);
  }, []);

  useEffect(() => {
    if (!abierto) return;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflowAnterior;
    };
  }, [abierto]);

  function cerrar() {
    setAbierto(false);
  }

  return (
    <>
      <button
        className={className}
        onClick={() => {
          if (window.matchMedia(TWO_COLUMN_QUERY).matches) setAbierto(true);
        }}
        ref={triggerRef}
        type="button"
      >
        {triggerLabel}
      </button>
      <dialog
        aria-labelledby={titleId}
        aria-modal="true"
        className={styles.dialog}
        onClick={(event) => {
          if (event.target === event.currentTarget) cerrar();
        }}
        onClose={() => {
          setAbierto(false);
          if (window.matchMedia(TWO_COLUMN_QUERY).matches) {
            triggerRef.current?.focus();
          }
        }}
        ref={dialogRef}
      >
        <header className={styles.header}>
          <h2 id={titleId}>{title}</h2>
          <button
            aria-label={`Cerrar información de ${title}`}
            autoFocus
            className={styles.close}
            onClick={cerrar}
            type="button"
          >
            <svg
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </header>
        <div className={styles.content}>{children}</div>
      </dialog>
    </>
  );
}

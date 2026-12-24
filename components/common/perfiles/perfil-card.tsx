"use client";

import {
  useEffect,
  useId,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Integrante } from "@/services/integrantes";
import styles from "./perfiles.module.css";

export type VariantePerfil = "tarjeta" | "destacado";

function getIniciales(nombre: string) {
  const palabras = nombre.trim().split(/\s+/);
  const iniciales = palabras.slice(0, 2).map((palabra) => palabra.charAt(0));
  return iniciales.join("").toUpperCase() || "UD";
}

function toParrafos(texto: string) {
  return texto
    .split(/\r?\n/)
    .map((linea) => linea.trim())
    .filter(Boolean);
}

type PerfilCardProps = {
  perfil: Integrante;
  /**
   * `tarjeta`: tarjeta compacta; la trayectoria se abre en un modal.
   * `destacado`: bloque grande con la trayectoria visible junto a la foto.
   */
  variante?: VariantePerfil;
  /** Si es `false` no se muestra la trayectoria (ni el botón ni el texto). */
  mostrarTrayectoria?: boolean;
  /** Rótulo sobre el cargo en la variante `tarjeta`. */
  etiquetaPuesto?: string;
  /** Contenido adicional que forma parte de la tarjeta del perfil. */
  children?: ReactNode;
};

export default function PerfilCard({
  perfil,
  variante = "tarjeta",
  mostrarTrayectoria = true,
  etiquetaPuesto = "Cargo",
  children,
}: PerfilCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const titleId = useId();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const parrafos = perfil.descripcion ? toParrafos(perfil.descripcion) : [];
  const tieneBio = mostrarTrayectoria && parrafos.length > 0;
  const modalActivo = variante === "tarjeta" && tieneBio;

  // Bloquear scroll del body mientras la modal está abierta
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Cerrar con Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  if (variante === "destacado") {
    return (
      <article className={styles.destacado}>
        <div className={styles.destacadoImage}>
          {perfil.imageUrl ? (
            <Image
              src={perfil.imageUrl}
              alt={perfil.imageAlt}
              fill
              sizes="(max-width: 820px) 100vw, 22rem"
              className={styles.destacadoImageInner}
            />
          ) : (
            <span className={styles.destacadoFallback} aria-hidden="true">
              {getIniciales(perfil.nombre)}
            </span>
          )}
        </div>
        <div className={styles.destacadoBody}>
          {perfil.puesto && <p className={styles.destacadoRole}>{perfil.puesto}</p>}
          <h3 className={styles.destacadoName}>{perfil.nombre}</h3>
          {tieneBio &&
            parrafos.map((parrafo, index) => (
              <p key={index} className={styles.destacadoText}>
                {parrafo}
              </p>
            ))}
        </div>
      </article>
    );
  }

  const foto = perfil.imageUrl ? (
    <Image
      src={perfil.imageUrl}
      alt={perfil.imageAlt}
      fill
      sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw"
      className={styles.image}
    />
  ) : (
    <span className={styles.imageFallback} aria-hidden="true">
      {getIniciales(perfil.nombre)}
    </span>
  );

  return (
    <>
      <article className={styles.card}>
        <div className={styles.cardImage}>{foto}</div>

        <div className={styles.cardBody}>
          <h3>{perfil.nombre}</h3>
          {perfil.puesto && (
            <p className={styles.puesto}>
              <span>{etiquetaPuesto}</span>
              {perfil.puesto}
            </p>
          )}
          {children}

          {modalActivo && (
            <button
              type="button"
              className={styles.bioTrigger}
              onClick={() => setIsOpen(true)}
              aria-haspopup="dialog"
            >
              Ver trayectoria
              <span aria-hidden="true">→</span>
            </button>
          )}
        </div>
      </article>

      {modalActivo &&
        mounted &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <motion.div
                className={styles.overlay}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
                onClick={() => setIsOpen(false)}
              >
                <motion.div
                  className={styles.modal}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.25 }}
                  onClick={(event) => event.stopPropagation()}
                >
                  <button
                    type="button"
                    className={styles.modalClose}
                    onClick={() => setIsOpen(false)}
                    aria-label="Cerrar"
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

                  <header className={styles.modalHeader}>
                    <div className={styles.modalAvatar}>{foto}</div>
                    <div>
                      <h2 id={titleId} className={styles.modalName}>
                        {perfil.nombre}
                      </h2>
                      {perfil.puesto && (
                        <p className={styles.modalPuesto}>{perfil.puesto}</p>
                      )}
                    </div>
                  </header>

                  <div className={styles.modalBody}>
                    {parrafos.map((parrafo, index) => (
                      <p key={index}>{parrafo}</p>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}

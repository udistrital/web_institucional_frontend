"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Faculty } from "@/services/facultades";
import { getMapUrl } from "@/lib/maps";
import { FacultyContactDetails } from "../contacto";
import ContactInfoModal from "@/components/common/contact-info-modal/ContactInfoModal";
import styles from "../../page.module.css";

type TarjetaFacultadProps = {
  faculty: Faculty;
  /** Ruta local de la facultad; si es `null` no se muestra el enlace. */
  facultyHref: string | null;
  /** `true` si el panel de información de esta tarjeta es el abierto. */
  infoAbierta: boolean;
  /** Alterna el panel de información (acordeón en la vista apilada). */
  onToggleInfo: () => void;
};

/** Ícono de ubicación para el botón compacto "Cómo llegar" en celular. */
function IconoUbicacion() {
  return (
    <svg
      aria-hidden="true"
      className={styles.mapToggleIcon}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export default function TarjetaFacultad({
  faculty,
  facultyHref,
  infoAbierta,
  onToggleInfo,
}: TarjetaFacultadProps) {
  const { attributes } = faculty;
  const mapUrl = getMapUrl(attributes.field_direccion);
  const nombreFacultad = attributes.title || "la facultad";

  const [mapaAbierto, setMapaAbierto] = useState(false);
  const alternarMapa = () => setMapaAbierto((previo) => !previo);

  return (
    <article className={styles.card}>
      <div className={styles.mediaColumn}>
        <div className={styles.mediaFrame}>
          <div className={styles.cardImage}>
            {faculty.imageUrl ? (
              <Image
                src={faculty.imageUrl}
                alt={faculty.imageAlt}
                fill
                sizes="(max-width: 1400px) 100vw, 40vw"
                className={styles.image}
              />
            ) : (
              <span className={styles.imageFallback} aria-hidden="true">UD</span>
            )}
          </div>
          {/* El mapa se superpone sobre la imagen cuando está abierto, en todos
              los tamaños, sin cambiar el alto de la tarjeta. */}
          {mapUrl && mapaAbierto && (
            <div className={styles.mapBlock}>
              <iframe
                className={styles.map}
                src={mapUrl}
                title={`Mapa de ubicación de ${nombreFacultad}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          )}
          {/* Botón-ícono de celular: en una esquina, sobre la imagen. */}
          {mapUrl && (
            <button
              aria-expanded={mapaAbierto}
              aria-label={mapaAbierto ? "Ocultar mapa" : "Cómo llegar"}
              className={styles.mapToggleCompact}
              onClick={alternarMapa}
              type="button"
            >
              <IconoUbicacion />
            </button>
          )}
        </div>
      </div>

      <div className={styles.cardBody}>
        <h3>{attributes.title || "Facultad"}</h3>
        {attributes.field_nombre_decano && (
          <p className={styles.dean}>
            <span>Decanatura</span>
            {attributes.field_nombre_decano}
          </p>
        )}

        <div className={styles.desktopInfo}>
          <FacultyContactDetails
            attributes={attributes}
            className={styles.details}
          />
        </div>

        <details className={styles.infoPanel} open={infoAbierta}>
          <summary
            onClick={(event) => {
              // El acordeón controla el estado; se evita el toggle nativo para
              // no desincronizarlo.
              event.preventDefault();
              onToggleInfo();
            }}
          >
            Ver información de contacto
          </summary>
          <div className={styles.infoContent}>
            <FacultyContactDetails
              attributes={attributes}
              className={styles.details}
            />
          </div>
        </details>

        <ContactInfoModal
          title={`Información de contacto: ${nombreFacultad}`}
          triggerLabel="Ver información de contacto"
        >
          <FacultyContactDetails
            attributes={attributes}
            className={styles.details}
          />
        </ContactInfoModal>

        {facultyHref && (
          <Link className={styles.website} href={facultyHref}>
            Ir a la página de la facultad <span aria-hidden="true">↗</span>
          </Link>
        )}
      </div>
    </article>
  );
}

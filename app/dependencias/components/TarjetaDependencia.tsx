"use client";

import { useState } from "react";
import Image from "next/image";
import { getMapUrl } from "@/lib/maps";
import type { Dependencia } from "@/services/dependencias";
import InfoContactoDependencia from "./InfoContactoDependencia";
import styles from "../page.module.css";

type TarjetaDependenciaProps = {
  dependencia: Dependencia;
};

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

function iniciales(nombre: string): string {
  const palabras = nombre
    .replace(/[^\p{L}\s]/gu, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .filter(
      (palabra) =>
        !["de", "del", "la", "las", "el", "los", "y", "e"].includes(
          palabra.toLocaleLowerCase("es"),
        ),
    );

  return palabras
    .slice(0, 2)
    .map((palabra) => palabra.charAt(0).toLocaleUpperCase("es"))
    .join("");
}

export default function TarjetaDependencia({
  dependencia,
}: TarjetaDependenciaProps) {
  const mapUrl = getMapUrl(dependencia.direccion);
  const [mapaAbierto, setMapaAbierto] = useState(false);
  const [infoAbierta, setInfoAbierta] = useState(false);

  return (
    <article className={styles.card}>
      <div className={styles.mediaColumn}>
        <div className={styles.tags}>
          <span className={styles.tagSede}>{dependencia.sede}</span>
        </div>
        <div className={styles.mediaFrame}>
          <div className={styles.cardImage}>
            {dependencia.imageUrl ? (
              <Image
                src={dependencia.imageUrl}
                alt={dependencia.imageAlt}
                fill
                sizes="(max-width: 1400px) 100vw, 40vw"
                className={styles.image}
              />
            ) : (
              <span className={styles.imageFallback} aria-hidden="true">
                {iniciales(dependencia.nombre) || "UD"}
              </span>
            )}
          </div>
          {mapUrl && mapaAbierto && (
            <div className={styles.mapBlock}>
              <iframe
                className={styles.map}
                src={mapUrl}
                title={`Mapa de ubicación de ${dependencia.nombre}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          )}
          {mapUrl && (
            <button
              aria-expanded={mapaAbierto}
              aria-label={mapaAbierto ? "Ocultar mapa" : "Cómo llegar"}
              className={styles.mapToggleCompact}
              onClick={() => setMapaAbierto((actual) => !actual)}
              type="button"
            >
              <IconoUbicacion />
            </button>
          )}
        </div>
      </div>
      <div className={styles.cardBody}>
        <h3>{dependencia.nombre}</h3>
        {dependencia.responsable && (
          <p className={styles.dean}>
            <span>Responsable</span>
            {dependencia.responsable}
          </p>
        )}
        <InfoContactoDependencia
          abierto={infoAbierta}
          dependencia={dependencia}
          onToggle={() => setInfoAbierta((actual) => !actual)}
        />
        {dependencia.paginaWeb && (
          <a
            className={styles.website}
            href={dependencia.paginaWeb}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visitar sitio web <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { getMapUrl } from "@/lib/maps";
import type { Laboratorio } from "@/services/laboratorios";
import InfoContactoLaboratorio from "./InfoContactoLaboratorio";
import styles from "../page.module.css";

type TarjetaLaboratorioProps = {
  laboratorio: Laboratorio;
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

/** Iniciales del laboratorio para la imagen de respaldo. */
function iniciales(nombre: string) {
  const limpio = nombre.replace(/[^\p{L}\s]/gu, "").trim();
  const palabras = limpio.split(/\s+/).filter(Boolean);
  const relevantes = palabras.filter(
    (palabra) =>
      !["de", "del", "la", "las", "el", "los", "y", "e"].includes(
        palabra.toLocaleLowerCase("es"),
      ),
  );
  return relevantes
    .slice(0, 2)
    .map((palabra) => palabra.charAt(0).toUpperCase())
    .join("");
}

export default function TarjetaLaboratorio({
  laboratorio,
  infoAbierta,
  onToggleInfo,
}: TarjetaLaboratorioProps) {
  const mapUrl = getMapUrl(laboratorio.direccion);

  const [mapaAbierto, setMapaAbierto] = useState(false);
  const alternarMapa = () => setMapaAbierto((previo) => !previo);

  return (
    <article className={styles.card}>
      <div className={styles.mediaColumn}>
        <div className={styles.tags}>
          <span className={styles.tagSede}>{laboratorio.sede}</span>
          <span className={styles.tagArea}>{laboratorio.area}</span>
        </div>
        <div className={styles.mediaFrame}>
          <div className={styles.cardImage}>
            {laboratorio.imageUrl ? (
              <Image
                src={laboratorio.imageUrl}
                alt={laboratorio.imageAlt}
                fill
                sizes="(max-width: 1400px) 100vw, 40vw"
                className={styles.image}
              />
            ) : (
              <span className={styles.imageFallback} aria-hidden="true">
                {iniciales(laboratorio.nombre) || "UD"}
              </span>
            )}
          </div>
          {/* El mapa se superpone sobre la imagen cuando está abierto, en todos
              los tamaños, sin cambiar el alto de la tarjeta. */}
          {mapUrl && mapaAbierto && (
            <div className={styles.mapBlock}>
              <iframe
                className={styles.map}
                src={mapUrl}
                title={`Mapa de ubicación de ${laboratorio.nombre}`}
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
        <h3>{laboratorio.nombre}</h3>
        {laboratorio.responsable && (
          <p className={styles.dean}>
            <span>Responsable</span>
            {laboratorio.responsable}
          </p>
        )}
        <InfoContactoLaboratorio
          abierto={infoAbierta}
          laboratorio={laboratorio}
          onToggle={onToggleInfo}
        />
        {laboratorio.paginaWeb && (
          <a
            className={styles.website}
            href={laboratorio.paginaWeb}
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

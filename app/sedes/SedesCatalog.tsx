"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { normalizarBusqueda } from "@/lib/filtros";
import type { Sede } from "@/services/sedes";
import styles from "./page.module.css";

/** Ícono de ubicación para el botón compacto del mapa, sobre la imagen. */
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

export default function SedesCatalog({
  noDisponible,
  sedes,
}: {
  noDisponible: boolean;
  sedes: Sede[];
}) {
  const [busqueda, setBusqueda] = useState("");
  const [mapasAbiertos, setMapasAbiertos] = useState<Set<string>>(
    () => new Set(),
  );
  const sedesFiltradas = useMemo(() => {
    const consulta = normalizarBusqueda(busqueda);
    if (!consulta) return sedes;

    return sedes.filter((sede) =>
      normalizarBusqueda(
        `${sede.nombre} ${sede.direccion} ${sede.codigoPostal}`,
      ).includes(consulta),
    );
  }, [busqueda, sedes]);

  function alternarMapa(id: string) {
    setMapasAbiertos((mapasActuales) => {
      const nuevosMapas = new Set(mapasActuales);
      if (nuevosMapas.has(id)) nuevosMapas.delete(id);
      else nuevosMapas.add(id);
      return nuevosMapas;
    });
  }

  return (
    <div className={styles.catalog}>
      <header className={styles.sectionHeading}>
        <div className={styles.sectionHeadingMain}>
          <span aria-hidden="true" className={styles.sectionHeadingIcon}>
            <svg
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
          </span>
          <div>
            <p className={styles.sectionKicker}>Nuestros espacios universitarios</p>
            <h2>Conoce nuestras sedes</h2>
          </div>
        </div>
      </header>

      <div className={styles.searchPanel}>
        <label className={styles.searchLabel} htmlFor="buscar-sedes">
          Buscar una sede
        </label>
        <div className={styles.searchRow}>
          <input
            autoComplete="off"
            id="buscar-sedes"
            onChange={(event) => setBusqueda(event.target.value)}
            placeholder="Nombre, dirección o código postal"
            type="search"
            value={busqueda}
          />
          {busqueda && (
            <button
              className={styles.clearButton}
              onClick={() => setBusqueda("")}
              type="button"
            >
              Limpiar
            </button>
          )}
        </div>
      </div>

      {/* El contador va fuera del panel de filtro, encima del listado. */}
      <p aria-live="polite" className={styles.resultCount}>
        {sedesFiltradas.length}{" "}
        {sedesFiltradas.length === 1 ? "sede encontrada" : "sedes encontradas"}
      </p>

      {noDisponible ? (
        <div className={styles.emptyState} role="alert">
          <h3>Sedes no disponibles</h3>
          <p>
            No fue posible consultar las sedes en este momento. Intenta de
            nuevo más tarde.
          </p>
        </div>
      ) : sedesFiltradas.length ? (
        <ul className={styles.grid}>
          {sedesFiltradas.map((sede) => {
            const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(`${sede.direccion}, Colombia`)}&output=embed`;

            return (
              <li className={styles.card} key={sede.id}>
                <div className={styles.cardBody}>
                  <h3>{sede.nombre}</h3>
                  <dl className={styles.details}>
                    <div>
                      <dt>Dirección</dt>
                      <dd>{sede.direccion}</dd>
                    </div>
                    <div>
                      <dt>Código postal</dt>
                      <dd>{sede.codigoPostal}</dd>
                    </div>
                    <div>
                      <dt>Última actualización</dt>
                      <dd>{sede.ultimaActualizacion}</dd>
                    </div>
                  </dl>
                </div>
                <div className={styles.photoColumn}>
                  <div className={styles.mediaFrame}>
                    <div className={styles.cardImage}>
                      {sede.imageUrl ? (
                        <Image
                          alt={sede.imageAlt}
                          className={styles.image}
                          fill
                          loading="lazy"
                          sizes="(max-width: 720px) 100vw, 33vw"
                          src={sede.imageUrl}
                          unoptimized
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className={styles.imageFallback}
                        >
                          UD
                        </span>
                      )}
                    </div>
                    {/* El mapa se superpone sobre la imagen cuando está abierto,
                        sin cambiar el alto de la tarjeta. */}
                    {mapasAbiertos.has(sede.id) && (
                      <div className={styles.mapBlock}>
                        <iframe
                          className={styles.map}
                          id={`mapa-${sede.id}`}
                          src={mapUrl}
                          title={`Mapa de ubicación de ${sede.nombre}`}
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                        />
                      </div>
                    )}
                    {/* Botón-ícono en una esquina, sobre la imagen. */}
                    <button
                      aria-controls={`mapa-${sede.id}`}
                      aria-expanded={mapasAbiertos.has(sede.id)}
                      aria-label={
                        mapasAbiertos.has(sede.id)
                          ? "Ocultar mapa"
                          : "Ver mapa de ubicación"
                      }
                      className={styles.mapToggleCompact}
                      onClick={() => alternarMapa(sede.id)}
                      type="button"
                    >
                      <IconoUbicacion />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className={styles.emptyState}>
          <h3>No encontramos sedes</h3>
          <p>Prueba con otro nombre, dirección o código postal.</p>
          <button
            className={styles.clearButton}
            onClick={() => setBusqueda("")}
            type="button"
          >
            Ver todas las sedes
          </button>
        </div>
      )}
    </div>
  );
}

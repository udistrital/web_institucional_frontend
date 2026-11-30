"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { normalizarBusqueda } from "@/lib/filtros";
import type { Sede } from "@/services/sedes";
import styles from "./page.module.css";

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
        <p aria-live="polite" className={styles.resultCount}>
          {sedesFiltradas.length}{" "}
          {sedesFiltradas.length === 1 ? "sede encontrada" : "sedes encontradas"}
        </p>
      </div>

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
              <li className={styles.card} key={sede.nombre}>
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
                </div>
                <div className={styles.mapColumn}>
                  <button
                    aria-controls={`mapa-${sede.id}`}
                    aria-expanded={mapasAbiertos.has(sede.id)}
                    className={styles.mapToggle}
                    onClick={() => alternarMapa(sede.id)}
                    type="button"
                  >
                    {mapasAbiertos.has(sede.id)
                      ? "Ocultar mapa"
                      : "Ver mapa de ubicación"}
                  </button>
                  <iframe
                    className={`${styles.map} ${mapasAbiertos.has(sede.id) ? styles.mapVisible : ""}`}
                    id={`mapa-${sede.id}`}
                    src={mapUrl}
                    title={`Mapa de ubicación de ${sede.nombre}`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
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

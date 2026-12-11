"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { normalizarBusqueda } from "@/lib/filtros";
import type { Dependencia } from "@/services/dependencias";
import styles from "../page.module.css";

type CatalogoDependenciasProps = {
  dependencias: Dependencia[];
};

function crearOpcionesSede(dependencias: Dependencia[]): string[] {
  return Array.from(new Set(dependencias.map((dependencia) => dependencia.sede)))
    .sort((a, b) => a.localeCompare(b, "es"));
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

export default function CatalogoDependencias({
  dependencias,
}: CatalogoDependenciasProps) {
  const [sede, setSede] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const opcionesSede = useMemo(
    () => crearOpcionesSede(dependencias),
    [dependencias],
  );
  const termino = normalizarBusqueda(busqueda);
  const resultados = dependencias.filter((dependencia) => {
    if (sede && dependencia.sede !== sede) return false;
    if (!termino) return true;

    const texto = normalizarBusqueda(
      [
        dependencia.nombre,
        dependencia.responsable ?? "",
        dependencia.direccion ?? "",
        dependencia.correo ?? "",
        dependencia.telefono ?? "",
        dependencia.sede,
      ].join(" "),
    );
    return texto.includes(termino);
  });

  const limpiarFiltros = () => {
    setSede("");
    setBusqueda("");
  };

  return (
    <div className={styles.content}>
      <section aria-labelledby="filtros-dependencias-title" className={styles.filters}>
        <div className={styles.filtersHeading}>
          <div>
            <p className={styles.sectionKicker}>Directorio institucional</p>
            <h1 id="filtros-dependencias-title">Encuentra una dependencia</h1>
          </div>
          <button
            className={styles.clearFilters}
            disabled={!sede && !busqueda}
            onClick={limpiarFiltros}
            type="button"
          >
            Limpiar filtros
          </button>
        </div>

        <div className={styles.filtersGrid}>
          <label className={styles.filterField}>
            <span className={styles.filterLabel}>Sede</span>
            <select
              autoComplete="off"
              onChange={(event) => setSede(event.target.value)}
              value={sede}
            >
              <option value="">Todas las sedes</option>
              {opcionesSede.map((opcion) => (
                <option key={opcion} value={opcion}>
                  {opcion}
                </option>
              ))}
            </select>
          </label>

          <label className={`${styles.filterField} ${styles.searchField}`}>
            <span className={styles.filterLabel}>Buscar dependencia</span>
            <input
              autoComplete="off"
              onChange={(event) => setBusqueda(event.target.value)}
              placeholder="Nombre, responsable, dirección o correo"
              type="search"
              value={busqueda}
            />
          </label>
        </div>
      </section>

      <div className={styles.resultsHeading} aria-live="polite">
        <p className={styles.resultCount}>
          {resultados.length}{" "}
          {resultados.length === 1
            ? "dependencia encontrada"
            : "dependencias encontradas"}
        </p>
      </div>

      {resultados.length ? (
        <div className={styles.grid}>
          {resultados.map((dependencia) => (
            <article className={styles.card} key={dependencia.id}>
              <div className={styles.cardImage}>
                {dependencia.imageUrl ? (
                  <Image
                    alt={dependencia.imageAlt}
                    className={styles.image}
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    src={dependencia.imageUrl}
                  />
                ) : (
                  <span className={styles.imageFallback} aria-hidden="true">
                    {iniciales(dependencia.nombre) || "UD"}
                  </span>
                )}
              </div>
              <div className={styles.cardBody}>
                <span className={styles.tagSede}>{dependencia.sede}</span>
                <h2>{dependencia.nombre}</h2>
                {dependencia.responsable && (
                  <p className={styles.responsable}>
                    <span>Responsable</span>
                    {dependencia.responsable}
                  </p>
                )}
                <dl className={styles.details}>
                  {dependencia.direccion && (
                    <div>
                      <dt>Dirección</dt>
                      <dd>{dependencia.direccion}</dd>
                    </div>
                  )}
                  {dependencia.correo && (
                    <div>
                      <dt>Correo electrónico</dt>
                      <dd>
                        <a href={`mailto:${dependencia.correo}`}>
                          {dependencia.correo}
                        </a>
                      </dd>
                    </div>
                  )}
                  {dependencia.telefono && (
                    <div>
                      <dt>Teléfono / PBX</dt>
                      <dd>{dependencia.telefono}</dd>
                    </div>
                  )}
                  {dependencia.horario && (
                    <div>
                      <dt>Horario de atención</dt>
                      <dd>{dependencia.horario}</dd>
                    </div>
                  )}
                </dl>
                {dependencia.paginaWeb && (
                  <a
                    className={styles.website}
                    href={dependencia.paginaWeb}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Visitar sitio web <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <h2>Sin resultados</h2>
          <p>
            No encontramos dependencias con los filtros seleccionados. Ajusta la
            búsqueda o limpia los filtros para ver todo el listado.
          </p>
        </div>
      )}
    </div>
  );
}

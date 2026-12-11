"use client";

import { useMemo, useState } from "react";
import { normalizarBusqueda } from "@/lib/filtros";
import type { Dependencia } from "@/services/dependencias";
import TarjetaDependencia from "./TarjetaDependencia";
import styles from "../page.module.css";

type CatalogoDependenciasProps = {
  dependencias: Dependencia[];
};

function crearOpcionesSede(dependencias: Dependencia[]): string[] {
  return Array.from(new Set(dependencias.map((dependencia) => dependencia.sede)))
    .sort((a, b) => a.localeCompare(b, "es"));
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
            <TarjetaDependencia dependencia={dependencia} key={dependencia.id} />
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

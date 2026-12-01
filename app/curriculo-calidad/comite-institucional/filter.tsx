"use client";

import { useMemo, useSyncExternalStore } from "react";
import type {
  ComiteInstitucionalFile,
  ComiteInstitucionalTerm,
} from "@/services/comite-institucional-files";
import styles from "./page.module.css";

type Props = {
  files: ComiteInstitucionalFile[];
  terms: ComiteInstitucionalTerm[];
};

function formatDate(value: string | null) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? null
    : new Intl.DateTimeFormat("es-CO", { dateStyle: "long" }).format(date);
}

function MetaIcon({ type }: { type: "calendar" | "clock" | "file" }) {
  if (type === "file") {
    return <svg aria-hidden="true" className={styles.metaIcon} viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></svg>;
  }
  if (type === "clock") {
    return <svg aria-hidden="true" className={styles.metaIcon} viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
  }
  return <svg aria-hidden="true" className={styles.metaIcon} viewBox="0 0 24 24"><rect height="17" rx="2" width="18" x="3" y="4" /><path d="M8 2v4M16 2v4M3 9h18" /></svg>;
}

export default function ComiteInstitucionalFilter({
  files,
  terms,
}: Props) {
  const search = useSyncExternalStore(
    (onChange) => {
      window.addEventListener("popstate", onChange);
      return () => window.removeEventListener("popstate", onChange);
    },
    () => window.location.search,
    () => "",
  );
  const searchParams = useMemo(() => new URLSearchParams(search), [search]);
  const category = searchParams.get("tipo") ?? "";
  const year = searchParams.get("anio") ?? "";
  const selectedTerm = terms.find((term) => term.slug === category);
  const years = useMemo(
    () => [...new Set(files.map((file) => file.year))].sort((a, b) => b - a),
    [files],
  );
  const filtered = files.filter(
    (file) =>
      (!category || file.categorySlug === category) &&
      (!year || String(file.year) === year),
  );

  const updateFilter = (nextCategory: string, nextYear: string) => {
    const params = new URLSearchParams();
    if (nextCategory) params.set("tipo", nextCategory);
    if (nextYear) params.set("anio", nextYear);
    const query = params.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${query ? `?${query}` : ""}`);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  return (
    <div className={styles.catalog}>
      <header className={styles.catalogHeader}>
        <p className={styles.kicker}>Comité institucional</p>
        <h2 className={styles.catalogTitle}>
          {selectedTerm?.name ?? "Todos los documentos"}
        </h2>
        <p className={styles.catalogDescription}>
          Consulta las actas y documentos de las reuniones del Comité Institucional
          de Currículo y Calidad.
        </p>
      </header>
      <div className={styles.filters}>
        <div className={styles.filterHeader}>
          <p>Filtrar documentos</p>
          <span>Selecciona una categoría o un año</span>
        </div>
        <div className={styles.filterField}>
          <label className={styles.filterLabel} htmlFor="comite-category">Tipo de documento</label>
          <select
            className={styles.categorySelect}
            id="comite-category"
            value={category}
            onChange={(event) => updateFilter(event.target.value, year)}
          >
            <option value="">Todos los documentos</option>
            {terms.map((term) => <option key={term.id} value={term.slug}>{term.name}</option>)}
          </select>
        </div>
        <div className={styles.filterField}>
          <label className={styles.filterLabel} htmlFor="comite-year">Año</label>
          <select
            className={styles.yearSelect}
            id="comite-year"
            value={year}
            onChange={(event) => updateFilter(category, event.target.value)}
          >
            <option value="">Todos los años</option>
            {years.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
      </div>

      <div className={styles.results}>
        {filtered.length === 0 ? (
          <p className={styles.empty}>No hay documentos para los filtros seleccionados.</p>
        ) : filtered.map((file) => {
          const updatedAt = formatDate(file.updatedAt);
          return (
            <article className={styles.document} key={file.id}>
              <div>
                <p className={styles.documentCategory}>{file.categoryName}</p>
                <h2>{file.title}</h2>
                <div className={styles.metadata}>
                  {updatedAt ? <p className={styles.updatedAt}><MetaIcon type="clock" />Última actualización: {updatedAt}</p> : null}
                </div>
              </div>
              <a href={file.fileUrl} target="_blank" rel="noopener noreferrer" className={styles.openLink}>
                <MetaIcon type="file" /> Abrir documento <span aria-hidden="true">↗</span>
              </a>
            </article>
          );
        })}
      </div>
    </div>
  );
}

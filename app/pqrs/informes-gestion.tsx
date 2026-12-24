"use client";

import { useId, useMemo, useState } from "react";
import DocumentCard from "@/components/common/document-card/document-card";
import { normalizarBusqueda } from "@/lib/filtros";
import {
  REPORT_CATEGORIES,
  REPORT_DOCUMENTS,
  type ReportCategory,
} from "./informes-gestion-data";
import styles from "./informes-gestion.module.css";

const RECLAMOS_BASE_URL = "https://reclamos.udistrital.edu.co";
const PAGE_SIZE = 10;
const ALL_FILTER = "todos";

function getCategoryLabel(category: ReportCategory): string {
  return (
    REPORT_CATEGORIES.find((option) => option.id === category)?.label ?? category
  );
}

function getDocumentKind(path: string): "pdf" | "doc" | "pptx" | "enlace" {
  const normalizedPath = path.toLowerCase();
  if (normalizedPath.endsWith(".pdf")) return "pdf";
  if (normalizedPath.endsWith(".doc") || normalizedPath.endsWith(".docx")) {
    return "doc";
  }
  if (normalizedPath.endsWith(".pptx")) return "pptx";
  return "enlace";
}

export default function InformesGestion() {
  const searchId = useId();
  const categoryId = useId();
  const yearId = useId();
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(ALL_FILTER);
  const [selectedYear, setSelectedYear] = useState(ALL_FILTER);
  const [showAll, setShowAll] = useState(false);

  const years = useMemo(
    () =>
      Array.from(
        new Set(
          REPORT_DOCUMENTS.filter(
            (document) =>
              selectedCategory === ALL_FILTER ||
              document.category === selectedCategory,
          ).map((document) => document.year),
        ),
      ).sort((first, second) => {
        if (first === "Sin año") return 1;
        if (second === "Sin año") return -1;
        return Number(second) - Number(first);
      }),
    [selectedCategory],
  );

  const filteredDocuments = useMemo(() => {
    const searchTerms = normalizarBusqueda(query)
      .split(/\s+/)
      .filter(Boolean);

    return REPORT_DOCUMENTS.filter((document) => {
      if (
        selectedCategory !== ALL_FILTER &&
        document.category !== selectedCategory
      ) {
        return false;
      }
      if (selectedYear !== ALL_FILTER && document.year !== selectedYear) {
        return false;
      }

      const searchableText = normalizarBusqueda(
        [
          document.title,
          getCategoryLabel(document.category),
          document.year,
          document.updatedAt,
        ].join(" "),
      );
      return searchTerms.every((term) => searchableText.includes(term));
    });
  }, [query, selectedCategory, selectedYear]);

  const visibleDocuments = showAll
    ? filteredDocuments
    : filteredDocuments.slice(0, PAGE_SIZE);
  const hasFilters =
    query.trim() !== "" ||
    selectedCategory !== ALL_FILTER ||
    selectedYear !== ALL_FILTER;

  function clearFilters() {
    setQuery("");
    setSelectedCategory(ALL_FILTER);
    setSelectedYear(ALL_FILTER);
    setShowAll(false);
  }

  return (
    <div className={styles.reportLibrary}>
      <p className={styles.introduction}>
        Filtra por tipo de informe, año o palabras clave para encontrar y
        consultar los documentos publicados.
      </p>

      <div aria-label="Filtros de informes" className={styles.filterPanel}>
        <label className={`${styles.filterField} ${styles.searchField}`}>
          <span>Buscar informes</span>
          <input
            autoComplete="off"
            id={searchId}
            onChange={(event) => {
              setQuery(event.target.value);
              setShowAll(false);
            }}
            placeholder="Título, categoría, año o fecha"
            type="search"
            value={query}
          />
        </label>

        <label className={styles.filterField} htmlFor={categoryId}>
          <span>Tipo de informe</span>
          <select
            id={categoryId}
            onChange={(event) => {
              setSelectedCategory(event.target.value);
              setSelectedYear(ALL_FILTER);
              setShowAll(false);
            }}
            value={selectedCategory}
          >
            <option value={ALL_FILTER}>Todos los tipos</option>
            {REPORT_CATEGORIES.map((category) => (
              <option key={category.id} value={category.id}>
                {category.label}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.filterField} htmlFor={yearId}>
          <span>Año</span>
          <select
            id={yearId}
            onChange={(event) => {
              setSelectedYear(event.target.value);
              setShowAll(false);
            }}
            value={selectedYear}
          >
            <option value={ALL_FILTER}>Todos los años</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className={styles.resultsToolbar}>
        <p aria-live="polite" className={styles.resultsCount}>
          Mostrando {visibleDocuments.length} de {filteredDocuments.length}{" "}
          informes
          {filteredDocuments.length !== REPORT_DOCUMENTS.length
            ? ` (${REPORT_DOCUMENTS.length} en total)`
            : ""}
        </p>
        {hasFilters ? (
          <button
            className={styles.clearButton}
            onClick={clearFilters}
            type="button"
          >
            Limpiar filtros
          </button>
        ) : null}
      </div>

      {visibleDocuments.length > 0 ? (
        <ul className={styles.documentGrid}>
          {visibleDocuments.map((document, index) => {
            const key = `${document.category}-${document.year}-${document.path ?? document.title}-${index}`;
            const meta = `${getCategoryLabel(document.category)} · ${document.year} · Actualizado ${document.updatedAt}`;

            return (
              <li key={key}>
                {document.path ? (
                  <DocumentCard
                    href={`${RECLAMOS_BASE_URL}${document.path}`}
                    kind={getDocumentKind(document.path)}
                    label={document.title}
                    meta={meta}
                  />
                ) : (
                  <div className={styles.unavailableDocument}>
                    <span className={styles.unavailableTitle}>
                      {document.title}
                    </span>
                    <span className={styles.unavailableMeta}>
                      {meta} · Enlace no disponible
                    </span>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className={styles.emptyState}>
          No se encontraron informes que coincidan con los filtros.
        </p>
      )}

      {filteredDocuments.length > PAGE_SIZE ? (
        <button
          className={styles.loadMoreButton}
          onClick={() => setShowAll((current) => !current)}
          type="button"
        >
          {showAll ? "Mostrar menos" : `Mostrar todos (${filteredDocuments.length})`}
        </button>
      ) : null}
    </div>
  );
}

"use client";

import { useId, useMemo, useState } from "react";
import type { AnonymousResponse } from "./respuestas-anonimos";
import styles from "./page.module.css";

const INITIAL_VISIBLE_COUNT = 10;

function normalizeSearchText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export default function AnonymousResponsesTable({
  records,
}: {
  records: readonly AnonymousResponse[];
}) {
  const searchId = useId();
  const yearId = useId();
  const [query, setQuery] = useState("");
  const [selectedYear, setSelectedYear] = useState("todos");
  const [showAll, setShowAll] = useState(false);
  const years = useMemo(
    () =>
      Array.from(new Set(records.map((record) => record.date.slice(0, 4)))).sort(
        (first, second) => Number(second) - Number(first),
      ),
    [records],
  );
  const searchTerms = useMemo(
    () => normalizeSearchText(query).split(/\s+/).filter(Boolean),
    [query],
  );
  const filteredRecords = useMemo(
    () => records.filter((record) => {
      if (selectedYear !== "todos" && !record.date.startsWith(selectedYear)) {
        return false;
      }

      const searchableText = normalizeSearchText(
        [
          record.date,
          record.request,
          record.petitioner,
          record.responseLabel,
        ].join(" "),
      );
      return searchTerms.every((term) => searchableText.includes(term));
    }),
    [records, searchTerms, selectedYear],
  );
  const hasFilters = query.trim() !== "" || selectedYear !== "todos";
  const visibleRecords = showAll
    ? filteredRecords
    : filteredRecords.slice(0, INITIAL_VISIBLE_COUNT);

  function clearFilters() {
    setQuery("");
    setSelectedYear("todos");
    setShowAll(false);
  }

  return (
    <div className={styles.anonymousResponses}>
      <div
        aria-label="Filtros de respuestas anónimas"
        className={styles.anonymousResponsesFilters}
        role="search"
      >
        <div className={styles.anonymousResponsesSearch}>
          <label htmlFor={searchId}>Buscar respuestas</label>
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setShowAll(false);
            }}
            placeholder="Fecha, radicado o respuesta"
          />
        </div>
        <label className={styles.anonymousResponsesYear} htmlFor={yearId}>
          <span>Año</span>
          <select
            id={yearId}
            onChange={(event) => {
              setSelectedYear(event.target.value);
              setShowAll(false);
            }}
            value={selectedYear}
          >
            <option value="todos">Todos los años</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className={styles.anonymousResponsesToolbar}>
        <p className={styles.anonymousResponsesCount} aria-live="polite">
          Mostrando {visibleRecords.length} de {filteredRecords.length}{" "}
          respuestas
          {filteredRecords.length !== records.length
            ? ` (${records.length} en total)`
            : ""}
        </p>
        {hasFilters ? (
          <button
            className={styles.anonymousResponsesClear}
            onClick={clearFilters}
            type="button"
          >
            Limpiar filtros
          </button>
        ) : null}
      </div>
      {filteredRecords.length > 0 ? (
        <div
          className={styles.anonymousResponsesScroll}
          role="region"
          aria-label="Tabla de respuestas a peticiones anónimas"
          tabIndex={0}
        >
          <table
            aria-label="Respuestas anónimas"
            className={styles.anonymousResponsesTable}
            role="table"
          >
            <thead role="rowgroup">
              <tr role="row">
                <th scope="col" role="columnheader">
                  Fecha
                </th>
                <th scope="col" role="columnheader">
                  Solicitud
                </th>
                <th scope="col" role="columnheader">
                  Peticionario
                </th>
                <th scope="col" role="columnheader">
                  Respuesta (PDF)
                </th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {visibleRecords.map((record, index) => (
                <tr
                  key={`${record.date}-${record.request}-${index}`}
                  role="row"
                >
                  <td role="cell" data-label="Fecha">
                    <time dateTime={record.date}>{record.date}</time>
                  </td>
                  <td role="cell" data-label="Solicitud">
                    {record.request}
                  </td>
                  <td role="cell" data-label="Peticionario">
                    {record.petitioner}
                  </td>
                  <td role="cell" data-label="Respuesta (PDF)">
                    <a
                      href={record.responseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {record.responseLabel}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className={styles.anonymousResponsesEmpty}>
          No se encontraron respuestas que coincidan con la búsqueda.
        </p>
      )}
      {filteredRecords.length > INITIAL_VISIBLE_COUNT ? (
        <button
          className={styles.showAllButton}
          onClick={() => setShowAll((current) => !current)}
          type="button"
        >
          {showAll
            ? "Mostrar menos"
            : `Mostrar todas (${filteredRecords.length})`}
        </button>
      ) : null}
    </div>
  );
}

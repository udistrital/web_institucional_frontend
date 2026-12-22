"use client";

import { useId, useMemo, useState } from "react";
import type { AnonymousResponse } from "./respuestas-anonimos";
import styles from "./page.module.css";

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
  const [query, setQuery] = useState("");
  const normalizedQuery = normalizeSearchText(query.trim());
  const filteredRecords = useMemo(
    () =>
      normalizedQuery
        ? records.filter((record) =>
            normalizeSearchText(
              [
                record.date,
                record.request,
                record.petitioner,
                record.responseLabel,
              ].join(" "),
            ).includes(normalizedQuery),
          )
        : records,
    [normalizedQuery, records],
  );

  return (
    <div className={styles.anonymousResponses}>
      <div className={styles.anonymousResponsesToolbar}>
        <div className={styles.anonymousResponsesSearch}>
          <label htmlFor={searchId}>Buscar respuestas</label>
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Fecha, radicado o respuesta"
          />
        </div>
        <p className={styles.anonymousResponsesCount} aria-live="polite">
          Mostrando {filteredRecords.length} de {records.length} respuestas
        </p>
      </div>
      {filteredRecords.length > 0 ? (
        <div
          className={styles.anonymousResponsesScroll}
          role="region"
          aria-label="Tabla de respuestas a peticiones anónimas"
          tabIndex={0}
        >
          <table className={styles.anonymousResponsesTable} role="table">
            <caption>Respuestas publicadas a peticiones anónimas</caption>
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
              {filteredRecords.map((record, index) => (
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
    </div>
  );
}

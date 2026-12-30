"use client";

import { useId, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatearFechaCorta } from "@/lib/fechas";
import { normalizarBusqueda } from "@/lib/filtros";
import type { BoletinPqrs } from "@/services/boletines-pqrs";
import styles from "./boletines-pqrs.module.css";

const ALL_YEARS = "todos";

function BulletinIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
      <path d="M18 14h-8M15 18h-5M10 6h8v4h-8V6Z" />
    </svg>
  );
}

function extractEditionBadge(title: string): string {
  const match = title.match(/N\.°\s*\d+/i);
  return match ? `Edición ${match[0]}` : "Boletín informativo";
}

function BoletinEditorialCard({ boletin }: { boletin: BoletinPqrs }) {
  const editionBadge = extractEditionBadge(boletin.title);

  return (
    <article className={styles.card}>
      <Link
        href={boletin.href}
        className={styles.cardLink}
        aria-label={`Leer ${boletin.title}`}
      >
        {boletin.imageUrl ? (
          <div className={styles.cardImageFrame}>
            <Image
              alt={boletin.imageAlt}
              className={styles.cardImage}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              src={boletin.imageUrl}
              unoptimized
            />
          </div>
        ) : (
          <div className={styles.cardVisualCover}>
            <span className={styles.cardCoverIcon} aria-hidden="true">
              <BulletinIcon />
            </span>
            <div className={styles.cardCoverText}>
              <span className={styles.cardCoverEdition}>{editionBadge}</span>
              <span className={styles.cardCoverPeriod}>{boletin.period}</span>
            </div>
          </div>
        )}

        <div className={styles.cardBody}>
          {boletin.imageUrl ? (
            <div className={styles.cardMetaRow}>
              <span className={styles.periodBadge}>
                <BulletinIcon />
                {boletin.period}
              </span>
              <time className={styles.dateText} dateTime={boletin.publishedAt}>
                {formatearFechaCorta(boletin.publishedAt)}
              </time>
            </div>
          ) : null}

          <h4 className={styles.cardTitle}>{boletin.title}</h4>
          <p className={styles.cardSummary}>{boletin.summary}</p>

          <span className={styles.readMore} aria-hidden="true">
            Leer boletín
            <svg
              className={styles.readMoreArrow}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </span>
        </div>
      </Link>
    </article>
  );
}

export function LatestBoletinesGrid({
  bulletins,
}: {
  bulletins: readonly BoletinPqrs[];
}) {
  return (
    <ul className={styles.summaryGrid}>
      {bulletins.map((boletin) => (
        <li key={boletin.id}>
          <BoletinEditorialCard boletin={boletin} />
        </li>
      ))}
    </ul>
  );
}

export default function BoletinesPqrsCatalog({
  bulletins,
}: {
  bulletins: readonly BoletinPqrs[];
}) {
  const searchId = useId();
  const yearId = useId();
  const [query, setQuery] = useState("");
  const [selectedYear, setSelectedYear] = useState(ALL_YEARS);

  const years = useMemo(
    () =>
      Array.from(new Set(bulletins.map((item) => item.year))).sort(
        (first, second) => Number(second) - Number(first),
      ),
    [bulletins],
  );

  const filteredBulletins = useMemo(() => {
    const terms = normalizarBusqueda(query).split(/\s+/).filter(Boolean);

    return bulletins.filter((item) => {
      if (selectedYear !== ALL_YEARS && item.year !== selectedYear) {
        return false;
      }
      if (terms.length === 0) return true;

      const searchable = normalizarBusqueda(
        `${item.title} ${item.period} ${item.summary}`,
      );
      return terms.every((term) => searchable.includes(term));
    });
  }, [bulletins, query, selectedYear]);

  const hasFilters = query.trim() !== "" || selectedYear !== ALL_YEARS;

  const clearFilters = () => {
    setQuery("");
    setSelectedYear(ALL_YEARS);
  };

  return (
    <div className={styles.catalog}>
      <p className={styles.introduction}>
        Consulta las ediciones informativas de la Unidad de Quejas, Reclamos y
        Atención al Ciudadano con orientaciones, balances y novedades del
        servicio a la ciudadanía.
      </p>

      <div aria-label="Filtros de boletines" className={styles.filters}>
        <label className={styles.searchField} htmlFor={searchId}>
          <span>Buscar boletines</span>
          <input
            autoComplete="off"
            id={searchId}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Título, mes, tema o palabra clave"
            type="search"
            value={query}
          />
        </label>

        <label className={styles.yearField} htmlFor={yearId}>
          <span>Año</span>
          <select
            id={yearId}
            onChange={(event) => setSelectedYear(event.target.value)}
            value={selectedYear}
          >
            <option value={ALL_YEARS}>Todos los años</option>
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
          Mostrando {filteredBulletins.length} de {bulletins.length}{" "}
          {bulletins.length === 1 ? "boletín" : "boletines"}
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

      {filteredBulletins.length > 0 ? (
        <ul className={styles.catalogGrid}>
          {filteredBulletins.map((boletin) => (
            <li key={boletin.id}>
              <BoletinEditorialCard boletin={boletin} />
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.emptyState} role="status">
          No se encontraron boletines que coincidan con los criterios de
          búsqueda.
        </p>
      )}
    </div>
  );
}

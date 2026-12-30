"use client";

import { useId, useMemo, useState } from "react";
import Image from "next/image";
import { normalizarBusqueda } from "@/lib/filtros";
import FairPhotoModal, { type FairModalSelection } from "./fair-photo-modal";
import { FAIR_EVENTS, getFairImageUrl, type FairEvent } from "./ferias-data";
import styles from "./ferias-universitarias.module.css";

const PAGE_SIZE = 10;
const ALL_YEARS = "todos";

export function LatestFairsGrid({
  fairs,
}: {
  fairs: readonly FairEvent[];
}) {
  const [modalSelection, setModalSelection] =
    useState<FairModalSelection | null>(null);

  return (
    <>
      <ul className={styles.summaryGrid}>
        {fairs.map((fair) => {
          const coverImage = fair.images[0];
          const photoCount = fair.images.length;

          return (
            <li key={fair.id}>
              <article className={styles.summaryCard}>
                {coverImage ? (
                  <button
                    type="button"
                    className={styles.summaryPhotoButton}
                    onClick={() =>
                      setModalSelection({ event: fair, index: 0 })
                    }
                    aria-haspopup="dialog"
                    aria-label={
                      photoCount > 1
                        ? `Ampliar fotografías de ${fair.title} (${photoCount} fotos)`
                        : `Ampliar fotografía de ${fair.title}`
                    }
                  >
                    <Image
                      alt={coverImage.alt}
                      className={styles.summaryPhoto}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      src={getFairImageUrl(coverImage.path)}
                      unoptimized
                    />
                    {photoCount > 1 ? (
                      <span className={styles.photoCountBadge} aria-hidden="true">
                        {photoCount} fotos
                      </span>
                    ) : null}
                  </button>
                ) : null}
                <div className={styles.summaryBody}>
                  <span className={styles.yearBadge}>{fair.year}</span>
                  <h4 className={styles.summaryTitle}>{fair.title}</h4>
                  <p className={styles.summaryDescription}>
                    {fair.description}
                  </p>
                </div>
              </article>
            </li>
          );
        })}
      </ul>

      <FairPhotoModal
        selection={modalSelection}
        onClose={() => setModalSelection(null)}
        onChangeIndex={(nextIndex) =>
          setModalSelection((prev) =>
            prev ? { ...prev, index: nextIndex } : null,
          )
        }
      />
    </>
  );
}

export default function FeriasUniversitarias() {
  const searchId = useId();
  const yearId = useId();
  const [query, setQuery] = useState("");
  const [selectedYear, setSelectedYear] = useState(ALL_YEARS);
  const [showAll, setShowAll] = useState(false);
  const [modalSelection, setModalSelection] =
    useState<FairModalSelection | null>(null);

  const years = useMemo(
    () =>
      Array.from(new Set(FAIR_EVENTS.map((event) => event.year))).sort(
        (first, second) => Number(second) - Number(first),
      ),
    [],
  );

  const filteredEvents = useMemo(() => {
    const searchTerms = normalizarBusqueda(query)
      .split(/\s+/)
      .filter(Boolean);

    return FAIR_EVENTS.filter((event) => {
      if (selectedYear !== ALL_YEARS && event.year !== selectedYear) {
        return false;
      }

      const searchableText = normalizarBusqueda(
        `${event.title} ${event.description} ${event.year}`,
      );
      return searchTerms.every((term) => searchableText.includes(term));
    });
  }, [query, selectedYear]);

  const visibleEvents = showAll
    ? filteredEvents
    : filteredEvents.slice(0, PAGE_SIZE);
  const hasFilters = query.trim() !== "" || selectedYear !== ALL_YEARS;

  function clearFilters() {
    setQuery("");
    setSelectedYear(ALL_YEARS);
    setShowAll(false);
  }

  return (
    <div className={styles.fairs}>
      <p className={styles.introduction}>
        Conoce las ferias, charlas y visitas en las que la Universidad comparte
        su oferta académica y orienta a la comunidad.
      </p>

      <div aria-label="Filtros de actividades" className={styles.filters}>
        <label className={styles.searchField} htmlFor={searchId}>
          <span>Buscar actividades</span>
          <input
            autoComplete="off"
            id={searchId}
            onChange={(event) => {
              setQuery(event.target.value);
              setShowAll(false);
            }}
            placeholder="Nombre, institución, lugar o descripción"
            type="search"
            value={query}
          />
        </label>
        <label className={styles.yearField} htmlFor={yearId}>
          <span>Año</span>
          <select
            id={yearId}
            onChange={(event) => {
              setSelectedYear(event.target.value);
              setShowAll(false);
            }}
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
          Mostrando {visibleEvents.length} de {filteredEvents.length}{" "}
          {filteredEvents.length === 1 ? "actividad" : "actividades"}
          {filteredEvents.length !== FAIR_EVENTS.length
            ? ` (${FAIR_EVENTS.length} en total)`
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

      {visibleEvents.length > 0 ? (
        <ul className={styles.eventGrid}>
          {visibleEvents.map((event) => (
            <li key={event.id}>
              <article className={styles.eventCard}>
                <header className={styles.eventHeader}>
                  <span className={styles.yearBadge}>{event.year}</span>
                  <h4>{event.title}</h4>
                </header>
                <p className={styles.description}>{event.description}</p>
                <ul
                  aria-label={`Fotografías de ${event.title}`}
                  className={`${styles.gallery} ${
                    event.images.length === 1 ? styles.singleImage : ""
                  }`}
                >
                  {event.images.map((image, index) => {
                    const imageUrl = getFairImageUrl(image.path);

                    return (
                      <li key={image.path}>
                        <button
                          type="button"
                          className={styles.photoButton}
                          onClick={() =>
                            setModalSelection({ event, index })
                          }
                          aria-haspopup="dialog"
                          aria-label={`Ampliar fotografía ${index + 1} de ${event.images.length} de ${event.title}`}
                        >
                          <Image
                            alt={image.alt}
                            height={480}
                            src={imageUrl}
                            unoptimized
                            width={720}
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.emptyState}>
          No se encontraron actividades que coincidan con los filtros.
        </p>
      )}

      {filteredEvents.length > PAGE_SIZE ? (
        <button
          className={styles.loadMoreButton}
          onClick={() => setShowAll((current) => !current)}
          type="button"
        >
          {showAll ? "Mostrar menos" : `Mostrar todas (${filteredEvents.length})`}
        </button>
      ) : null}

      <FairPhotoModal
        selection={modalSelection}
        onClose={() => setModalSelection(null)}
        onChangeIndex={(nextIndex) =>
          setModalSelection((prev) =>
            prev ? { ...prev, index: nextIndex } : null,
          )
        }
      />
    </div>
  );
}

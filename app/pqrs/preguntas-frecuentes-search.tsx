"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { normalizarBusqueda } from "@/lib/filtros";
import styles from "./page.module.css";

type SearchResults = {
  total: number;
  visible: number;
};

const INITIAL_VISIBLE_COUNT = 10;

export default function PreguntasFrecuentesSearch({
  children,
}: {
  children: ReactNode;
}) {
  const searchId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [results, setResults] = useState<SearchResults | null>(null);

  const filterQuestions = useCallback((
    nextQuery: string,
    revealAll: boolean,
  ): SearchResults => {
    const questions = Array.from(
      listRef.current?.querySelectorAll("details") ?? [],
    );
    const normalizedQuery = normalizarBusqueda(nextQuery);
    let matched = 0;
    let visible = 0;

    questions.forEach((question) => {
      const matches =
        !normalizedQuery ||
        normalizarBusqueda(question.textContent ?? "").includes(
          normalizedQuery,
        );
      const shouldShow =
        matches && (revealAll || matched < INITIAL_VISIBLE_COUNT);
      question.hidden = !shouldShow;
      if (!shouldShow) question.open = false;
      if (matches) matched += 1;
      if (shouldShow) visible += 1;
    });

    return { total: matched, visible };
  }, []);

  useEffect(() => {
    filterQuestions(query, showAll);
  }, [filterQuestions, query, showAll]);

  return (
    <div className={styles.faqSection}>
      <div className={styles.faqToolbar}>
        <div className={styles.faqSearch}>
          <label htmlFor={searchId}>Buscar preguntas frecuentes</label>
          <input
            autoComplete="off"
            id={searchId}
            onChange={(event) => {
              const nextQuery = event.target.value;
              setResults(filterQuestions(nextQuery, false));
              setQuery(nextQuery);
              setShowAll(false);
            }}
            placeholder="Escribe una pregunta o un tema"
            type="search"
            value={query}
          />
        </div>
      </div>
      <div className={styles.faqResultsToolbar}>
        {results ? (
          <p aria-live="polite" className={styles.faqCount}>
            Mostrando {results.visible} de {results.total}{" "}
            {results.total === 1 ? "pregunta" : "preguntas"}
          </p>
        ) : (
          <p className={styles.faqCount}>Mostrando hasta 10 preguntas</p>
        )}
        {query ? (
          <button
            className={styles.faqClearButton}
            onClick={() => {
              setResults(filterQuestions("", false));
              setQuery("");
              setShowAll(false);
            }}
            type="button"
          >
            Limpiar búsqueda
          </button>
        ) : null}
      </div>
      <div className={styles.faqList} ref={listRef}>
        {children}
      </div>
      {results === null || results.total > INITIAL_VISIBLE_COUNT ? (
        <button
          className={styles.showAllButton}
          onClick={() => {
            const nextShowAll = !showAll;
            setResults(filterQuestions(query, nextShowAll));
            setShowAll(nextShowAll);
          }}
          type="button"
        >
          {results === null
            ? "Mostrar todas las preguntas"
            : showAll
              ? "Mostrar menos"
              : `Mostrar todas (${results.total})`}
        </button>
      ) : null}
      {results?.total === 0 ? (
        <p className={styles.faqEmpty}>
          No se encontraron preguntas que coincidan con la búsqueda.
        </p>
      ) : null}
    </div>
  );
}

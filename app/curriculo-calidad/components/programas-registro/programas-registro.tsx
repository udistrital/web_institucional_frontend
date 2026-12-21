"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { ProgramaAcademico } from "@/services/oferta-academica";
import styles from "./programas-registro.module.css";

// Orden de los niveles; los que no encajen van al final en orden alfabético.
const ORDEN_NIVEL = ["Pregrado", "Especialización", "Maestría", "Doctorado"];

type TipoProgramas = "registro" | "acreditacion";

function nivelDe(programa: ProgramaAcademico): string {
  return programa.nivelFiltro ?? programa.nivel ?? "Otros programas";
}

function ordenarNiveles(niveles: string[]): string[] {
  return niveles.sort((a, b) => {
    const ia = ORDEN_NIVEL.indexOf(a);
    const ib = ORDEN_NIVEL.indexOf(b);
    return (
      (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib) || a.localeCompare(b, "es")
    );
  });
}

type SimboloFiltro = "filtros" | "nivel" | "facultad" | "limpiar";

function IconoFiltro({ nombre }: { nombre: SimboloFiltro }) {
  const iconos = {
    filtros: (
      <>
        <line x1="4" x2="20" y1="6" y2="6" />
        <line x1="7" x2="17" y1="12" y2="12" />
        <line x1="10" x2="14" y1="18" y2="18" />
      </>
    ),
    nivel: (
      <>
        <path d="m2 10 10-5 10 5-10 5-10-5Z" />
        <path d="M6 12v5c3.5 2.5 8.5 2.5 12 0v-5" />
        <path d="M22 10v6" />
      </>
    ),
    facultad: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v11" />
        <path d="M19 9v11" />
        <path d="M3 21h18" />
        <path d="M9 12v5" />
        <path d="M15 12v5" />
      </>
    ),
    limpiar: (
      <>
        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className={styles.filterIcon}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {iconos[nombre]}
    </svg>
  );
}

export default function ProgramasRegistro({
  programas,
  noDisponible,
  tipo = "registro",
}: {
  programas: ProgramaAcademico[];
  noDisponible: boolean;
  tipo?: TipoProgramas;
}) {
  const esAcreditacion = tipo === "acreditacion";
  const prefijo = esAcreditacion ? "acreditacion" : "registro";
  const conDocumento = useMemo(
    () =>
      programas.filter((programa) =>
        esAcreditacion
          ? programa.acreditacionAltaCalidad && Boolean(programa.acreditacionPdfUrl)
          : Boolean(programa.registroCalificadoUrl),
      ),
    [esAcreditacion, programas],
  );

  const facultades = useMemo(
    () =>
      [...new Set(conDocumento.map((p) => p.facultad).filter((f): f is string => Boolean(f)))].sort(
        (a, b) => a.localeCompare(b, "es"),
      ),
    [conDocumento],
  );

  const niveles = useMemo(
    () => ordenarNiveles([...new Set(conDocumento.map(nivelDe))]),
    [conDocumento],
  );

  const [facultad, setFacultad] = useState("");
  const [nivel, setNivel] = useState("");

  const filtrados = conDocumento.filter(
    (p) => (!facultad || p.facultad === facultad) && (!nivel || nivelDe(p) === nivel),
  );

  if (noDisponible) {
    return (
      <p className={styles.vacio}>
        No fue posible consultar los programas en este momento.
      </p>
    );
  }
  if (!conDocumento.length) {
    return (
      <p className={styles.vacio}>
        {esAcreditacion
          ? "No hay programas con acreditación de alta calidad publicados."
          : "No hay programas con registro calificado publicados."}
      </p>
    );
  }

  // Agrupa los programas filtrados por nivel académico.
  const grupos = new Map<string, ProgramaAcademico[]>();
  for (const programa of filtrados) {
    const clave = nivelDe(programa);
    if (!grupos.has(clave)) grupos.set(clave, []);
    grupos.get(clave)!.push(programa);
  }
  const nivelesVisibles = ordenarNiveles([...grupos.keys()]);
  const tituloResumen = esAcreditacion
    ? "con acreditación de alta calidad"
    : "con registro calificado vigente";

  return (
    <div className={styles.wrap}>
      <section aria-labelledby={`filtros-${prefijo}-title`} className={styles.filters}>
        <div className={styles.filtersHeading}>
          <div className={styles.filtersTitleGroup}>
            <span aria-hidden="true" className={styles.filtersTitleIcon}>
              <IconoFiltro nombre="filtros" />
            </span>
            <div>
              <p className={styles.sectionKicker}>
                {esAcreditacion ? "Acreditación" : "Registro calificado"}
              </p>
              <h3 id={`filtros-${prefijo}-title`}>Filtrar programas</h3>
            </div>
          </div>
          <button
            className={styles.clearFilters}
            disabled={!facultad && !nivel}
            onClick={() => {
              setFacultad("");
              setNivel("");
            }}
            type="button"
          >
            <IconoFiltro nombre="limpiar" />
            Limpiar filtros
          </button>
        </div>

        <div className={styles.filtersGrid}>
          <label className={styles.filterField}>
            <span className={styles.filterLabel}>
              <IconoFiltro nombre="facultad" />
              Facultad
            </span>
            <select
              id={`${prefijo}-facultad`}
              value={facultad}
              onChange={(event) => setFacultad(event.target.value)}
            >
              <option value="">Todas las facultades</option>
              {facultades.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </label>

          <label className={styles.filterField}>
            <span className={styles.filterLabel}>
              <IconoFiltro nombre="nivel" />
              Nivel de formación
            </span>
            <select
              id={`${prefijo}-nivel`}
              value={nivel}
              onChange={(event) => setNivel(event.target.value)}
            >
              <option value="">Todos los niveles</option>
              {niveles.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      <p className={styles.resumen}>
        {filtrados.length} {filtrados.length === 1 ? "programa" : "programas"} {tituloResumen}.
      </p>

      {nivelesVisibles.length === 0 ? (
        <p className={styles.vacio}>
          No hay programas para los filtros seleccionados.
        </p>
      ) : (
        nivelesVisibles.map((clave) => {
          const lista = grupos.get(clave)!;
          return (
            <section className={styles.grupo} key={clave}>
              <h4 className={styles.nivel}>
                {clave} <span className={styles.conteo}>{lista.length}</span>
              </h4>
              <ul className={styles.lista}>
                {lista.map((programa) => {
                  const documentoUrl = esAcreditacion
                    ? programa.acreditacionPdfUrl
                    : programa.registroCalificadoUrl;
                  return (
                    <li className={styles.item} key={programa.id}>
                      <div className={styles.info}>
                        {programa.paginaProgramaUrl ? (
                          <Link className={styles.nombre} href={programa.paginaProgramaUrl}>
                            {programa.nombre}
                          </Link>
                        ) : (
                          <span className={styles.nombre}>{programa.nombre}</span>
                        )}
                        <p className={styles.meta}>
                          {[programa.facultad, programa.modalidad, programa.jornada]
                            .filter(Boolean)
                            .join(" · ")}
                          {programa.snies ? ` · SNIES ${programa.snies}` : ""}
                        </p>
                      </div>
                      <a
                        aria-label={`${esAcreditacion ? "Ver resolución de acreditación" : "Ver registro calificado"} de ${programa.nombre}; abre en una pestaña nueva`}
                        className={styles.doc}
                        href={documentoUrl!}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {esAcreditacion ? "Ver resolución" : "Ver registro"} <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })
      )}
    </div>
  );
}

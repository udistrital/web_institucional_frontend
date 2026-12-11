"use client";

import { useMemo, useState } from "react";
import { normalizarBusqueda } from "@/lib/filtros";
import type { Dependencia } from "@/services/dependencias";
import type { Faculty } from "@/services/facultades";
import type { Laboratorio } from "@/services/laboratorios";
import type { ProgramaAcademico } from "@/lib/oferta-academica";
import TarjetaDependencia from "@/app/dependencias/components/TarjetaDependencia";
import TarjetaFacultad from "@/app/facultades/components/tarjeta/TarjetaFacultad";
import TarjetaLaboratorio from "@/app/laboratorios/components/TarjetaLaboratorio";
import FichaPrograma from "@/app/oferta-academica/components/FichaPrograma";
import { slugFiltro } from "@/lib/filtros";
import styles from "../page.module.css";

type FacultadEntry = {
  id: string;
  tipo: "facultad";
  nombre: string;
  textoBusqueda: string;
  faculty: Faculty;
  facultyHref: string | null;
};

type DependenciaEntry = {
  id: string;
  tipo: "dependencia";
  nombre: string;
  textoBusqueda: string;
  dependencia: Dependencia;
};

type LaboratorioEntry = {
  id: string;
  tipo: "laboratorio";
  nombre: string;
  textoBusqueda: string;
  laboratorio: Laboratorio;
};

type ProgramaEntry = {
  id: string;
  tipo: "programa";
  nombre: string;
  textoBusqueda: string;
  programa: ProgramaAcademico;
  facultadImagen: Faculty | null;
};

type EntradaDirectorio =
  | FacultadEntry
  | DependenciaEntry
  | LaboratorioEntry
  | ProgramaEntry;

const CATEGORIAS_FILTRO = [
  { value: "facultad", label: "Facultad" },
  { value: "laboratorio", label: "Laboratorio" },
  { value: "dependencia", label: "Dependencia" },
  { value: "programa", label: "Programa académico" },
] as const;

type CategoriaFiltro = "" | (typeof CATEGORIAS_FILTRO)[number]["value"];

type DirectorioCatalogoProps = {
  categoriasNoDisponibles: string[];
  dependencias: Dependencia[];
  facultades: Faculty[];
  laboratorios: Laboratorio[];
  programas: ProgramaAcademico[];
};

function crearTextoBusqueda(valores: Array<string | null | undefined>): string {
  return normalizarBusqueda(valores.filter(Boolean).join(" "));
}

function nombreTipo(tipo: EntradaDirectorio["tipo"]): string {
  switch (tipo) {
    case "facultad":
      return "Facultad";
    case "dependencia":
      return "Dependencia";
    case "laboratorio":
      return "Laboratorio";
    case "programa":
      return "Programa académico";
  }
}

function crearEntradas({
  dependencias,
  facultades,
  laboratorios,
  programas,
}: Omit<DirectorioCatalogoProps, "categoriasNoDisponibles">): EntradaDirectorio[] {
  const entradas: EntradaDirectorio[] = [
    ...facultades.map((faculty): FacultadEntry => ({
      id: `facultad-${faculty.id}`,
      tipo: "facultad",
      nombre: faculty.title,
      textoBusqueda: crearTextoBusqueda([
        "facultad",
        faculty.title,
        faculty.attributes.field_correo_electronico,
        faculty.attributes.field_direccion,
        faculty.attributes.field_horario,
        faculty.attributes.field_nombre_decano,
        faculty.attributes.field_pagina_web?.uri,
        faculty.attributes.field_pbx?.processed,
      ]),
      faculty,
      facultyHref: faculty.href === "/facultades" ? null : faculty.href,
    })),
    ...dependencias.map((dependencia): DependenciaEntry => ({
      id: `dependencia-${dependencia.id}`,
      tipo: "dependencia",
      nombre: dependencia.nombre,
      textoBusqueda: crearTextoBusqueda([
        "dependencia",
        dependencia.nombre,
        dependencia.responsable,
        dependencia.direccion,
        dependencia.correo,
        dependencia.telefono,
        dependencia.horario,
        dependencia.paginaWeb,
        dependencia.sede,
      ]),
      dependencia,
    })),
    ...laboratorios.map((laboratorio): LaboratorioEntry => ({
      id: `laboratorio-${laboratorio.id}`,
      tipo: "laboratorio",
      nombre: laboratorio.nombre,
      textoBusqueda: crearTextoBusqueda([
        "laboratorio",
        laboratorio.nombre,
        laboratorio.responsable,
        laboratorio.direccion,
        laboratorio.correo,
        laboratorio.telefono,
        laboratorio.horario,
        laboratorio.paginaWeb,
        laboratorio.sede,
        laboratorio.area,
      ]),
      laboratorio,
    })),
    ...programas.map((programa): ProgramaEntry => ({
      id: `programa-${programa.id}`,
      tipo: "programa",
      nombre: programa.nombre,
      textoBusqueda: crearTextoBusqueda([
        "programa académico",
        programa.nombre,
        programa.facultad,
        programa.nivel,
        programa.modalidad,
        programa.jornada,
        programa.titulacion,
        programa.coordinador,
        programa.correo,
        programa.direccion,
        programa.horarioAtencion,
        programa.telefono,
        programa.snies === null ? null : String(programa.snies),
      ]),
      programa,
      facultadImagen:
        facultades.find(
          (facultad) =>
            slugFiltro(facultad.title) === slugFiltro(programa.facultad),
        ) ?? null,
    })),
  ];

  return entradas.sort(
    (a, b) =>
      a.nombre.localeCompare(b.nombre, "es", { sensitivity: "base" }) ||
      a.tipo.localeCompare(b.tipo, "es"),
  );
}

export default function DirectorioCatalogo({
  categoriasNoDisponibles,
  dependencias,
  facultades,
  laboratorios,
  programas,
}: DirectorioCatalogoProps) {
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState<CategoriaFiltro>("");
  const [infoAbiertaId, setInfoAbiertaId] = useState<string | null>(null);
  const entradas = useMemo(
    () => crearEntradas({ dependencias, facultades, laboratorios, programas }),
    [dependencias, facultades, laboratorios, programas],
  );
  const termino = normalizarBusqueda(busqueda);
  const resultados = entradas.filter(
    (entrada) =>
      (!categoria || entrada.tipo === categoria) &&
      (!termino || entrada.textoBusqueda.includes(termino)),
  );

  const alternarInfo = (id: string) => {
    setInfoAbiertaId((actual) => (actual === id ? null : id));
  };

  return (
    <>
      <section aria-labelledby="directorio-busqueda-titulo" className={styles.searchPanel}>
        <h2 className={styles.searchHeading} id="directorio-busqueda-titulo">
          Busca en el directorio
        </h2>
        <div className={styles.searchControls}>
          <label className={styles.categoryField} htmlFor="directorio-categoria">
            <span className={styles.filterLabel}>Categoría</span>
            <select
              className={styles.categorySelect}
              id="directorio-categoria"
              onChange={(event) => {
                const seleccionada = CATEGORIAS_FILTRO.find(
                  ({ value }) => value === event.target.value,
                );
                setCategoria(seleccionada?.value ?? "");
              }}
              value={categoria}
            >
              <option value="">Todas las categorías</option>
              {CATEGORIAS_FILTRO.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label className="sr-only" htmlFor="directorio-busqueda">
            Buscar por nombre, responsable, ubicación o contacto
          </label>
          <input
            autoComplete="off"
            className={styles.searchInput}
            id="directorio-busqueda"
            onChange={(event) => setBusqueda(event.target.value)}
            placeholder="Nombre, responsable, sede, correo o teléfono"
            type="search"
            value={busqueda}
          />
          <button
            className={styles.clearSearch}
            disabled={!busqueda && !categoria}
            onClick={() => {
              setBusqueda("");
              setCategoria("");
            }}
            type="button"
          >
            Limpiar filtros
          </button>
        </div>
      </section>

      {categoriasNoDisponibles.length > 0 && (
        <div className={styles.unavailableNotice} role="status">
          <p>
            No fue posible cargar: {categoriasNoDisponibles.join(" y ")}. Los
            demás registros sí están disponibles.
          </p>
        </div>
      )}

      <div aria-live="polite" className={styles.resultsHeading}>
        <p className={styles.resultCount}>
          {resultados.length}{" "}
          {resultados.length === 1 ? "resultado" : "resultados"}
        </p>
      </div>

      {resultados.length > 0 ? (
        <ul aria-label="Resultados del directorio" className={styles.grid}>
          {resultados.map((entrada) => (
            <li className={styles.entry} key={entrada.id}>
              <span className={styles.entryType}>
                {nombreTipo(entrada.tipo)}
              </span>
              {entrada.tipo === "facultad" ? (
                <TarjetaFacultad
                  faculty={entrada.faculty}
                  facultyHref={entrada.facultyHref}
                  infoAbierta={infoAbiertaId === entrada.id}
                  onToggleInfo={() => alternarInfo(entrada.id)}
                />
              ) : entrada.tipo === "dependencia" ? (
                <TarjetaDependencia dependencia={entrada.dependencia} />
              ) : entrada.tipo === "laboratorio" ? (
                <TarjetaLaboratorio
                  infoAbierta={infoAbiertaId === entrada.id}
                  laboratorio={entrada.laboratorio}
                  onToggleInfo={() => alternarInfo(entrada.id)}
                />
              ) : (
                <FichaPrograma
                  facultadImagen={entrada.facultadImagen}
                  programa={entrada.programa}
                />
              )}
            </li>
          ))}
        </ul>
      ) : (
        <div className={styles.emptyState}>
          <h3>Sin resultados</h3>
          <p>
            No encontramos registros que coincidan con la búsqueda. Prueba con
            otro nombre, ubicación o dato de contacto.
          </p>
        </div>
      )}
    </>
  );
}

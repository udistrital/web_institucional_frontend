import "server-only";

import { fetchJson, getServerBaseUrl } from "./api";

/**
 * Estadísticas por semestre.
 *
 * En Drupal cada contenido `estadisticas_semestre` tiene como título el
 * semestre (por ejemplo "2026-1") y un campo numérico por dato de interés. El
 * rótulo de cada dato es lo que sigue a `field_` en el nombre del campo
 * (`field_programas_acreditados` → "Programas acreditados").
 *
 * Se toman todos los campos `field_*` con valor numérico, de modo que agregar
 * un dato nuevo en Drupal lo hace aparecer sin tocar el código.
 */
const TIPO_CONTENIDO = "estadisticas_semestre";

/** Orden preferido de las tarjetas; los datos no listados van al final. */
const ORDEN_PREFERIDO = [
  "estudiantes",
  "egresados",
  "facultades",
  "pregrado",
  "posgrado",
  "programas_acreditados",
];

export type DatoEstadistica = {
  /** Nombre del campo sin el prefijo `field_`. */
  clave: string;
  etiqueta: string;
  valor: number;
};

export type EstadisticasSemestre = {
  id: string;
  /** Semestre tal como se escribió en el título, por ejemplo "2026-1". */
  semestre: string;
  datos: DatoEstadistica[];
};

type Resource = {
  id: string;
  attributes?: Record<string, unknown> & {
    title?: string;
    created?: string;
  };
};

type Response = { data?: Resource[] };

function aEtiqueta(clave: string): string {
  const texto = clave.replace(/_+/g, " ").trim();
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function aNumero(valor: unknown): number | null {
  if (typeof valor === "number" && Number.isFinite(valor)) return valor;
  if (typeof valor === "string" && valor.trim() !== "") {
    const numero = Number(valor);
    return Number.isFinite(numero) ? numero : null;
  }
  return null;
}

function posicion(clave: string): number {
  const indice = ORDEN_PREFERIDO.indexOf(clave);
  return indice === -1 ? ORDEN_PREFERIDO.length : indice;
}

/** Ordena por año y período del título ("2026-1" > "2025-3"); si no puede, por fecha. */
function claveDeOrden(recurso: Resource): number {
  const coincidencia = /(\d{4})\D+(\d+)/.exec(recurso.attributes?.title ?? "");
  if (coincidencia) return Number(coincidencia[1]) * 100 + Number(coincidencia[2]);
  const fecha = Date.parse(recurso.attributes?.created ?? "");
  return Number.isFinite(fecha) ? fecha : 0;
}

export async function getEstadisticasSemestre(): Promise<EstadisticasSemestre[]> {
  const url = new URL(`/jsonapi/node/${TIPO_CONTENIDO}`, getServerBaseUrl());
  url.searchParams.set("filter[status]", "1");
  url.searchParams.set("page[limit]", "50");

  try {
    const response = await fetchJson<Response>(url);

    return (response.data ?? [])
      .slice()
      .sort((a, b) => claveDeOrden(b) - claveDeOrden(a))
      .flatMap((recurso) => {
        const semestre = recurso.attributes?.title?.trim();
        if (!semestre) return [];

        const datos = Object.entries(recurso.attributes ?? {})
          .flatMap(([nombre, valor]): DatoEstadistica[] => {
            if (!nombre.startsWith("field_")) return [];
            const numero = aNumero(valor);
            if (numero === null) return [];
            const clave = nombre.slice("field_".length);
            return [{ clave, etiqueta: aEtiqueta(clave), valor: numero }];
          })
          // Array.prototype.sort es estable: lo no listado conserva el orden de la API.
          .sort((a, b) => posicion(a.clave) - posicion(b.clave));

        return datos.length ? [{ id: recurso.id, semestre, datos }] : [];
      });
  } catch (error) {
    console.error("No se pudieron cargar las estadísticas por semestre:", error);
    return [];
  }
}

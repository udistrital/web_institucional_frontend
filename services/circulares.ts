import "server-only";

import { fetchJson, getPublicBaseUrl, getServerBaseUrl, resolveUrl } from "./api";
import { slugFiltro } from "@/lib/filtros";

/**
 * Circulares (comunicados) por área.
 *
 * Cada circular es un contenido `circular` de Drupal. El nombre visible es el
 * título del nodo. Se filtra por el término de `field_area_que_emite` (se
 * compara por slug, así no importan acentos ni mayúsculas) y se ordena por
 * `field_fecha_de_publicacion_circu`, de la más reciente a la más antigua.
 */
const TIPO_CONTENIDO = "circular";
const CAMPO_AREA = "field_area_que_emite";
const CAMPO_FECHA = "field_fecha_de_publicacion_circu";
const CAMPO_PDF = "field_pdf_circular";
const AREA_SLUG = "curriculo-y-calidad";

export type Circular = {
  id: string;
  nombre: string;
  /** Fecha de publicación en formato ISO (YYYY-MM-DD). */
  fecha: string | null;
  pdfUrl: string | null;
};

type Reference = { id?: string };

type CircularResource = {
  id: string;
  attributes?: Record<string, unknown> & { title?: string };
  relationships?: {
    [CAMPO_AREA]?: { data?: Reference | Reference[] | null };
    [CAMPO_PDF]?: { data?: Reference | null };
  };
};

type IncludedResource = {
  type?: string;
  id?: string;
  attributes?: { name?: string; uri?: { url?: string } };
};

type Response = { data?: CircularResource[]; included?: IncludedResource[] };

function fechaDe(recurso: CircularResource): string | null {
  const valor = recurso.attributes?.[CAMPO_FECHA];
  return typeof valor === "string" && valor.trim() !== "" ? valor : null;
}

export async function getCirculares(): Promise<Circular[]> {
  const url = new URL(`/jsonapi/node/${TIPO_CONTENIDO}`, getServerBaseUrl());
  url.searchParams.set("filter[status]", "1");
  url.searchParams.set("include", `${CAMPO_AREA},${CAMPO_PDF}`);
  url.searchParams.set("page[limit]", "100");

  try {
    const response = await fetchJson<Response>(url);
    const included = response.included ?? [];
    const baseUrl = getPublicBaseUrl();

    const nombreTermino = (id: string | undefined) => {
      if (!id) return null;
      const term = included.find(
        (item) => item.type?.startsWith("taxonomy_term--") && item.id === id,
      );
      return term?.attributes?.name ?? null;
    };

    const esDelArea = (recurso: CircularResource) => {
      const data = recurso.relationships?.[CAMPO_AREA]?.data;
      const refs = Array.isArray(data) ? data : data ? [data] : [];
      return refs.some((ref) => slugFiltro(nombreTermino(ref.id)) === AREA_SLUG);
    };

    return (response.data ?? [])
      .filter(esDelArea)
      .map((recurso) => {
        const pdfId = recurso.relationships?.[CAMPO_PDF]?.data?.id;
        const pdfFile = included.find(
          (item) => item.type === "file--file" && item.id === pdfId,
        );

        return {
          id: recurso.id,
          nombre: recurso.attributes?.title?.trim() || "Circular",
          fecha: fechaDe(recurso),
          pdfUrl: resolveUrl(pdfFile?.attributes?.uri?.url, baseUrl),
        };
      })
      .sort((a, b) => (b.fecha ?? "").localeCompare(a.fecha ?? ""));
  } catch (error) {
    console.error("No se pudieron cargar las circulares:", error);
    return [];
  }
}

import "server-only";

import { fetchJson, getPublicBaseUrl, getServerBaseUrl, resolveUrl } from "./api";
import type { Integrante } from "./integrantes";
import { slugFiltro } from "@/lib/filtros";

/**
 * Perfiles filtrados por taxonomía.
 *
 * En Drupal cada perfil es un contenido `integrantes_ud` cuyo campo
 * `field_area` apunta a un término del vocabulario `cyc_perfiles`. Cada
 * término representa la página o sección donde deben mostrarse los perfiles.
 *
 * Primero se verifica que la taxonomía tenga un término para la página
 * (`getTerminoArea`). Solo si existe se piden los perfiles que lo usan.
 *
 * Los campos de foto, cargo y descripción se leen con los mismos nombres que
 * el contenido `integrantes` (`field_foto`, `field_puesto` y
 * `field_descripcion_integrante`), por lo que `integrantes_ud` debe tenerlos.
 */
const VOCABULARIO = "cyc_perfiles";
const TIPO_CONTENIDO = "integrantes_ud";
const CAMPO_AREA = "field_area";

export type TerminoArea = {
  id: string;
  nombre: string;
  slug: string;
};

type TerminoResource = {
  id: string;
  attributes?: { name?: string };
};

type TerminosResponse = {
  data?: TerminoResource[];
};

type PerfilResource = {
  id: string;
  attributes?: {
    title?: string;
    field_puesto?: string | null;
    field_descripcion_integrante?: string | null;
  };
  relationships?: {
    field_foto?: {
      data?: { id?: string; meta?: { alt?: string } } | null;
    } | null;
  };
};

type IncludedFile = {
  type?: string;
  id?: string;
  attributes?: { uri?: { url?: string } };
};

type PerfilesResponse = {
  data?: PerfilResource[];
  included?: IncludedFile[];
};

/**
 * Busca en la taxonomía el término de la página. Compara por slug, así que
 * "Currículo y Calidad" coincide con `curriculo-calidad`. Devuelve `null` si
 * no existe, lo que significa que los perfiles no van en esa página.
 */
export async function getTerminoArea(area: string): Promise<TerminoArea | null> {
  const buscado = slugFiltro(area);
  if (!buscado) return null;

  const url = new URL(`/jsonapi/taxonomy_term/${VOCABULARIO}`, getServerBaseUrl());
  url.searchParams.set("filter[status]", "1");
  url.searchParams.set("page[limit]", "100");

  try {
    const response = await fetchJson<TerminosResponse>(url);

    for (const termino of response.data ?? []) {
      const nombre = termino.attributes?.name?.trim();
      if (nombre && slugFiltro(nombre) === buscado) {
        return { id: termino.id, nombre, slug: buscado };
      }
    }
    return null;
  } catch (error) {
    console.error("No se pudo consultar la taxonomía de perfiles:", error);
    return null;
  }
}

/**
 * Perfiles de una página. Revisa primero la taxonomía y devuelve una lista
 * vacía, sin pedir los perfiles, cuando la página no tiene término.
 */
export async function getPerfilesPorArea(area: string): Promise<Integrante[]> {
  const termino = await getTerminoArea(area);
  if (!termino) return [];

  const url = new URL(`/jsonapi/node/${TIPO_CONTENIDO}`, getServerBaseUrl());
  url.searchParams.set("filter[status]", "1");
  url.searchParams.set(`filter[${CAMPO_AREA}.id]`, termino.id);
  url.searchParams.set("include", "field_foto");
  url.searchParams.set("sort", "title");

  try {
    const response = await fetchJson<PerfilesResponse>(url);
    const included = response.included ?? [];
    const imageBaseUrl = getPublicBaseUrl();

    return (response.data ?? []).map((perfil) => {
      const imageReference = perfil.relationships?.field_foto?.data;
      const imageFile = included.find(
        (item) => item.type === "file--file" && item.id === imageReference?.id,
      );
      const nombre = perfil.attributes?.title || "Integrante";

      return {
        id: perfil.id,
        nombre,
        puesto: perfil.attributes?.field_puesto ?? null,
        descripcion: perfil.attributes?.field_descripcion_integrante ?? null,
        imageUrl: resolveUrl(imageFile?.attributes?.uri?.url, imageBaseUrl),
        imageAlt: imageReference?.meta?.alt || `Foto de ${nombre}`,
      };
    });
  } catch (error) {
    console.error(`No se pudieron cargar los perfiles del área "${area}":`, error);
    return [];
  }
}

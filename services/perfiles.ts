import "server-only";

import { fetchJson, getPublicBaseUrl, getServerBaseUrl, resolveUrl } from "./api";
import type { Integrante } from "./integrantes";
import { slugFiltro } from "@/lib/filtros";

/**
 * Perfiles filtrados por taxonomía.
 *
 * En Drupal cada perfil es un contenido `integrantes_ud` cuyo campo
 * `field_area` apunta al vocabulario real `area`. El término usado por los
 * perfiles de Currículo y Calidad tiene el UUID `AREA_CURRICULO_CALIDAD_ID`.
 *
 * La relación de imagen es `field_foto_perfil`; los atributos disponibles son
 * `field_cargo` y `field_correo`.
 */
const VOCABULARIO = "area";
const TIPO_CONTENIDO = "integrantes_ud";
const CAMPO_AREA = "field_area";
const CAMPO_FOTO = "field_foto_perfil";
const AREA_CURRICULO_CALIDAD_ID = "2c3e1cec-f0cc-46d7-a36a-7dd3bc7e276d";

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
    field_cargo?: string | null;
    field_correo?: string | null;
  };
  relationships?: {
    [CAMPO_FOTO]?: {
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

    const esCurriculoCalidad =
      buscado === "curriculo-calidad" || buscado === "curriculo-y-calidad";
    const terminos = (response.data ?? []).filter((termino) => {
      const nombre = termino.attributes?.name?.trim();
      return (
        Boolean(nombre && slugFiltro(nombre) === buscado) ||
        (esCurriculoCalidad && termino.id === AREA_CURRICULO_CALIDAD_ID)
      );
    });
    const termino =
      terminos.find((item) => item.id === AREA_CURRICULO_CALIDAD_ID) ?? terminos[0];

    if (termino) {
      const nombre = termino.attributes?.name?.trim();
      if (nombre) return { id: termino.id, nombre, slug: buscado };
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
  url.searchParams.set("include", CAMPO_FOTO);
  url.searchParams.set("sort", "title");

  try {
    const response = await fetchJson<PerfilesResponse>(url);
    const included = response.included ?? [];
    const imageBaseUrl = getPublicBaseUrl();

    return (response.data ?? []).map((perfil) => {
      const imageReference = perfil.relationships?.[CAMPO_FOTO]?.data;
      const imageFile = included.find(
        (item) => item.type === "file--file" && item.id === imageReference?.id,
      );
      const nombre = perfil.attributes?.title || "Integrante";

      return {
        id: perfil.id,
        nombre,
        puesto: perfil.attributes?.field_cargo ?? null,
        correo: perfil.attributes?.field_correo ?? null,
        // `integrantes_ud` no expone un campo de descripción.
        descripcion: null,
        imageUrl: resolveUrl(imageFile?.attributes?.uri?.url, imageBaseUrl),
        imageAlt: imageReference?.meta?.alt || `Foto de ${nombre}`,
      };
    });
  } catch (error) {
    console.error(`No se pudieron cargar los perfiles del área "${area}":`, error);
    return [];
  }
}

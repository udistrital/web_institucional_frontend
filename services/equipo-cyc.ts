import "server-only";

import { fetchJson, getPublicBaseUrl, getServerBaseUrl, resolveUrl } from "./api";
import { slugFiltro } from "@/lib/filtros";

/**
 * Equipo de trabajo del Subsistema de Currículo y Calidad.
 *
 * Cada integrante es un contenido `integrantes_ud` de Drupal cuyo campo
 * `field_area` apunta al término "Currículo y Calidad". Se filtra por el slug
 * del nombre del término, así que no importan acentos ni mayúsculas.
 *
 * Los integrantes se agrupan por `field_rol`: "Funcionarios dependencia" o
 * "Integrantes de comité".
 */
const TIPO_CONTENIDO = "integrantes_ud";
const AREA_SLUG = "curriculo-y-calidad";
const CAMPO_FOTO = "field_foto_perfil";

export type RolEquipo = "funcionarios" | "comite";

export type IntegranteEquipo = {
  id: string;
  nombre: string;
  cargo: string | null;
  correo: string | null;
  imageUrl: string | null;
  imageAlt: string;
  rol: RolEquipo | null;
};

type Reference = { id?: string; meta?: { alt?: string } };

type IntegranteResource = {
  id: string;
  attributes?: {
    title?: string;
    field_cargo?: string | null;
    field_correo?: string | null;
  };
  relationships?: {
    field_area?: { data?: Reference | null };
    field_rol?: { data?: Reference | null };
    [CAMPO_FOTO]?: { data?: Reference | null };
  };
};

type IncludedResource = {
  type?: string;
  id?: string;
  attributes?: { name?: string; uri?: { url?: string } };
};

type Response = {
  data?: IntegranteResource[];
  included?: IncludedResource[];
};

/**
 * Normaliza el valor de `field_rol` a una de las dos categorías. Acepta
 * texto, clave de lista o nombre de término (p. ej. "Integrantes de comité",
 * `integrantes_de_comite`, "Funcionarios de la dependencia").
 */
function normalizarRol(valor: string | null | undefined): RolEquipo | null {
  const slug = slugFiltro(valor);
  if (!slug) return null;
  if (slug.includes("funcionario")) return "funcionarios";
  if (slug.includes("comite")) return "comite";
  return null;
}

export async function getEquipoCyc(): Promise<IntegranteEquipo[]> {
  const url = new URL(`/jsonapi/node/${TIPO_CONTENIDO}`, getServerBaseUrl());
  url.searchParams.set("filter[status]", "1");
  url.searchParams.set("include", `field_area,field_rol,${CAMPO_FOTO}`);
  url.searchParams.set("sort", "title");

  try {
    const response = await fetchJson<Response>(url);
    const included = response.included ?? [];
    const imageBaseUrl = getPublicBaseUrl();

    const nombreTermino = (id: string | undefined) => {
      if (!id) return null;
      const term = included.find(
        (item) => item.type?.startsWith("taxonomy_term--") && item.id === id,
      );
      return term?.attributes?.name ?? null;
    };

    const esDelArea = (resource: IntegranteResource) =>
      slugFiltro(nombreTermino(resource.relationships?.field_area?.data?.id)) ===
      AREA_SLUG;

    return (response.data ?? []).filter(esDelArea).map((integrante) => {
      const imageReference = integrante.relationships?.[CAMPO_FOTO]?.data;
      const imageFile = included.find(
        (item) => item.type === "file--file" && item.id === imageReference?.id,
      );
      const nombre = integrante.attributes?.title?.trim() || "Integrante";

      return {
        id: integrante.id,
        nombre,
        cargo: integrante.attributes?.field_cargo?.trim() || null,
        correo: integrante.attributes?.field_correo?.trim() || null,
        imageUrl: resolveUrl(imageFile?.attributes?.uri?.url, imageBaseUrl),
        imageAlt: imageReference?.meta?.alt || `Foto de ${nombre}`,
        rol: normalizarRol(nombreTermino(integrante.relationships?.field_rol?.data?.id)),
      };
    });
  } catch (error) {
    console.error("No se pudo cargar el equipo de Currículo y Calidad:", error);
    return [];
  }
}

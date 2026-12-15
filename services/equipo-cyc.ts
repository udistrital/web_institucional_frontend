import "server-only";

import { fetchJson, getPublicBaseUrl, getServerBaseUrl, resolveUrl } from "./api";
import { slugFiltro } from "@/lib/filtros";

/**
 * Equipo de trabajo del Subsistema de Currículo y Calidad.
 *
 * Drupal publica estos perfiles como `integrantes_ud`. El área real es el
 * término `area` con UUID fijo, y los integrantes se agrupan por `field_rol`
 * (vocabulario `parte_de`).
 */
const TIPO_CONTENIDO = "integrantes_ud";
const AREA_ID = "2c3e1cec-f0cc-46d7-a36a-7dd3bc7e276d";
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
  url.searchParams.set("filter[field_area.id]", AREA_ID);
  url.searchParams.set("include", `field_rol,${CAMPO_FOTO}`);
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

    return (response.data ?? []).map((integrante) => {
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

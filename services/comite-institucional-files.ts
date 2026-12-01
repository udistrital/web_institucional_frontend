import "server-only";

import {
  fetchJson,
  getPublicBaseUrl,
  getServerBaseUrl,
  resolveUrl,
} from "./api";
import { slugFiltro } from "@/lib/filtros";

type Reference = { id?: string };

type Resource = {
  type?: string;
  id: string;
  attributes?: {
    title?: string;
    changed?: string;
    field_ano_del_contenido?: number | string | null;
    name?: string;
    uri?: { url?: string };
  };
  relationships?: {
    field_cyc_acta?: { data?: Reference | null };
    field_tipo_de_documento?: { data?: Reference | null };
  };
};

type Response = { data?: Resource[]; included?: Resource[] };

export type ComiteInstitucionalTerm = {
  id: string;
  name: string;
  slug: string;
};

export type ComiteInstitucionalFile = {
  id: string;
  title: string;
  year: number;
  fileUrl: string;
  categoryId: string;
  categoryName: string;
  categorySlug: string;
  updatedAt: string | null;
};

export async function getComiteInstitucionalFiles(): Promise<ComiteInstitucionalFile[]> {
  const url = new URL("/jsonapi/node/comite_institucional_files", getServerBaseUrl());
  url.searchParams.set("filter[status]", "1");
  url.searchParams.set("include", "field_cyc_acta,field_tipo_de_documento");
  url.searchParams.set("sort", "-field_ano_del_contenido,-changed");

  try {
    const response = await fetchJson<Response>(url);
    const included = response.included ?? [];
    const baseUrl = getPublicBaseUrl();

    return (response.data ?? []).flatMap((item) => {
      const fileId = item.relationships?.field_cyc_acta?.data?.id;
      const termId = item.relationships?.field_tipo_de_documento?.data?.id;
      const file = included.find((entry) => entry.type === "file--file" && entry.id === fileId);
      const term = included.find(
        (entry) => entry.type === "taxonomy_term--comite_institucional" && entry.id === termId,
      );
      const fileUrl = resolveUrl(file?.attributes?.uri?.url, baseUrl);
      const year = Number(item.attributes?.field_ano_del_contenido);
      const categoryName = term?.attributes?.name?.trim() || "Sin categoría";

      if (!fileUrl || !Number.isFinite(year) || !termId) return [];

      return [{
        id: item.id,
        title: item.attributes?.title?.trim() || "Documento del comité institucional",
        year,
        fileUrl,
        categoryId: termId,
        categoryName,
        categorySlug: slugFiltro(categoryName),
        updatedAt: item.attributes?.changed ?? null,
      }];
    });
  } catch (error) {
    console.error("No se pudieron cargar los archivos del Comité Institucional:", error);
    return [];
  }
}

export async function getComiteInstitucionalTerms(): Promise<ComiteInstitucionalTerm[]> {
  const url = new URL("/jsonapi/taxonomy_term/comite_institucional", getServerBaseUrl());
  url.searchParams.set("sort", "name");

  try {
    const response = await fetchJson<Response>(url);
    return (response.data ?? []).flatMap((term) => {
      const name = term.attributes?.name?.trim();
      return name ? [{ id: term.id, name, slug: slugFiltro(name) }] : [];
    });
  } catch (error) {
    console.error("No se pudieron cargar las categorías del Comité Institucional:", error);
    return [];
  }
}

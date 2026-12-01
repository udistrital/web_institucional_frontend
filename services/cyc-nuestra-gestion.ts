import "server-only";

import { absolutizarHtml, fetchJson, getServerBaseUrl } from "./api";

type RichText = {
  processed?: string;
};

type NuestraGestionResource = {
  id: string;
  attributes?: {
    title?: string;
    field_contenido?: RichText;
    field_orden?: number;
  };
};

type NuestraGestionResponse = {
  data?: NuestraGestionResource[];
};

export type NuestraGestionItem = {
  id: string;
  title: string;
  contentHtml: string;
  order: number;
};

/** Obtiene los contenidos publicados de la sección "Nuestra gestión". */
export async function getCycNuestraGestion(): Promise<NuestraGestionItem[]> {
  const url = new URL("/jsonapi/node/cyc_nuestra_gestion", getServerBaseUrl());
  url.searchParams.set("filter[status]", "1");
  url.searchParams.set("sort", "field_orden");

  try {
    const response = await fetchJson<NuestraGestionResponse>(url);

    return (response.data ?? [])
      .map((item) => ({
        id: item.id,
        title: item.attributes?.title?.trim() || "Nuestra gestión",
        contentHtml: absolutizarHtml(item.attributes?.field_contenido?.processed ?? ""),
        order: item.attributes?.field_orden ?? Number.MAX_SAFE_INTEGER,
      }))
      .filter((item) => item.contentHtml)
      .sort((a, b) => a.order - b.order);
  } catch (error) {
    console.error("No se pudo cargar Nuestra gestión:", error);
    return [];
  }
}

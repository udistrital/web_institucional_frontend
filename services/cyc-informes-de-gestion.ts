import "server-only";

import {
  fetchJson,
  getPublicBaseUrl,
  getServerBaseUrl,
  resolveUrl,
} from "./api";

type FileReference = { id?: string };

type InformeResource = {
  id: string;
  attributes?: {
    title?: string;
    field_ano_informe_de_gestion?: number | string | null;
    changed?: string;
  };
  relationships?: {
    field_informe_de_gestion_field?: { data?: FileReference | null };
  };
};

type FileResource = {
  type?: string;
  id?: string;
  attributes?: { uri?: { url?: string } };
};

type InformeResponse = {
  data?: InformeResource[];
  included?: FileResource[];
};

export type InformeDeGestionItem = {
  id: string;
  title: string;
  year: number;
  fileUrl: string;
  updatedAt: string | null;
};

export async function getCycInformesDeGestion(): Promise<InformeDeGestionItem[]> {
  const url = new URL("/jsonapi/node/cyc_informes_de_gestion", getServerBaseUrl());
  url.searchParams.set("filter[status]", "1");
  url.searchParams.set("include", "field_informe_de_gestion_field");
  url.searchParams.set("sort", "-field_ano_informe_de_gestion,-changed");

  try {
    const response = await fetchJson<InformeResponse>(url);
    const included = response.included ?? [];
    const publicBaseUrl = getPublicBaseUrl();

    return (response.data ?? [])
      .map((item) => {
        const fileId = item.relationships?.field_informe_de_gestion_field?.data?.id;
        const file = included.find(
          (resource) => resource.type === "file--file" && resource.id === fileId,
        );
        const year = Number(item.attributes?.field_ano_informe_de_gestion);
        const fileUrl = resolveUrl(file?.attributes?.uri?.url, publicBaseUrl);

        return {
          id: item.id,
          title: item.attributes?.title?.trim() || "Informe de gestión",
          year,
          fileUrl,
          updatedAt: item.attributes?.changed ?? null,
        };
      })
      .filter(
        (item): item is InformeDeGestionItem =>
          Number.isFinite(item.year) && Boolean(item.fileUrl),
      );
  } catch (error) {
    console.error("No se pudieron cargar los informes de gestión:", error);
    return [];
  }
}

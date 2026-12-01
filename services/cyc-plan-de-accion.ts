import "server-only";

import {
  fetchJson,
  getPublicBaseUrl,
  getServerBaseUrl,
  resolveUrl,
} from "./api";

type FileReference = {
  id?: string;
};

type PlanResource = {
  id: string;
  attributes?: {
    title?: string;
    field_ano_de_vigencia?: number | string | null;
    changed?: string;
  };
  relationships?: {
    field_plan_de_accion?: { data?: FileReference | null };
  };
};

type FileResource = {
  type?: string;
  id?: string;
  attributes?: { uri?: { url?: string } };
};

type PlanResponse = {
  data?: PlanResource[];
  included?: FileResource[];
};

export type PlanDeAccionItem = {
  id: string;
  title: string;
  year: number;
  fileUrl: string;
  updatedAt: string | null;
};

/** Obtiene los planes de acción publicados, ordenados del más reciente al más antiguo. */
export async function getCycPlanDeAccion(): Promise<PlanDeAccionItem[]> {
  const url = new URL("/jsonapi/node/cyc_plan_de_accion", getServerBaseUrl());
  url.searchParams.set("filter[status]", "1");
  url.searchParams.set("include", "field_plan_de_accion");
  url.searchParams.set("sort", "-field_ano_de_vigencia");

  try {
    const response = await fetchJson<PlanResponse>(url);
    const included = response.included ?? [];
    const publicBaseUrl = getPublicBaseUrl();

    return (response.data ?? [])
      .map((item) => {
        const fileId = item.relationships?.field_plan_de_accion?.data?.id;
        const file = included.find(
          (resource) => resource.type === "file--file" && resource.id === fileId,
        );
        const year = Number(item.attributes?.field_ano_de_vigencia);
        const fileUrl = resolveUrl(file?.attributes?.uri?.url, publicBaseUrl);

        return {
          id: item.id,
          title: item.attributes?.title?.trim() || "Plan de acción",
          year,
          fileUrl,
          updatedAt: item.attributes?.changed ?? null,
        };
      })
      .filter(
        (item): item is PlanDeAccionItem =>
          Number.isFinite(item.year) && Boolean(item.fileUrl),
      );
  } catch (error) {
    console.error("No se pudieron cargar los planes de acción:", error);
    return [];
  }
}

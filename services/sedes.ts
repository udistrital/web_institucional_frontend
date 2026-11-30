import "server-only";

import { fetchJson, getPublicBaseUrl, getServerBaseUrl, resolveUrl } from "./api";

export type Sede = {
  id: string;
  nombre: string;
  direccion: string;
  codigoPostal: string;
  imageUrl: string | null;
  imageAlt: string;
  ultimaActualizacion: string;
};

type DrupalImageReference = {
  id?: string;
  meta?: {
    alt?: string | null;
  };
};

type DrupalSedeResource = {
  id?: string;
  attributes?: {
    title?: string | null;
    field_direccion?: string | null;
    field_codigo_postal?: string | null;
    field_ultima_actualizacion?: string | null;
  };
  relationships?: {
    field_imagen?: {
      data?: DrupalImageReference[] | null;
    } | null;
  };
};

type DrupalIncludedFile = {
  type?: string;
  id?: string;
  attributes?: {
    uri?: {
      url?: string;
    };
  };
};

type DrupalSedesResponse = {
  data?: DrupalSedeResource[];
  included?: DrupalIncludedFile[];
};

function formatDate(value: string | null | undefined): string {
  if (!value) return "No especificada";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("es-CO", {
    day: "2-digit",
    month: "long",
    timeZone: "UTC",
    year: "numeric",
  }).format(date);
}

function mapSede(
  resource: DrupalSedeResource,
  included: DrupalIncludedFile[],
  index: number,
): Sede {
  const attributes = resource.attributes;
  const imageReference = resource.relationships?.field_imagen?.data?.[0];
  const imageFile = included.find(
    (item) => item.type === "file--file" && item.id === imageReference?.id,
  );
  const nombre = attributes?.title?.trim() || "Sede";

  return {
    id: resource.id || `sede-${index}`,
    nombre,
    direccion: attributes?.field_direccion?.trim() || "Dirección no disponible",
    codigoPostal:
      attributes?.field_codigo_postal?.trim() || "No especificado",
    imageUrl: resolveUrl(imageFile?.attributes?.uri?.url, getPublicBaseUrl()),
    imageAlt: imageReference?.meta?.alt?.trim() || nombre,
    ultimaActualizacion: formatDate(attributes?.field_ultima_actualizacion),
  };
}

export async function getSedes(): Promise<Sede[]> {
  const apiUrl = new URL("/jsonapi/node/sedes", getServerBaseUrl());
  apiUrl.searchParams.set("filter[status]", "1");
  apiUrl.searchParams.set("include", "field_imagen");
  apiUrl.searchParams.set("sort", "title");
  apiUrl.searchParams.set("page[limit]", "50");

  const json = await fetchJson<DrupalSedesResponse>(apiUrl);
  const included = json.included ?? [];

  return (json.data ?? []).map((resource, index) =>
    mapSede(resource, included, index),
  );
}

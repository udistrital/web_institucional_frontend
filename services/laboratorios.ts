import "server-only";

import {
  fetchJson,
  getPublicBaseUrl,
  getServerBaseUrl,
  resolveUrl,
} from "./api";

export type Laboratorio = {
  id: string;
  nombre: string;
  responsable: string | null;
  direccion: string | null;
  correo: string | null;
  /** PBX en HTML con formato de Drupal (`field_pbx.processed`). */
  telefono: string | null;
  horario: string | null;
  paginaWeb: string | null;
  imageUrl: string | null;
  imageAlt: string;
  /** Sede física derivada de la dirección; se usa en el filtro por sede. */
  sede: string;
  /** Área de conocimiento; se usa en el filtro por área. */
  area: string;
};

export type ResultadoLaboratorios = {
  laboratorios: Laboratorio[];
  noDisponible: boolean;
};

type LaboratorioResource = {
  id?: string;
  attributes?: {
    title?: string | null;
    field_correo_electronico?: string | null;
    field_direccion?: string | null;
    field_horario?: string | null;
    field_nombre_responsable?: string | null;
    field_pagina_web?: { uri?: string | null } | null;
    field_pbx?: { processed?: string | null } | null;
    field_area_de_conocimiento?: string | null;
  };
  relationships?: {
    field_imagen_laboratorio?: {
      data?: { id?: string; meta?: { alt?: string | null } } | null;
    } | null;
  };
};

type IncludedFile = {
  type?: string;
  id?: string;
  attributes?: { uri?: { url?: string } };
};

type LaboratoriosResponse = {
  data?: LaboratorioResource[];
  included?: IncludedFile[];
};

const SEDE_POR_DEFECTO = "Otras sedes";
const AREA_POR_DEFECTO = "General";

/**
 * Deriva la sede a partir de la dirección. La Universidad no expone la sede
 * como campo en Drupal, así que se infiere de la vía principal de cada
 * dirección institucional conocida.
 */
function derivarSede(direccion: string | null | undefined): string {
  const texto = (direccion ?? "").toLocaleLowerCase("es");

  if (texto.includes("52 sur") || texto.includes("porvenir") || texto.includes("bosa")) {
    return "Ciudadela Universitaria El Porvenir (Bosa)";
  }
  if (texto.includes("5 este") || texto.includes("vivero")) {
    return "Sede El Vivero";
  }
  if (texto.includes("68d")) {
    return "Facultad Tecnológica";
  }
  if (texto.includes("26a") || texto.includes("26d") || texto.includes("10-72")) {
    return "Sede La Macarena (Ciencias y Educación)";
  }
  if (texto.includes("13 # 14")) {
    return "Sede Artes ASAB";
  }
  if (
    texto.includes("40 - 62") ||
    texto.includes("31 -75") ||
    texto.includes("31-75") ||
    texto.includes("34 # 13")
  ) {
    return "Sede Ingeniería";
  }

  return SEDE_POR_DEFECTO;
}

/**
 * Respaldo del área cuando el nodo no tiene `field_area_de_conocimiento`.
 * Infiere el área a partir del nombre; las palabras más específicas se evalúan
 * primero para evitar que términos genéricos las absorban.
 */
function inferirArea(nombre: string): string {
  const texto = nombre.toLocaleLowerCase("es");
  const reglas: Array<[string[], string]> = [
    [["topograf", "fotogrametr", "cartograf", "geodesia", "catastral"], "Topografía y geodesia"],
    [["audiovisual"], "Audiovisuales"],
    [["biolog", "biotecnolog", "microbiolog", "molecular", "zoonosis"], "Biología y biotecnología"],
    [["química", "quimica"], "Química"],
    [["física", "fisica", "ciencias básicas", "ciencias basicas"], "Física y ciencias básicas"],
    [["agua", "aire", "ambient", "servicios públicos", "servicios publicos"], "Ambiental y recursos naturales"],
    [["madera", "forestal", "silvicultura", "suelos"], "Forestal"],
    [["civil", "hidráulica", "hidraulica", "construccion", "construcción"], "Construcción e ingeniería civil"],
    [["electrón", "electron", "electricidad"], "Electrónica y electricidad"],
    [["mecánica", "mecanica", "manufactura", "producción", "produccion"], "Mecánica y manufactura"],
    [["informática", "informatica", "sistemas"], "Informática y sistemas"],
    [["archivística", "archivistica", "humanidades"], "Humanidades y archivística"],
    [["artes"], "Artes"],
  ];

  for (const [claves, area] of reglas) {
    if (claves.some((clave) => texto.includes(clave))) return area;
  }

  return AREA_POR_DEFECTO;
}

function mapLaboratorio(
  resource: LaboratorioResource,
  included: IncludedFile[],
  imageBaseUrl: string,
  index: number,
): Laboratorio {
  const attributes = resource.attributes ?? {};
  const nombre = attributes.title?.trim() || "Laboratorio";
  const imageReference = resource.relationships?.field_imagen_laboratorio?.data;
  const imageFile = included.find(
    (item) => item.type === "file--file" && item.id === imageReference?.id,
  );

  return {
    id: resource.id || `laboratorio-${index}`,
    nombre,
    responsable: attributes.field_nombre_responsable?.trim() || null,
    direccion: attributes.field_direccion?.trim() || null,
    correo: attributes.field_correo_electronico?.trim() || null,
    telefono: attributes.field_pbx?.processed?.trim() || null,
    horario: attributes.field_horario?.trim() || null,
    paginaWeb: attributes.field_pagina_web?.uri?.trim() || null,
    imageUrl: resolveUrl(imageFile?.attributes?.uri?.url, imageBaseUrl),
    imageAlt: imageReference?.meta?.alt?.trim() || nombre,
    sede: derivarSede(attributes.field_direccion),
    area: attributes.field_area_de_conocimiento?.trim() || inferirArea(nombre),
  };
}

async function getLaboratorios(): Promise<Laboratorio[]> {
  const apiUrl = new URL("/jsonapi/node/laboratorios", getServerBaseUrl());
  apiUrl.searchParams.set("filter[status]", "1");
  apiUrl.searchParams.set("include", "field_imagen_laboratorio");
  apiUrl.searchParams.set("sort", "title");
  apiUrl.searchParams.set("page[limit]", "100");

  const json = await fetchJson<LaboratoriosResponse>(apiUrl);
  const included = json.included ?? [];
  const imageBaseUrl = getPublicBaseUrl();

  return (json.data ?? []).map((resource, index) =>
    mapLaboratorio(resource, included, imageBaseUrl, index),
  );
}

export async function cargarLaboratorios(): Promise<ResultadoLaboratorios> {
  try {
    return {
      laboratorios: await getLaboratorios(),
      noDisponible: false,
    };
  } catch (error) {
    console.error("No se pudieron cargar los laboratorios desde Drupal:", error);
    return {
      laboratorios: [],
      noDisponible: true,
    };
  }
}

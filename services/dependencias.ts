import "server-only";

import {
  fetchJson,
  getPublicBaseUrl,
  getServerBaseUrl,
  resolveUrl,
} from "./api";

export type Dependencia = {
  id: string;
  nombre: string;
  responsable: string | null;
  direccion: string | null;
  correo: string | null;
  telefono: string | null;
  horario: string | null;
  paginaWeb: string | null;
  imageUrl: string | null;
  imageAlt: string;
  sede: string;
};

export type ResultadoDependencias = {
  dependencias: Dependencia[];
  noDisponible: boolean;
};

type DependenciaResource = {
  id?: string;
  attributes?: {
    title?: string | null;
    field_correo_electronico?: string | null;
    field_direccion?: string | null;
    field_horario_de_atencion?: string | null;
    field_nombre_responsable?: string | null;
    field_pagina_web?: { uri?: string | null } | null;
    field_pbx?: { value?: string | null } | null;
  };
  relationships?: {
    field_imagen?: {
      data?: { id?: string; meta?: { alt?: string | null } } | null;
    } | null;
  };
};

type IncludedFile = {
  type?: string;
  id?: string;
  attributes?: { uri?: { url?: string } };
};

type DependenciasResponse = {
  data?: DependenciaResource[];
  included?: IncludedFile[];
  links?: {
    next?: string | { href?: string | null } | null;
  };
};

const SEDE_POR_DEFECTO = "Otras sedes";

function derivarSede(direccion: string | null | undefined): string {
  const texto = (direccion ?? "").toLocaleLowerCase("es");

  if (texto.includes("52 sur") || texto.includes("porvenir") || texto.includes("bosa")) {
    return "Ciudadela Universitaria El Porvenir";
  }
  if (texto.includes("5 este") || texto.includes("vivero")) {
    return "Sede El Vivero";
  }
  if (texto.includes("68d")) {
    return "Facultad Tecnológica";
  }
  if (texto.includes("13 # 14")) {
    return "Sede Artes ASAB";
  }
  if (
    texto.includes("26a") ||
    texto.includes("26d") ||
    texto.includes("10-72") ||
    texto.includes("12b # 4a") ||
    texto.includes("12 # 4-30")
  ) {
    return "Sede La Macarena";
  }
  if (texto.includes("40 - 62")) {
    return "Sede Ingeniería";
  }
  if (texto.includes("31 -75") || texto.includes("31-75")) {
    return "Sede Aduanilla de Paiba";
  }
  if (texto.includes("40b - 53")) {
    return "Sede Central";
  }

  return SEDE_POR_DEFECTO;
}

function mapDependencia(
  resource: DependenciaResource,
  included: IncludedFile[],
  imageBaseUrl: string,
  index: number,
): Dependencia {
  const attributes = resource.attributes ?? {};
  const nombre = attributes.title?.trim() || "Dependencia";
  const imageReference = resource.relationships?.field_imagen?.data;
  const imageFile = included.find(
    (item) => item.type === "file--file" && item.id === imageReference?.id,
  );
  const direccion = attributes.field_direccion?.trim() || null;

  return {
    id: resource.id || `dependencia-${index}`,
    nombre,
    responsable: attributes.field_nombre_responsable?.trim() || null,
    direccion,
    correo: attributes.field_correo_electronico?.trim() || null,
    telefono: attributes.field_pbx?.value?.trim() || null,
    horario: attributes.field_horario_de_atencion?.trim() || null,
    paginaWeb: attributes.field_pagina_web?.uri?.trim() || null,
    imageUrl: resolveUrl(imageFile?.attributes?.uri?.url, imageBaseUrl),
    imageAlt: imageReference?.meta?.alt?.trim() || nombre,
    sede: derivarSede(direccion),
  };
}

async function getDependencias(): Promise<Dependencia[]> {
  const apiUrl = new URL("/jsonapi/node/dependencias", getServerBaseUrl());
  apiUrl.searchParams.set("filter[status]", "1");
  apiUrl.searchParams.set("include", "field_imagen");
  apiUrl.searchParams.set("sort", "title");
  // Drupal limita cada página a 50 registros; se recorren los enlaces `next`.
  apiUrl.searchParams.set("page[limit]", "50");

  const recursos: DependenciaResource[] = [];
  const included: IncludedFile[] = [];
  let paginaUrl: URL | string = apiUrl;
  let paginas = 0;

  while (true) {
    const pagina: DependenciasResponse =
      await fetchJson<DependenciasResponse>(paginaUrl);
    recursos.push(...(pagina.data ?? []));
    included.push(...(pagina.included ?? []));

    const siguiente: string | { href?: string | null } | null | undefined =
      pagina.links?.next;
    const href: string | null =
      typeof siguiente === "string" ? siguiente : siguiente?.href ?? null;
    if (!href) break;

    paginas += 1;
    if (paginas > 100) {
      throw new Error(
        "Se superó el límite de páginas al consultar las dependencias.",
      );
    }

    paginaUrl = new URL(href, paginaUrl).toString();
  }

  const imageBaseUrl = getPublicBaseUrl();

  return recursos.map((resource, index) =>
    mapDependencia(resource, included, imageBaseUrl, index),
  );
}

export async function cargarDependencias(): Promise<ResultadoDependencias> {
  try {
    return {
      dependencias: await getDependencias(),
      noDisponible: false,
    };
  } catch (error) {
    console.error("No se pudieron cargar las dependencias desde Drupal:", error);
    return {
      dependencias: [],
      noDisponible: true,
    };
  }
}

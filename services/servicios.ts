import "server-only";

import {
  fetchJson,
  getPublicBaseUrl,
  getServerBaseUrl,
  resolveUrl,
} from "./api";

/**
 * Servicios por perfil, publicados desde Drupal en el contenido `servicio`.
 *
 * Cada nodo `servicio` tiene un booleano por perfil (administrativos,
 * aspirantes, egresados, estudiantes y educadores). Cuando ese booleano está
 * activo (1), el servicio se muestra en la página de ese perfil.
 */
const TIPO_CONTENIDO = "servicio";

/** Imagen del servicio (relación a un archivo `file--file`). */
const CAMPO_IMAGEN = "field_logo_o_imagen_del_servicio";

/** Enlace al que redirige el servicio. */
const CAMPO_LINK = "field_link_del_servicio";

/** Breve descripción mostrada bajo el título. */
const CAMPO_INFO = "field_informacion_del_servicio";

export type PerfilServicio =
  | "administrativos"
  | "aspirantes"
  | "egresados"
  | "estudiantes"
  | "educadores";

/**
 * Mapa entre el perfil y su booleano en Drupal. Los nombres de campo se
 * conservan tal cual están definidos en el contenido `servicio`.
 */
const CAMPO_BOOLEANO: Record<PerfilServicio, string> = {
  administrativos: "field_aministrativos",
  aspirantes: "field_aspirantes",
  egresados: "field_egresados_servicios",
  estudiantes: "field_estudiantes_servicios",
  educadores: "field_pofesores",
};

export type Servicio = {
  id: string;
  /** Nombre del servicio (title). */
  nombre: string;
  /** Breve descripción bajo el título (texto plano). */
  descripcion: string | null;
  /** URL a la que redirige el servicio. */
  enlace: string | null;
  /** URL absoluta de la imagen del servicio. */
  imageUrl: string | null;
  /** Texto alternativo de la imagen. */
  imageAlt: string;
};

/** Campo de enlace de Drupal (puede venir como objeto o como string plano). */
type LinkField =
  | { uri?: string | null; resolvable_uri?: string | null; title?: string | null }
  | string
  | null;

/** Campo de texto con formato de Drupal. */
type FormattedText = {
  value?: string | null;
  processed?: string | null;
} | null;

type FileReference = {
  id?: string;
  meta?: { alt?: string | null };
} | null;

type ServicioResource = {
  id?: string;
  attributes?: {
    title?: string | null;
    [key: string]: unknown;
  };
  relationships?: {
    [CAMPO_IMAGEN]?: { data?: FileReference } | null;
  };
};

type IncludedFile = {
  type?: string;
  id?: string;
  attributes?: { uri?: { url?: string } };
};

type ServiciosResponse = {
  data?: ServicioResource[];
  included?: IncludedFile[];
};

/**
 * Convierte HTML (o texto plano) en texto sin etiquetas para mostrarlo en la
 * tarjeta. Los campos de formato de Drupal devuelven HTML ya procesado; aquí se
 * elimina el marcado y se conserva solo el contenido legible.
 */
function aTextoPlano(valor: string | null | undefined): string | null {
  const texto = (valor ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

  return texto || null;
}

/** Extrae la URL útil de un campo de enlace de Drupal. */
function extraerEnlace(campo: unknown): string | null {
  if (typeof campo === "string") {
    const valor = campo.trim();
    if (valor === "<none>" || valor === "") return null;
    return valor;
  }

  if (campo && typeof campo === "object") {
    const enlace = campo as LinkField;
    if (typeof enlace !== "string") {
      return enlace?.resolvable_uri?.trim() || enlace?.uri?.trim() || null;
    }
  }

  return null;
}

function extraerBooleano(
  attributes: ServicioResource["attributes"],
  campo: string,
): boolean {
  const valor = attributes?.[campo];
  if (valor === true || valor === 1 || valor === "1") return true;
  return false;
}

function mapearServicio(
  recurso: ServicioResource,
  included: IncludedFile[],
  indice: number,
): Servicio {
  const attributes = recurso.attributes ?? {};
  const nombre = attributes.title?.trim() || `Servicio ${indice + 1}`;

  const info = attributes[CAMPO_INFO] as FormattedText;
  const descripcion = aTextoPlano(info?.processed ?? info?.value);

  const enlace = extraerEnlace(attributes[CAMPO_LINK]);

  const referencia = recurso.relationships?.[CAMPO_IMAGEN]?.data ?? null;
  const archivo = included.find(
    (item) => item.type === "file--file" && item.id === referencia?.id,
  );

  return {
    id: recurso.id || `servicio-${indice}`,
    nombre,
    descripcion,
    enlace,
    imageUrl: resolveUrl(archivo?.attributes?.uri?.url, getPublicBaseUrl()),
    imageAlt: referencia?.meta?.alt?.trim() || nombre,
  };
}

/**
 * Servicios de Drupal activos para un perfil. Devuelve una lista vacía si
 * Drupal no responde o el contenido aún no existe, para no romper la página.
 */
export async function getServiciosPorPerfil(
  perfil: PerfilServicio,
): Promise<Servicio[]> {
  const campoBooleano = CAMPO_BOOLEANO[perfil];

  const url = new URL(`/jsonapi/node/${TIPO_CONTENIDO}`, getServerBaseUrl());
  url.searchParams.set("filter[status]", "1");
  url.searchParams.set("include", CAMPO_IMAGEN);
  url.searchParams.set("sort", "title");
  url.searchParams.set("page[limit]", "100");

  try {
    const respuesta = await fetchJson<ServiciosResponse>(url);
    const included = respuesta.included ?? [];

    return (respuesta.data ?? [])
      .filter((recurso) => extraerBooleano(recurso.attributes, campoBooleano))
      .map((recurso, indice) => mapearServicio(recurso, included, indice));
  } catch (error) {
    console.error(
      `No se pudieron cargar los servicios del perfil "${perfil}" desde Drupal:`,
      error,
    );
    return [];
  }
}

import "server-only";
import {
  absolutizarHtml,
  fetchJson,
  getPublicBaseUrl,
  getServerBaseUrl,
  resolveUrl,
} from "./api";

type RichText = {
  processed?: string | null;
  value?: string | null;
};
type CampoNormatividad =
  | "field_normatividad_leyes"
  | "field_normatividad_decretos"
  | "field_normatividad_resoluciones"
  | "field_normatividad_circulares"
  | "field_normatividad_institucional";
type CampoProcesosDocumentos =
  | "field_procesos_y_procedimientos"
  | "field_documentos_guia"
  | CampoNormatividad;
type ProcesosDocumentosResource = {
  attributes?: Partial<Record<CampoProcesosDocumentos, RichText | null>>;
};
type ProcesosDocumentosResponse = {
  data?: ProcesosDocumentosResource[];
};

type ListaItem = {
  title: string;
  description?: string;
  url: string | null;
};
export type NormatividadCategory = {
  id: CampoNormatividad;
  title: string;
  items: ListaItem[];
};
export type ProcesosDocumentosNormatividad = {
  procesosHtml: string | null;
  documentosGuia: ListaItem[];
  normatividad: NormatividadCategory[];
};

const CATEGORIAS_NORMATIVIDAD: readonly {
  id: CampoNormatividad;
  title: string;
}[] = [
  { id: "field_normatividad_leyes", title: "Leyes" },
  { id: "field_normatividad_decretos", title: "Decretos" },
  { id: "field_normatividad_resoluciones", title: "Resoluciones" },
  { id: "field_normatividad_circulares", title: "Circulares" },
  {
    id: "field_normatividad_institucional",
    title: "Normatividad institucional",
  },
];

function htmlParaRenderizar(html: string): string {
  let resultado = html;
  // Drupal puede escapar el contenido una o más veces según el formato del
  // campo. Se desescapa solo cuando realmente hay una etiqueta HTML escapada.
  for (let intento = 0; intento < 3; intento += 1) {
    if (!/(?:&amp;)*&lt;\/?[a-z][\s\S]*?(?:&amp;)*&gt;/i.test(resultado)) {
      break;
    }
    resultado = resultado
      .replace(/&amp;lt;/gi, "&lt;")
      .replace(/&amp;gt;/gi, "&gt;")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/&quot;/gi, '"')
      .replace(/&#39;|&#x27;/gi, "'");
  }
  return resultado;
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&#x27;/gi, "'")
    .replace(/&#(x[\da-f]+|\d+);?/gi, (_match, code: string) => {
      const value = code.toLowerCase().startsWith("x")
        ? Number.parseInt(code.slice(1), 16)
        : Number.parseInt(code, 10);
      return Number.isNaN(value) ? "" : String.fromCodePoint(value);
    });
}

function textoVisible(html: string): string {
  return decodeHtmlEntities(html.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
}

function textoDeEtiqueta(html: string, etiqueta: string): string | null {
  const match = html.match(
    new RegExp(`<${etiqueta}\\b[^>]*>([\\s\\S]*?)<\\/${etiqueta}>`, "i"),
  );
  const texto = match ? textoVisible(match[1]) : "";
  return texto || null;
}

function hrefDelItem(html: string): string | null {
  const enlace = html.match(/<a\b[^>]*>/i)?.[0];
  const match = enlace?.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
  // El href viene como atributo HTML: "&amp;" debe volver a ser "&" para que
  // la URL conserve sus parámetros de consulta.
  const href = decodeHtmlEntities(match?.[1] ?? match?.[2] ?? match?.[3] ?? "").trim();
  if (!href) return null;
  if (/^(?:#|mailto:|tel:|data:|javascript:)/i.test(href)) return href;
  return resolveUrl(href, getPublicBaseUrl());
}

function parsearLista(html: string | null): ListaItem[] {
  if (!html) return [];
  const items: ListaItem[] = [];
  for (const match of html.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)) {
    const contenido = match[1];
    const title =
      textoDeEtiqueta(contenido, "strong") ??
      textoVisible(contenido.replace(/<em\b[^>]*>[\s\S]*?<\/em>/gi, ""));
    if (!title) continue;
    const description = textoDeEtiqueta(contenido, "em") ?? undefined;
    items.push({ title, description, url: hrefDelItem(contenido) });
  }
  return items;
}

function htmlDelCampo(campo: RichText | null | undefined): string | null {
  const contenido = campo?.processed ?? campo?.value;
  if (!contenido?.trim()) return null;
  const html = absolutizarHtml(htmlParaRenderizar(contenido));
  return textoVisible(html) ? html : null;
}

export async function getProcesosDocumentosNormatividad(): Promise<ProcesosDocumentosNormatividad | null> {
  const url = new URL(
    "/jsonapi/node/procesos_documentos_y_normativid",
    getServerBaseUrl(),
  );
  url.searchParams.set("filter[status]", "1");
  try {
    const response = await fetchJson<ProcesosDocumentosResponse>(url);
    const attributes = response.data?.[0]?.attributes;
    if (!attributes) return null;

    const procesosHtml = htmlDelCampo(
      attributes.field_procesos_y_procedimientos,
    );
    const documentosGuia = parsearLista(
      htmlDelCampo(attributes.field_documentos_guia),
    );
    const normatividad = CATEGORIAS_NORMATIVIDAD.map((categoria) => ({
      ...categoria,
      items: parsearLista(htmlDelCampo(attributes[categoria.id])),
    }));

    if (
      !procesosHtml &&
      documentosGuia.length === 0 &&
      normatividad.every((categoria) => categoria.items.length === 0)
    ) {
      return null;
    }
    return { procesosHtml, documentosGuia, normatividad };
  } catch (error) {
    console.error(
      "No se pudo cargar Procesos, documentos y normatividad:",
      error,
    );
    return null;
  }
}

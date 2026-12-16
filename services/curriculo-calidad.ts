import "server-only";

import { absolutizarHtml, fetchJson, getPublicBaseUrl, getServerBaseUrl, resolveUrl } from "./api";
import { slugFiltro } from "@/lib/filtros";

/**
 * El nodo "aboutus" de inicio se identifica por el término de
 * `field_publicacion_realizada_por` (vocabulario `area`), no por su UUID, que
 * cambia entre entornos. Se compara por slug, así que no importan acentos ni
 * mayúsculas.
 */
const PUBLICADO_POR_SLUG = "curriculo-y-calidad";

type FileReference = {
  id?: string;
  meta?: { alt?: string };
};

type Resource = {
  attributes?: {
    title?: string;
    field_contacto_oficina?: RichText;
    field_sobre_nosotros_texto?: RichText;
  };
  relationships?: {
    field_hero_imagen?: { data?: FileReference | null };
    field_sobre_nostros_imagen?: { data?: FileReference | null };
    field_publicacion_realizada_por?: {
      data?: { id?: string } | { id?: string }[] | null;
    };
  };
};

type RichText = {
  processed?: string;
  value?: string;
};

type FileResource = {
  type?: string;
  id?: string;
  attributes?: { uri?: { url?: string }; name?: string };
};

type AboutUsResponse = {
  data?: Resource[];
  included?: FileResource[];
};

/**
 * Algunos formatos de texto de Drupal devuelven el HTML introducido por el
 * usuario escapado (`&lt;p&gt;...`). Como estos campos se renderizan como HTML
 * en la página, solo desescapamos cuando detectamos una etiqueta escapada.
 * El resto de entidades (`&amp;`, por ejemplo) se conserva para no alterar
 * contenido normal.
 */
function htmlParaRenderizar(html: string): string {
  if (!/&lt;\/?[a-z][^&]*?&gt;/i.test(html)) {
    return html;
  }

  return html
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&#x27;/gi, "'");
}

export type CurriculoCalidadPage = {
  title: string;
  heroImageUrl: string | null;
  heroImageAlt: string;
  aboutHtml: string;
  aboutImageUrl: string | null;
  aboutImageAlt: string;
  contactHtml: string;
  address: string;
};

const ADDRESS = "Calle 13 # 31 -75 - Aduanilla de Paiba";

function getFileUrl(
  response: AboutUsResponse,
  reference: FileReference | null | undefined,
): string | null {
  const file = response.included?.find(
    (item) => item.type === "file--file" && item.id === reference?.id,
  );

  return resolveUrl(file?.attributes?.uri?.url, getPublicBaseUrl());
}

export async function getCurriculoCalidadPage(): Promise<CurriculoCalidadPage | null> {
  const url = new URL("/jsonapi/node/aboutus", getServerBaseUrl());
  url.searchParams.set("filter[status]", "1");
  url.searchParams.set(
    "include",
    "field_hero_imagen,field_sobre_nostros_imagen,field_publicacion_realizada_por",
  );

  let response: AboutUsResponse;
  try {
    response = await fetchJson<AboutUsResponse>(url);
  } catch (error) {
    console.error("No se pudo cargar Currículo y calidad desde Drupal:", error);
    return null;
  }

  const nombreTermino = (id: string | undefined) => {
    if (!id) return null;
    const term = response.included?.find(
      (item) => item.type?.startsWith("taxonomy_term--") && item.id === id,
    );
    return term?.attributes?.name ?? null;
  };

  const resource = (response.data ?? []).find((nodo) => {
    const data = nodo.relationships?.field_publicacion_realizada_por?.data;
    const refs = Array.isArray(data) ? data : data ? [data] : [];
    return refs.some((ref) => slugFiltro(nombreTermino(ref.id)) === PUBLICADO_POR_SLUG);
  });

  const attributes = resource?.attributes;
  const relationships = resource?.relationships;

  const aboutText = attributes?.field_sobre_nosotros_texto?.processed;
  const contactText = attributes?.field_contacto_oficina?.processed;

  if (!aboutText || !contactText) {
    return null;
  }

  const heroReference = relationships?.field_hero_imagen?.data;
  const aboutReference = relationships?.field_sobre_nostros_imagen?.data;

  return {
    title: attributes.title || "Currículo y calidad",
    heroImageUrl: getFileUrl(response, heroReference),
    heroImageAlt: heroReference?.meta?.alt || "Universidad Distrital",
    aboutHtml: absolutizarHtml(htmlParaRenderizar(aboutText)),
    aboutImageUrl: getFileUrl(response, aboutReference),
    aboutImageAlt: aboutReference?.meta?.alt || "Currículo y calidad",
    contactHtml: absolutizarHtml(htmlParaRenderizar(contactText)),
    address: ADDRESS,
  };
}

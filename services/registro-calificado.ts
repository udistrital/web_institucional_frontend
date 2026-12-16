import "server-only";

import { absolutizarHtml, fetchJson, getServerBaseUrl } from "./api";

type RichText = {
  processed?: string | null;
  value?: string | null;
};

type RegistroCalificadoResource = {
  attributes?: {
    field_que_es_registro_calificado?: RichText | null;
    field_tabla_1?: RichText | null;
    field_tabla_2?: RichText | null;
    field_nota_registro_calificado?: RichText | null;
  };
};

type RegistroCalificadoLegacyResource = {
  attributes?: {
    field_registrocalificado_content?: RichText | null;
  };
};

type RegistroCalificadoResponse<T> = {
  data?: T[];
};

export type RegistroCalificadoContent =
  | {
      tipo: "separado";
      introduccionHtml: string;
      tabla1Html: string;
      tabla2Html: string;
      notaHtml: string;
    }
  | {
      tipo: "legado";
      contentHtml: string;
    };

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

function htmlDelCampo(campo: RichText | null | undefined): string | null {
  const contenido = campo?.processed ?? campo?.value;
  if (!contenido?.trim()) return null;
  return absolutizarHtml(htmlParaRenderizar(contenido));
}

async function getContenidoLegado(): Promise<RegistroCalificadoContent | null> {
  const url = new URL(
    "/jsonapi/node/registro_calificado_contenido",
    getServerBaseUrl(),
  );
  url.searchParams.set("filter[status]", "1");

  try {
    const response = await fetchJson<
      RegistroCalificadoResponse<RegistroCalificadoLegacyResource>
    >(url);
    const content = htmlDelCampo(
      response.data?.[0]?.attributes?.field_registrocalificado_content,
    );

    return content ? { tipo: "legado", contentHtml: content } : null;
  } catch (error) {
    console.error("No se pudo cargar el contenido legado de registro calificado:", error);
    return null;
  }
}

/**
 * Obtiene los cuatro campos separados de Drupal. El recurso legado se usa
 * solo como compatibilidad cuando el nodo nuevo no está disponible o está
 * incompleto.
 */
export async function getRegistroCalificadoContent(): Promise<RegistroCalificadoContent | null> {
  const url = new URL(
    "/jsonapi/node/que_es_el_registro_calificado",
    getServerBaseUrl(),
  );
  url.searchParams.set("filter[status]", "1");

  try {
    const response = await fetchJson<
      RegistroCalificadoResponse<RegistroCalificadoResource>
    >(url);
    const attributes = response.data?.[0]?.attributes;
    const introduccionHtml = htmlDelCampo(attributes?.field_que_es_registro_calificado);
    const tabla1Html = htmlDelCampo(attributes?.field_tabla_1);
    const tabla2Html = htmlDelCampo(attributes?.field_tabla_2);
    const notaHtml = htmlDelCampo(attributes?.field_nota_registro_calificado);

    if (introduccionHtml && tabla1Html && tabla2Html && notaHtml) {
      return {
        tipo: "separado",
        introduccionHtml,
        tabla1Html,
        tabla2Html,
        notaHtml,
      };
    }
  } catch (error) {
    console.error("No se pudo cargar el contenido nuevo de registro calificado:", error);
  }

  return getContenidoLegado();
}

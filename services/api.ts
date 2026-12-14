import "server-only";

export function getServerBaseUrl(): string {
  const isDocker = Boolean(
    process.env.DRUPAL_BASE_URL &&
      !process.env.NEXT_PUBLIC_DRUPAL_BASE_URL?.includes("localhost"),
  );

  return (
    (isDocker
      ? process.env.DRUPAL_BASE_URL
      : process.env.NEXT_PUBLIC_DRUPAL_BASE_URL) ||
    process.env.DRUPAL_BASE_URL ||
    "http://localhost:8080"
  );
}

export function getPublicBaseUrl(): string {
  return process.env.NEXT_PUBLIC_DRUPAL_BASE_URL || getServerBaseUrl();
}

export function getFetchOptions(): RequestInit {
  return process.env.NODE_ENV === "development"
    ? { cache: "no-store" }
    : { next: { revalidate: 3600 } };
}

export function resolveUrl(path: string | undefined, baseUrl: string): string | null {
  if (!path) return null;

  try {
    return new URL(path, baseUrl).toString();
  } catch {
    return null;
  }
}

function getJsonApiErrorDetail(body: string): string | null {
  let payload: unknown;

  try {
    payload = JSON.parse(body);
  } catch (error) {
    if (error instanceof SyntaxError) return null;
    throw error;
  }

  if (
    typeof payload !== "object" ||
    payload === null ||
    !("errors" in payload) ||
    !Array.isArray(payload.errors)
  ) {
    return null;
  }

  const details = payload.errors.flatMap((item: unknown) => {
    if (
      typeof item === "object" &&
      item !== null &&
      "detail" in item &&
      typeof item.detail === "string"
    ) {
      return [item.detail];
    }

    return [];
  });
  const detail = details.join("; ").replace(/\s+/g, " ").trim();

  return detail ? detail.slice(0, 500) : null;
}

/**
 * Reescribe los `src`/`href` relativos (p. ej. "/sites/default/files/...") de
 * un HTML con formato de Drupal a URLs absolutas contra el host público de
 * Drupal. Así las imágenes y enlaces del cuerpo apuntan al backend y no al
 * origen del frontend. Los enlaces que ya son absolutos (http, mailto, #, etc.)
 * se dejan intactos.
 */
export function absolutizarHtml(html: string, baseUrl: string = getPublicBaseUrl()): string {
  if (!html) return html;

  return html.replace(
    /(\b(?:src|href)\s*=\s*)(["'])(\/[^"']*)\2/gi,
    (_match, atributo: string, comilla: string, ruta: string) => {
      // Ignora rutas protocol-relative ("//cdn...") que no son del backend.
      if (ruta.startsWith("//")) return `${atributo}${comilla}${ruta}${comilla}`;
      const absoluta = resolveUrl(ruta, baseUrl) ?? ruta;
      return `${atributo}${comilla}${absoluta}${comilla}`;
    },
  );
}

export async function fetchJson<T>(url: URL | string, options?: RequestInit): Promise<T> {
  const response = await fetch(url.toString(), options ?? getFetchOptions());
  if (!response.ok) {
    const body = await response.text();
    const detail = getJsonApiErrorDetail(body);
    const contentType = response.headers.get("content-type");
    const responseType = contentType ? ` (${contentType})` : "";
    const errorDetail = detail ? `: ${detail}` : ".";
    const endpointOrigin = new URL(response.url).origin;

    throw new Error(
      `El endpoint de ${endpointOrigin} respondió con HTTP ${response.status}${responseType}${errorDetail}`,
    );
  }

  return (await response.json()) as T;
}

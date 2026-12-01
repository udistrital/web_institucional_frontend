import "server-only";

import { absolutizarHtml, fetchJson, getPublicBaseUrl, getServerBaseUrl, resolveUrl } from "./api";

const ABOUT_US_UUID = "92b8703e-c8fd-4447-92a1-223ef1a0bd4d";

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
  };
};

type RichText = {
  processed?: string;
  value?: string;
};

type FileResource = {
  type?: string;
  id?: string;
  attributes?: { uri?: { url?: string } };
};

type AboutUsResponse = {
  data?: Resource;
  included?: FileResource[];
};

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
  const url = new URL(
    `/jsonapi/node/aboutus/${ABOUT_US_UUID}`,
    getServerBaseUrl(),
  );
  url.searchParams.set("include", "field_hero_imagen,field_sobre_nostros_imagen");

  const response = await fetchJson<AboutUsResponse>(url);
  const resource = response.data;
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
    aboutHtml: absolutizarHtml(aboutText),
    aboutImageUrl: getFileUrl(response, aboutReference),
    aboutImageAlt: aboutReference?.meta?.alt || "Currículo y calidad",
    contactHtml: absolutizarHtml(contactText),
    address: ADDRESS,
  };
}

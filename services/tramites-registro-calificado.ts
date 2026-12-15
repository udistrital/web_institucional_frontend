import "server-only";
import { absolutizarHtml, fetchJson, getServerBaseUrl } from "./api";
type RichText = {
  processed?: string | null;
  value?: string | null;
};
type CampoRequerimiento =
  | "field_obtener_rc"
  | "field_renovar_rc"
  | "field_modificar_rc";
type TramitesResource = {
  attributes?: Partial<Record<CampoRequerimiento, RichText | null>>;
};
type TramitesResponse = {
  data?: TramitesResource[];
};
export type RequerimientoRegistroCalificado = {
  id: CampoRequerimiento;
  label: string;
  contentHtml: string;
};
const CAMPOS_REQUERIMIENTOS: readonly {
  id: CampoRequerimiento;
  label: string;
}[] = [
  { id: "field_obtener_rc", label: "Obtener el registro calificado" },
  { id: "field_renovar_rc", label: "Renovar el registro calificado" },
  { id: "field_modificar_rc", label: "Modificar el registro calificado" },
];
function htmlDelCampo(campo: RichText | null | undefined): string | null {
  const contenido = campo?.processed ?? campo?.value;
  if (!contenido?.trim()) return null;
  return absolutizarHtml(contenido);
}
export async function getTramitesRegistroCalificado(): Promise<
  RequerimientoRegistroCalificado[]
> {
  const url = new URL(
    "/jsonapi/node/tramites_registro_calificado",
    getServerBaseUrl(),
  );
  url.searchParams.set("filter[status]", "1");
  try {
    const response = await fetchJson<TramitesResponse>(url);
    const attributes = response.data?.[0]?.attributes;
    if (!attributes) return [];
    return CAMPOS_REQUERIMIENTOS.flatMap((campo) => {
      const contentHtml = htmlDelCampo(attributes[campo.id]);
      return contentHtml ? [{ ...campo, contentHtml }] : [];
    });
  } catch (error) {
    console.error(
      "No se pudieron cargar los requerimientos de registro calificado:",
      error,
    );
    return [];
  }
}

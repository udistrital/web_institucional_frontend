import { getPerfilesPorArea } from "@/services/perfiles";
import { slugFiltro } from "@/lib/filtros";
import Perfiles, { type PerfilesProps } from "./perfiles";

type PerfilesPorAreaProps = Omit<PerfilesProps, "perfiles" | "id"> & {
  /**
   * Página o sección donde se usa el componente, por ejemplo
   * `"curriculo-calidad"`. Debe coincidir con un término del vocabulario
   * `cyc_perfiles` de Drupal (se compara por slug, sin acentos).
   */
  area: string;
};

/**
 * Perfiles de una página según la taxonomía de Drupal.
 *
 * Primero revisa si la taxonomía tiene un término para `area`. Si no lo tiene,
 * o si ningún perfil lo usa, no muestra nada. Es un Server Component: se usa
 * directamente dentro de cualquier página del servidor.
 */
export default async function PerfilesPorArea({ area, ...props }: PerfilesPorAreaProps) {
  const perfiles = await getPerfilesPorArea(area);

  return <Perfiles id={`perfiles-${slugFiltro(area)}`} perfiles={perfiles} {...props} />;
}

/**
 * Mapeo tipo de nodo → icono de `lucide`.
 *
 * `lucide` (paquete vanilla, ya en dependencias) exporta los *datos* de cada
 * icono como `LucideNode` (lista de `[etiqueta, atributos]`), no componentes de
 * React. Se importan SOLO los iconos usados aquí para no inflar el bundle, y se
 * pintan con el helper `LucideIcon` del componente. No se añade ninguna
 * dependencia nueva.
 *
 * La elección de cada icono busca comunicar la naturaleza del órgano de un
 * vistazo (gobierno colegiado, dirección, academia, administración, etc.).
 */
import {
  Landmark,
  Crown,
  Building2,
  GraduationCap,
  Briefcase,
  Boxes,
  FlaskConical,
  Network,
  School,
  Radio,
} from "lucide";
import type { TipoNodoOrg } from "./types";

/** Forma de los iconos del paquete `lucide`: lista de [etiqueta, atributos]. */
export type LucideNode = ReadonlyArray<
  readonly [string, Record<string, string | number | undefined>]
>;

/** Icono por tipo de nodo (ver justificación en el encabezado). */
export const ICONO_TIPO: Record<TipoNodoOrg, LucideNode> = {
  consejo: Landmark as LucideNode, // órgano colegiado de gobierno
  rectoria: Crown as LucideNode, // máxima dirección ejecutiva
  vicerrectoria: Building2 as LucideNode, // gran unidad de dirección
  facultad: GraduationCap as LucideNode, // unidad académica
  oficina: Briefcase as LucideNode, // dependencia administrativa
  unidad: Boxes as LucideNode, // unidad operativa/servicios
  instituto: FlaskConical as LucideNode, // investigación
  centro: Network as LucideNode, // articulación/extensión
  escuela: School as LucideNode, // formación
  emisora: Radio as LucideNode, // medio de comunicación
};

import {
  ChartLine,
  FilePen,
  Lightbulb,
  Rocket,
  Route,
  Share2,
  UsersRound,
} from "lucide";

import type { LucideNode } from "./lucide-icon";

export type Purpose = {
  id: string;
  number: string;
  /** Frase inicial en negrilla. También es el título visible en el diagrama. */
  title: string;
  /** Resto de la oración, que continúa después del título. */
  description: string;
  icon: LucideNode;
  /** Color de relleno: escala derivada del rojo institucional (#8c1919). */
  color: string;
  /** Color de texto con contraste AA sobre `color`. */
  textColor: string;
};

const LIGHT_TEXT = "#ffffff";
const DARK_TEXT = "#1a1a1a";

/**
 * Los 7 propósitos del Subsistema de Currículo y Calidad, en orden.
 * La escala va del rojo institucional (01) a un tono salmón (07).
 */
export const PURPOSES: readonly Purpose[] = [
  {
    id: "insumos",
    number: "01",
    title: "Generar insumos",
    description:
      "de análisis y reflexión curricular que permita al Consejo Académico tomar decisiones y definir políticas académicas de direccionamiento y mejoramiento del desarrollo de los Proyectos Curriculares o Programas Académicos.",
    icon: Lightbulb,
    color: "#8c1919",
    textColor: LIGHT_TEXT,
  },
  {
    id: "proyectos",
    number: "02",
    title: "Promover proyectos o lineamientos",
    description:
      "necesarios para el mejoramiento, funcionamiento y actualización de programas, normativas y políticas institucionales en armonización con la gestión académica, la ampliación de cobertura, la dinamización y la flexibilidad curricular sugeridas por las facultades en respuesta a las necesidades y a los resultados de procesos de autorregulación y autoevaluación de los programas.",
    icon: UsersRound,
    color: "#9b2a28",
    textColor: LIGHT_TEXT,
  },
  {
    id: "politica-curricular",
    number: "03",
    title: "Proponer al Consejo Académico",
    description:
      "la actualización y armonización de la Política Curricular Institucional de los programas que integran la oferta académica de la Universidad, en coherencia con el Proyecto Universitario Institucional, con los retos y cambios nacionales e internacionales para la formación en educación superior.",
    icon: ChartLine,
    color: "#aa3c37",
    textColor: LIGHT_TEXT,
  },
  {
    id: "recomendaciones",
    number: "04",
    title: "Recomendar al Consejo Académico",
    description:
      "o Consejos de Facultad los ajustes, reformas, cierres o apertura de Proyectos Curriculares o Programas Académicos, basados en criterios de factibilidad, pertinencia académica, ciclo de vida de los programas y condiciones administrativas.",
    icon: FilePen,
    color: "#b84e46",
    textColor: LIGHT_TEXT,
  },
  {
    id: "rutas",
    number: "05",
    title: "Consolidar rutas y metodologías",
    description:
      "para el diseño, gestión y autoevaluación de los Proyectos Curriculares o Programas Académicos, orientadas hacia la búsqueda permanente de la calidad.",
    icon: Route,
    color: "#d0766b",
    textColor: DARK_TEXT,
  },
  {
    id: "mecanismos",
    number: "06",
    title: "Generar los mecanismos internos",
    description:
      "que permitan la participación de los grupos de interés en los procesos continuos de autoevaluación y autorregulación de la Universidad, de los Proyectos Curriculares o Programas Académicos, así como las estrategias que permitan el fortalecimiento de la identidad institucional.",
    icon: Rocket,
    color: "#e18e7f",
    textColor: DARK_TEXT,
  },
  {
    id: "cultura",
    number: "07",
    title: "Promover la cultura",
    description:
      "de la autorregulación y autoevaluación como medio para asegurar el cumplimiento de las condiciones de calidad institucionales.",
    icon: Share2,
    color: "#f2a594",
    textColor: DARK_TEXT,
  },
];

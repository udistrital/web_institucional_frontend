/**
 * Contenido estático de la página de Currículo y Calidad.
 *
 * Sigue el precedente de `app/nuestra-universidad/sobre-nosotros/content.ts`:
 * información institucional de baja variación que se mantiene en el repositorio
 * en lugar de consumirse desde Drupal.
 *
 * TODO(content): reemplazar los textos placeholder por el contenido real de cada
 * pestaña (comité institucional, registro calificado, acreditación y gestión
 * curricular) y las URLs de los documentos Daruma de "Procesos SIGUD".
 */

export type SectionId =
  | "inicio"
  | "comite-institucional"
  | "registro-calificado"
  | "acreditacion"
  | "gestion-curricular"
  | "procesos-sigud";

export type SectionLink = {
  id: SectionId;
  label: string;
};

export const SECTIONS: SectionLink[] = [
  { id: "inicio", label: "Inicio" },
  { id: "comite-institucional", label: "Comité institucional" },
  { id: "registro-calificado", label: "Registro calificado" },
  { id: "acreditacion", label: "Acreditación" },
  { id: "gestion-curricular", label: "Gestión curricular" },
  { id: "procesos-sigud", label: "Procesos SIGUD" },
];

/* ------------------------------------------------------------------ */
/* 2. Comité institucional                                            */
/* ------------------------------------------------------------------ */

export type ComiteSeccion = {
  id: "nuestra-gestion" | "equipo-trabajo" | "estadisticas" | "comunicaciones";
  label: string;
};

export const COMITE_SECCIONES: ComiteSeccion[] = [
  { id: "nuestra-gestion", label: "Nuestra gestión" },
  { id: "equipo-trabajo", label: "Equipo de trabajo" },
  { id: "estadisticas", label: "Estadísticas" },
  { id: "comunicaciones", label: "Comunicaciones" },
];

export const COMITE_INTRO: string[] = [
  "TODO(content): texto introductorio del Comité Institucional de Currículo y Calidad.",
  "Describa aquí las funciones, composición y alcance del comité, así como su marco normativo.",
];

/* ------------------------------------------------------------------ */
/* 3. Registro calificado                                              */
/* ------------------------------------------------------------------ */

export type RegistroSeccion = {
  id:
    | "programas-registro"
    | "que-es"
    | "requerimientos"
    | "procesos-documentos-normatividad";
  label: string;
  children?: Array<{
    id: "procesos-procedimientos" | "documentos-guia" | "normatividad";
    label: string;
  }>;
};

export const REGISTRO_SECCIONES: RegistroSeccion[] = [
  { id: "programas-registro", label: "Programas con registro calificado" },
  { id: "que-es", label: "¿Qué es el registro calificado?" },
  { id: "requerimientos", label: "Requerimientos para el trámite del registro calificado" },
  {
    id: "procesos-documentos-normatividad",
    label: "Procesos, documentos y normatividad",
    children: [
      { id: "procesos-procedimientos", label: "Procesos y procedimientos" },
      { id: "documentos-guia", label: "Documentos guía" },
      { id: "normatividad", label: "Normatividad" },
    ],
  },
];

export type RegistroDocumentacionPestana = {
  id: "procesos-procedimientos" | "documentos-guia" | "normatividad";
  label: string;
  contentHtml: string;
};

// TODO(content): reemplazar el texto provisional por el contenido definitivo
// (o por los datos de Drupal cuando exista el tipo de contenido).
export const REGISTRO_DOCUMENTACION_PESTANAS: RegistroDocumentacionPestana[] = [
  {
    id: "procesos-procedimientos",
    label: "Procesos y procedimientos",
    contentHtml: "<p>TODO(content): procesos y procedimientos del registro calificado.</p>",
  },
  {
    id: "documentos-guia",
    label: "Documentos guía",
    contentHtml: "<p>TODO(content): documentos guía del registro calificado.</p>",
  },
  {
    id: "normatividad",
    label: "Normatividad",
    contentHtml: "<p>TODO(content): normatividad del registro calificado.</p>",
  },
];

export const REGISTRO_CALIFICADO_INTRO: string[] = [
  "TODO(content): texto introductorio sobre el registro calificado de programas.",
];

export const REGISTRO_CALIFICADO_PUNTOS: string[] = [
  "TODO(content): requisitos para obtener el registro calificado.",
  "TODO(content): vigencia y condiciones de renovación.",
  "TODO(content): rol del Subsistema de Currículo y Calidad en el proceso.",
];

/* ------------------------------------------------------------------ */
/* 4. Acreditación                                                    */
/* ------------------------------------------------------------------ */

export type AcreditacionSeccion = {
  id:
    | "programas-acreditacion"
    | "que-es-acreditacion"
    | "requerimientos-acreditacion"
    | "procesos-documentos-normatividad-acreditacion";
  label: string;
  children?: Array<{
    id:
      | "procesos-procedimientos-acreditacion"
      | "documentos-guia-acreditacion"
      | "normatividad-acreditacion";
    label: string;
  }>;
};

export const ACREDITACION_SECCIONES: AcreditacionSeccion[] = [
  {
    id: "programas-acreditacion",
    label: "Programas con acreditación de alta calidad",
  },
  {
    id: "que-es-acreditacion",
    label: "¿Qué es la acreditación de alta calidad?",
  },
  {
    id: "requerimientos-acreditacion",
    label: "Requerimientos para acreditación",
  },
  {
    id: "procesos-documentos-normatividad-acreditacion",
    label: "Procesos, documentos y normatividad",
    children: [
      {
        id: "procesos-procedimientos-acreditacion",
        label: "Procesos y procedimientos",
      },
      { id: "documentos-guia-acreditacion", label: "Documentos guía" },
      { id: "normatividad-acreditacion", label: "Normatividad" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* 5. Gestión curricular                                              */
/* ------------------------------------------------------------------ */

export const GESTION_CURRICULAR_INTRO: string[] = [
  "TODO(content): texto introductorio sobre la gestión curricular.",
];

export const GESTION_CURRICULAR_DOCUMENTOS: string[] = [
  "TODO(content): documentos y formatos de gestión curricular.",
  "TODO(content): guías para la formulación y ajuste de planes de estudio.",
  "TODO(content): procedimientos de aprobación curricular.",
];

/* ------------------------------------------------------------------ */
/* 6. Procesos SIGUD                                                  */
/* ------------------------------------------------------------------ */

export type SigudDocumento = {
  id: string;
  label: string;
  url: string;
  embeddable: boolean;
};

// TODO(content): reemplazar las URLs por los documentos Daruma correspondientes
// al Subsistema de Currículo y Calidad.
export const SIGUD_DOCUMENTOS: SigudDocumento[] = [
  {
    id: "gestion-curriculo",
    label: "Gestión del Currículo",
    url: "https://udistrital.darumasoftware.com/app.php/staff/document/viewPublic?index=0",
    embeddable: true,
  },
  {
    id: "registro-calificado-proceso",
    label: "Registro calificado",
    url: "https://udistrital.darumasoftware.com/app.php/staff/document/viewPublic?index=0",
    embeddable: true,
  },
  {
    id: "acreditacion-proceso",
    label: "Acreditación",
    url: "https://udistrital.darumasoftware.com/app.php/staff/document/viewPublic?index=0",
    embeddable: true,
  },
];

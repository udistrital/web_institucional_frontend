/**
 * Árbol de datos del Organigrama General de la Universidad Distrital.
 *
 * Refleja la ESTRUCTURA VERSIÓN 6 del Organigrama General (Acuerdo 015 de 2026
 * del Consejo Superior Universitario). La jerarquía, la ubicación de cada
 * dependencia y su COLOR provienen de la imagen oficial de esa versión; los
 * textos de `descripcion` y `responsable` son DATOS DE PRUEBA (placeholders
 * realistas en español), a la espera del contenido definitivo de la OAP.
 *
 * Alcance: la actualización a la Versión 6 (tres nuevas vicerrectorías,
 * re-tipado de nodos y campos `relacion`/`ubicacion`/`color`/`enTransicion`) fue
 * AUTORIZADA expresamente por el usuario como parte del rediseño. La fuente
 * "Acuerdo 015 de 2026 del CSU" proviene literalmente del PDF oficial de la
 * Versión 6 entregado por el usuario y es correcta (no es una fecha a futuro).
 *
 * Convenciones representadas en los datos (el render las traduce a estilo):
 * - `color` → color del borde de la tarjeta y del icono, tomado de la imagen
 *   oficial: `rojo` (control), `dorado` (gobierno/staff dorado), `cian`
 *   (oficinas/unidades administrativas), `verde` (académicas/facultades/
 *   institutos/escuelas/centros).
 * - `relacion: "asesoria"` → conector punteado (línea de asesoría): los tres
 *   consejos que asesoran al CSU y las oficinas asesoras de Planeación y de
 *   Tecnologías e Información.
 * - `ubicacion: "izquierda" | "derecha"` → sitúa los órganos de staff a los
 *   costados de Rectoría (izquierda: control y asesoras; derecha: Secretaría
 *   General, Jurídica y unidades). Las vicerrectorías van `abajo`.
 * - `enTransicion: true` → "Período de transición (Art. 96 Acuerdo 04 del CSU
 *   de 2025)": Oficina Asesora de Planeación, Oficina de Bienestar Universitario
 *   y Vicerrectoría Administrativa y Financiera. El render muestra un asterisco
 *   y la leyenda en el detalle.
 *
 * El campo opcional `href` se omite a propósito: no hay destinos reales todavía.
 *
 * Se mantiene aislado de `content.ts` (metadatos de secciones y descargas)
 * porque es un dominio distinto y el usuario lo editará directamente aquí.
 */

import type { NodoOrganigrama } from "@/components/common/org-chart/types";

export const ORGANIGRAMA_GENERAL: NodoOrganigrama = {
  id: "csu",
  nombre: "Consejo Superior Universitario",
  tipo: "consejo",
  color: "dorado",
  descripcion:
    "Máximo órgano de dirección y gobierno de la Universidad; define las políticas institucionales y expide los estatutos.",
  responsable: "Presidencia del Consejo Superior Universitario",
  hijos: [
    // --- Consejos en línea de ASESORÍA del CSU (conector punteado, dorado) ---
    {
      id: "consejo-academico",
      nombre: "Consejo Académico",
      tipo: "consejo",
      color: "dorado",
      relacion: "asesoria",
      descripcion:
        "Órgano colegiado de orientación académica; asesora al CSU en docencia, investigación y extensión.",
      responsable: "Secretaría del Consejo Académico",
    },
    {
      id: "consejo-participacion",
      nombre: "Consejo de Participación Universitaria",
      tipo: "consejo",
      color: "dorado",
      relacion: "asesoria",
      descripcion:
        "Instancia de participación de la comunidad universitaria en las decisiones institucionales.",
      responsable: "Secretaría del Consejo de Participación Universitaria",
    },
    {
      id: "consejo-gestion",
      nombre: "Consejo de Gestión Institucional",
      tipo: "consejo",
      color: "dorado",
      relacion: "asesoria",
      descripcion:
        "Órgano de articulación de la gestión administrativa y financiera de la Universidad.",
      responsable: "Secretaría del Consejo de Gestión Institucional",
    },
    // --- Rectoría (línea de autoridad del CSU, dorada) ---
    {
      id: "rectoria",
      nombre: "Rectoría",
      tipo: "rectoria",
      color: "dorado",
      descripcion:
        "Dirección ejecutiva de la Universidad; representa legalmente a la institución y coordina su funcionamiento general.",
      responsable: "Despacho del Rector",
      hijos: [
        // --- Staff a la IZQUIERDA de Rectoría ---
        {
          id: "control-interno",
          nombre: "Oficina de Control Interno",
          tipo: "oficina",
          color: "rojo",
          ubicacion: "izquierda",
          descripcion:
            "Evalúa de forma independiente el sistema de control interno y la gestión institucional.",
          responsable: "Jefatura de Control Interno",
        },
        {
          id: "control-interno-disciplinario",
          nombre: "Oficina de Control Interno Disciplinario",
          tipo: "oficina",
          color: "rojo",
          ubicacion: "izquierda",
          descripcion:
            "Adelanta las actuaciones disciplinarias frente a los servidores públicos de la Universidad.",
          responsable: "Jefatura de Control Interno Disciplinario",
        },
        {
          id: "oap",
          nombre: "Oficina Asesora de Planeación",
          tipo: "oficina",
          color: "dorado",
          ubicacion: "izquierda",
          relacion: "asesoria",
          enTransicion: true,
          descripcion:
            "Formula y hace seguimiento a la planeación estratégica, los proyectos de inversión y la estructura organizacional.",
          responsable: "Jefatura de la Oficina Asesora de Planeación",
        },
        {
          id: "oati",
          nombre: "Oficina Asesora de Tecnologías e Información",
          tipo: "oficina",
          color: "cian",
          ubicacion: "izquierda",
          relacion: "asesoria",
          descripcion:
            "Define las políticas y servicios de tecnologías de la información y las comunicaciones de la Universidad.",
          responsable: "Jefatura de Tecnologías e Información",
        },
        // --- Staff a la DERECHA de Rectoría ---
        {
          id: "secretaria-general",
          nombre: "Secretaría General",
          tipo: "oficina",
          color: "dorado",
          ubicacion: "derecha",
          descripcion:
            "Custodia los actos administrativos, da fe pública institucional y coordina la gestión documental.",
          responsable: "Despacho de la Secretaría General",
          // Oficina Asesora Jurídica, Unidad de Quejas y Unidad de Actas cuelgan
          // de Secretaría General (no son staff directo de Rectoría), según el
          // organigrama oficial v6.
          hijos: [
            {
              id: "oficina-juridica",
              nombre: "Oficina Asesora Jurídica",
              tipo: "oficina",
              color: "cian",
              descripcion:
                "Asesora jurídicamente a la Rectoría y representa a la Universidad en los asuntos legales.",
              responsable: "Jefatura de la Oficina Asesora Jurídica",
            },
            {
              id: "unidad-qrs",
              nombre: "Unidad de Quejas, Reclamos y Atención al Ciudadano",
              tipo: "unidad",
              color: "cian",
              descripcion:
                "Gestiona las peticiones, quejas, reclamos y sugerencias de la ciudadanía y la comunidad universitaria.",
              responsable: "Coordinación de Atención al Ciudadano",
            },
            {
              id: "unidad-actas-archivo",
              nombre: "Unidad de Actas, Archivo y Microfilmación",
              tipo: "unidad",
              color: "cian",
              descripcion:
                "Administra las actas de los cuerpos colegiados y el archivo institucional, incluida su microfilmación.",
              responsable: "Coordinación de Archivo y Microfilmación",
            },
          ],
        },
        {
          id: "unidad-relaciones-internacionales",
          nombre: "Unidad de Relaciones Internacionales e Interinstitucionales",
          tipo: "unidad",
          color: "dorado",
          ubicacion: "derecha",
          descripcion:
            "Promueve la cooperación académica y los convenios con instituciones nacionales e internacionales.",
          responsable: "Coordinación de Relaciones Internacionales",
        },
        // --- Cuatro Vicerrectorías (fila inferior) ---
        {
          id: "vicerrectoria-formacion",
          nombre: "Vicerrectoría de Formación",
          tipo: "vicerrectoria",
          color: "verde",
          descripcion:
            "Dirige las políticas de formación y coordina las facultades, escuelas y unidades de apoyo académico.",
          responsable: "Despacho de la Vicerrectoría de Formación",
          hijos: [
            {
              id: "facultad-ingenieria",
              nombre: "Facultad de Ingeniería",
              tipo: "facultad",
              color: "verde",
              descripcion:
                "Unidad académica que agrupa los programas de ingeniería de pregrado y posgrado.",
              responsable: "Decanatura de Ingeniería",
            },
            {
              id: "facultad-ciencias-educacion",
              nombre: "Facultad de Ciencias y Educación",
              tipo: "facultad",
              color: "verde",
              descripcion:
                "Unidad académica de los programas de ciencias básicas, sociales y de formación de docentes.",
              responsable: "Decanatura de Ciencias y Educación",
            },
            {
              id: "facultad-medio-ambiente",
              nombre: "Facultad de Medio Ambiente y Recursos Naturales",
              tipo: "facultad",
              color: "verde",
              descripcion:
                "Unidad académica orientada a la gestión ambiental y el aprovechamiento sostenible de los recursos naturales.",
              responsable: "Decanatura de Medio Ambiente y Recursos Naturales",
            },
            {
              id: "facultad-tecnologica",
              nombre: "Facultad Tecnológica",
              tipo: "facultad",
              color: "verde",
              descripcion:
                "Unidad académica de los programas tecnológicos y de ingeniería con énfasis aplicado.",
              responsable: "Decanatura de la Facultad Tecnológica",
            },
            {
              id: "facultad-artes-asab",
              nombre: "Facultad de Artes ASAB",
              tipo: "facultad",
              color: "verde",
              descripcion:
                "Unidad académica de las artes escénicas, musicales, plásticas y visuales.",
              responsable: "Decanatura de Artes ASAB",
            },
            {
              id: "facultad-ciencias-matematicas",
              nombre: "Facultad de Ciencias Matemáticas y Naturales",
              tipo: "facultad",
              color: "verde",
              descripcion:
                "Unidad académica de los programas de ciencias matemáticas y naturales.",
              responsable: "Decanatura de Ciencias Matemáticas y Naturales",
            },
            {
              id: "facultad-ciencias-salud",
              nombre: "Facultad de Ciencias de la Salud",
              tipo: "facultad",
              color: "verde",
              descripcion:
                "Unidad académica de los programas del área de la salud.",
              responsable: "Decanatura de Ciencias de la Salud",
            },
            {
              id: "escuelas",
              nombre: "Escuelas",
              tipo: "escuela",
              color: "verde",
              descripcion:
                "Unidades de formación adscritas a la Vicerrectoría de Formación.",
              responsable: "Coordinación de Escuelas",
            },
            {
              id: "bienestar-universitario",
              nombre: "Oficina de Bienestar Universitario",
              tipo: "oficina",
              color: "dorado",
              enTransicion: true,
              descripcion:
                "Promueve el bienestar, la permanencia y el desarrollo integral de la comunidad universitaria.",
              responsable: "Jefatura de Bienestar Universitario",
            },
            {
              id: "registro-control",
              nombre: "Oficina de Registro y Control Académico",
              tipo: "oficina",
              color: "cian",
              descripcion:
                "Administra la matrícula, las historias académicas y la expedición de certificados.",
              responsable: "Jefatura de Registro y Control Académico",
            },
            {
              id: "udnet",
              nombre: "Unidad Red de Datos UDNET",
              tipo: "unidad",
              color: "cian",
              descripcion:
                "Administra la red de datos y los servicios de conectividad de la Universidad.",
              responsable: "Coordinación de UDNET",
            },
            {
              id: "unidad-biblioteca",
              nombre: "Unidad de Biblioteca",
              tipo: "unidad",
              color: "cian",
              descripcion:
                "Gestiona los recursos bibliográficos y los servicios del sistema de bibliotecas.",
              responsable: "Coordinación del Sistema de Bibliotecas",
            },
            {
              id: "emisora-laud",
              nombre: "Emisora LAUD Estéreo",
              tipo: "emisora",
              color: "dorado",
              descripcion:
                "Opera la emisora universitaria LAUD 90.4 FM Estéreo.",
              responsable: "Coordinación de la Emisora LAUD",
            },
          ],
        },
        {
          id: "vicerrectoria-investigacion",
          nombre: "Vicerrectoría de Investigación-Creación e Innovación",
          tipo: "vicerrectoria",
          color: "verde",
          descripcion:
            "Dirige la política de investigación, creación e innovación y coordina los institutos y unidades de apoyo.",
          responsable:
            "Despacho de la Vicerrectoría de Investigación-Creación e Innovación",
          hijos: [
            {
              id: "instituto-ieie",
              nombre: "Instituto de Estudios e Investigaciones Educativas - IEIE",
              tipo: "instituto",
              color: "verde",
              descripcion:
                "Instituto dedicado a la investigación en educación y pedagogía.",
              responsable: "Dirección del IEIE",
            },
            {
              id: "instituto-i3",
              nombre: "Instituto de Investigación en Ingeniería I3+",
              tipo: "instituto",
              color: "verde",
              descripcion:
                "Instituto de investigación e innovación que articula proyectos interdisciplinarios en ingeniería.",
              responsable: "Dirección del Instituto I3+",
            },
            {
              id: "instituto-ipazud",
              nombre:
                "Instituto para la Pedagogía, la Paz y el Conflicto Urbano - IPAZUD",
              tipo: "instituto",
              color: "verde",
              descripcion:
                "Instituto de estudios sobre pedagogía, paz y conflicto urbano.",
              responsable: "Dirección del IPAZUD",
            },
            {
              id: "unidad-publicaciones",
              nombre: "Unidad de Publicaciones",
              tipo: "unidad",
              color: "dorado",
              descripcion:
                "Coordina la edición y difusión de las publicaciones institucionales.",
              responsable: "Coordinación de Publicaciones",
            },
            {
              id: "otri",
              nombre: "Oficina de Transferencia de Resultados de Investigación OTRI",
              tipo: "oficina",
              color: "verde",
              descripcion:
                "Gestiona la transferencia y apropiación social de los resultados de investigación.",
              responsable: "Jefatura de la OTRI",
            },
          ],
        },
        {
          id: "vicerrectoria-contextos",
          nombre: "Vicerrectoría de Contextos-Extensión y Proyección Social",
          tipo: "vicerrectoria",
          color: "verde",
          descripcion:
            "Dirige la extensión, la proyección social y la relación de la Universidad con su entorno.",
          responsable:
            "Despacho de la Vicerrectoría de Contextos-Extensión y Proyección Social",
          hijos: [
            {
              id: "centros",
              nombre: "Centros",
              tipo: "centro",
              color: "verde",
              descripcion:
                "Centros de extensión y proyección social adscritos a la Vicerrectoría.",
              responsable: "Coordinación de Centros",
            },
            {
              id: "instituto-ilud",
              nombre: "Instituto de Lenguas - ILUD",
              tipo: "instituto",
              color: "verde",
              descripcion:
                "Instituto encargado de la formación en lenguas extranjeras de la comunidad universitaria.",
              responsable: "Dirección del ILUD",
            },
          ],
        },
        {
          id: "vicerrectoria-administrativa",
          nombre: "Vicerrectoría Administrativa y Financiera",
          tipo: "vicerrectoria",
          color: "cian",
          enTransicion: true,
          descripcion:
            "Dirige la gestión administrativa, financiera y de recursos físicos de la Universidad.",
          responsable:
            "Despacho de la Vicerrectoría Administrativa y Financiera",
          hijos: [
            {
              id: "talento-humano",
              nombre: "Oficina de Talento Humano",
              tipo: "oficina",
              color: "cian",
              descripcion:
                "Gestiona la vinculación, la nómina y el desarrollo del talento humano de la Universidad.",
              responsable: "Jefatura de Talento Humano",
              hijos: [
                {
                  id: "unidad-novedades",
                  nombre: "Unidad de Novedades",
                  tipo: "unidad",
                  color: "cian",
                  descripcion:
                    "Procesa las novedades de nómina y situaciones administrativas del personal.",
                  responsable: "Coordinación de Novedades de Nómina",
                },
              ],
            },
            {
              id: "oficina-financiera",
              nombre: "Oficina Financiera",
              tipo: "oficina",
              color: "cian",
              descripcion:
                "Coordina la gestión presupuestal, contable y de tesorería de la Universidad.",
              responsable: "Jefatura de la Oficina Financiera",
              hijos: [
                {
                  id: "unidad-presupuesto",
                  nombre: "Unidad de Presupuesto",
                  tipo: "unidad",
                  color: "cian",
                  descripcion:
                    "Elabora y hace seguimiento a la ejecución del presupuesto institucional.",
                  responsable: "Coordinación de Presupuesto",
                },
                {
                  id: "unidad-contabilidad",
                  nombre: "Unidad de Contabilidad",
                  tipo: "unidad",
                  color: "cian",
                  descripcion:
                    "Registra y consolida la información contable de la Universidad.",
                  responsable: "Coordinación de Contabilidad",
                },
                {
                  id: "tesoreria-general",
                  nombre: "Tesorería General",
                  tipo: "unidad",
                  color: "cian",
                  descripcion:
                    "Administra los recaudos, pagos y el flujo de caja institucional.",
                  responsable: "Tesorería General",
                },
              ],
            },
            {
              id: "oficina-infraestructura",
              nombre: "Oficina de Infraestructura",
              tipo: "oficina",
              color: "cian",
              descripcion:
                "Gestiona la planeación, construcción y mantenimiento de la planta física.",
              responsable: "Jefatura de la Oficina de Infraestructura",
              hijos: [
                {
                  id: "almacen-inventarios",
                  nombre: "Almacén General e Inventarios",
                  tipo: "unidad",
                  color: "cian",
                  descripcion:
                    "Administra el almacén, los bienes y el inventario institucional.",
                  responsable: "Coordinación de Almacén e Inventarios",
                },
              ],
            },
            {
              id: "oficina-contratacion",
              nombre: "Oficina de Contratación",
              tipo: "oficina",
              color: "cian",
              descripcion:
                "Gestiona los procesos de contratación y adquisición de bienes y servicios.",
              responsable: "Jefatura de la Oficina de Contratación",
            },
          ],
        },
      ],
    },
  ],
};

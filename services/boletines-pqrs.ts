import "server-only";

import { slugFiltro } from "@/lib/filtros";
import {
  absolutizarHtml,
  fetchJson,
  getPublicBaseUrl,
  getServerBaseUrl,
  resolveUrl,
} from "./api";

/**
 * Modelo de dominio de un boletín informativo de la Unidad de Quejas, Reclamos
 * y Atención al Ciudadano.
 *
 * Sigue la misma filosofía de `NewsItem` en `services/noticias.ts`: el boletín
 * vive como contenido estructurado (título, periodo, resumen, HTML enriquecido
 * e imagen opcional) que se estiliza automáticamente en el frontend, dejando
 * `pdfUrl` únicamente como adjunto opcional para archivo histórico.
 */
export type BoletinPqrs = {
  id: string;
  slug: string;
  href: string;
  title: string;
  /** Etiqueta legible del periodo o edición (p. ej. "Noviembre 2026"). */
  period: string;
  year: string;
  /** Fecha ISO en medianoche UTC para evitar desajustes de hidratación. */
  publishedAt: string;
  /** Resumen corto para las tarjetas de Inicio y del catálogo. */
  summary: string;
  /** Cuerpo HTML con formato (párrafos, subtítulos, listas, tablas, citas). */
  contentHtml: string;
  /** Fuente o dependencia emisora. */
  source: string;
  imageUrl: string | null;
  imageAlt: string;
  /** Soporte PDF opcional (histórico o descargable complementario). */
  pdfUrl: string | null;
};

type FormattedText = {
  value?: string | null;
  processed?: string | null;
} | null;

type DrupalReference = {
  id?: string;
  meta?: { alt?: string };
};

type DrupalBoletinResource = {
  id?: string;
  attributes?: {
    title?: string;
    created?: string;
    field_fecha_publicacion?: string | null;
    field_periodo?: string | null;
    field_resumen?: string | null;
    field_contenido?: FormattedText;
    field_descripcion?: FormattedText;
    body?: FormattedText;
  };
  relationships?: {
    field_imagen?: { data?: DrupalReference | null } | null;
    field_pdf?: { data?: DrupalReference | null } | null;
  };
};

type DrupalIncludedFile = {
  type?: string;
  id?: string;
  attributes?: {
    uri?: { url?: string };
  };
};

type DrupalBoletinResponse = {
  data?: DrupalBoletinResource[];
  included?: DrupalIncludedFile[];
};

const DEFAULT_SOURCE =
  "Unidad de Quejas, Reclamos y Atención al Ciudadano";

const MONTH_FORMATTER = new Intl.DateTimeFormat("es-CO", {
  timeZone: "UTC",
  month: "long",
  year: "numeric",
});

function formatPeriodFromIso(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return "";
  const formatted = MONTH_FORMATTER.format(parsed);
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

function mapDrupalBoletines(json: DrupalBoletinResponse): BoletinPqrs[] {
  const included = json.included ?? [];
  const publicBaseUrl = getPublicBaseUrl();

  return (json.data ?? [])
    .map((resource, index) => {
      const title = resource.attributes?.title?.trim() || "";
      const publishedAt =
        resource.attributes?.field_fecha_publicacion?.trim() ||
        resource.attributes?.created ||
        new Date().toISOString();
      const parsedYear = new Date(publishedAt).getUTCFullYear();
      const year = Number.isFinite(parsedYear)
        ? String(parsedYear)
        : String(new Date().getUTCFullYear());
      const period =
        resource.attributes?.field_periodo?.trim() ||
        formatPeriodFromIso(publishedAt);

      const rawHtml =
        resource.attributes?.field_contenido?.processed?.trim() ||
        resource.attributes?.field_descripcion?.processed?.trim() ||
        resource.attributes?.body?.processed?.trim() ||
        "";
      const contentHtml = absolutizarHtml(rawHtml, publicBaseUrl);
      const summary =
        resource.attributes?.field_resumen?.trim() ||
        "Consulta la información, orientaciones y novedades de atención a la ciudadanía de este periodo.";

      const imageRef = resource.relationships?.field_imagen?.data;
      const imageFile = imageRef?.id
        ? included.find(
            (item) => item.type === "file--file" && item.id === imageRef.id,
          )
        : undefined;
      const imageUrl = resolveUrl(
        imageFile?.attributes?.uri?.url,
        publicBaseUrl,
      );

      const pdfRef = resource.relationships?.field_pdf?.data;
      const pdfFile = pdfRef?.id
        ? included.find(
            (item) => item.type === "file--file" && item.id === pdfRef.id,
          )
        : undefined;
      const pdfUrl = resolveUrl(pdfFile?.attributes?.uri?.url, publicBaseUrl);

      const baseSlug = slugFiltro(title) || `boletin-${index + 1}`;

      return {
        id: resource.id || `boletin-${index + 1}`,
        slug: baseSlug,
        href: `/pqrs/boletines/${baseSlug}`,
        title,
        period,
        year,
        publishedAt,
        summary,
        contentHtml,
        source: DEFAULT_SOURCE,
        imageUrl,
        imageAlt: imageRef?.meta?.alt || title || "Imagen del boletín",
        pdfUrl,
      };
    })
    .filter((item) => Boolean(item.title));
}

/**
 * Contenido inicial estructurado mientras se habilita el tipo de contenido en
 * Drupal. Conserva las ediciones 2026 con cuerpo HTML autoestilizado y enlace
 * opcional al PDF histórico.
 */
const FALLBACK_BOLETINES_PQRS: Omit<BoletinPqrs, "href">[] = [
  {
    id: "boletin-2026-11",
    slug: "boletin-mes-de-noviembre-2026",
    title: "Boletín N.° 09 — Atención ciudadana y cierre de gestión mensual",
    period: "Noviembre 2026",
    year: "2026",
    publishedAt: "2026-11-01T00:00:00Z",
    summary:
      "Balance mensual de atención a peticiones ciudadanas, recomendaciones para el seguimiento en Bogotá Te Escucha y canales habilitados en sedes universitarias.",
    contentHtml: `
      <h2>Gestión y acompañamiento a la ciudadanía</h2>
      <p>La Unidad de Quejas, Reclamos y Atención al Ciudadano presenta en su edición de noviembre las principales recomendaciones para radicar y hacer seguimiento oportuno a solicitudes, quejas, reclamos, sugerencias y consultas ante la Universidad Distrital Francisco José de Caldas.</p>
      <h3>Recomendaciones al radicar una solicitud</h3>
      <ul>
        <li>Describe con claridad el trámite, dependencia o proyecto curricular relacionado con tu requerimiento.</li>
        <li>Verifica tu correo electrónico de contacto para recibir notificaciones y respuestas dentro de los términos legales.</li>
        <li>Conserva el número de radicado asignado por el Sistema Distrital para la Gestión de Peticiones Ciudadanas (<strong>Bogotá Te Escucha</strong>).</li>
      </ul>
      <h3>Tiempos legales de respuesta</h3>
      <table>
        <thead>
          <tr>
            <th>Tipología de requerimiento</th>
            <th>Término máximo de atención</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Derecho de petición de interés general o particular, queja, reclamo o sugerencia</td>
            <td>15 días hábiles</td>
          </tr>
          <tr>
            <td>Solicitud de información pública o expedición de copias</td>
            <td>10 días hábiles</td>
          </tr>
          <tr>
            <td>Consulta sobre materias a cargo de la entidad</td>
            <td>30 días hábiles</td>
          </tr>
        </tbody>
      </table>
      <blockquote>Recuerda que todos los trámites ante la Unidad de Quejas, Reclamos y Atención al Ciudadano son gratuitos y no requieren intermediarios.</blockquote>
    `,
    source: DEFAULT_SOURCE,
    imageUrl: null,
    imageAlt: "Boletín informativo de noviembre 2026",
    pdfUrl:
      "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2026/Bolet%C3%ADn%2009%20-%20Unidad%20de%20Quejas%2C%20Reclamos%20y%20Atenci%C3%B3n%20al%20Ciudadano.pdf",
  },
  {
    id: "boletin-2026-10",
    slug: "boletin-mes-de-octubre-2026",
    title: "Boletín N.° 08 — Canales virtuales, presenciales y telefónicos",
    period: "Octubre 2026",
    year: "2026",
    publishedAt: "2026-10-01T00:00:00Z",
    summary:
      "Guía práctica sobre los puntos de atención presencial en facultades y sedes, líneas telefónicas y medios digitales dispuestos para la comunidad universitaria y la ciudadanía.",
    contentHtml: `
      <h2>Canales oficiales de contacto ciudadano</h2>
      <p>Con el propósito de garantizar una atención accesible, oportuna e incluyente, la Universidad Distrital pone a disposición de la comunidad universitaria y de la ciudadanía múltiples canales de comunicación articulados por la Unidad.</p>
      <h3>Medios disponibles</h3>
      <ul>
        <li><strong>Canal virtual:</strong> radicación y seguimiento las 24 horas a través de la plataforma distrital <a href="https://bogota.gov.co/sdqs/" target="_blank" rel="noopener noreferrer">Bogotá Te Escucha (SDQS)</a> y orientación por medio del correo institucional <code>reclamos@udistrital.edu.co</code>.</li>
        <li><strong>Canal telefónico:</strong> atención en la línea PBX <strong>601 323 9300</strong> ext. 1421 en horario hábil institucional.</li>
        <li><strong>Canal presencial:</strong> puntos de atención en las facultades y sedes Aduanilla de Paiba y Ciudadela Universitaria El Porvenir – Bosa.</li>
        <li><strong>Buzones de sugerencias:</strong> ubicados en puntos visibles de las sedes académicas y administrativas.</li>
      </ul>
      <p>Te invitamos también a diligenciar nuestra encuesta de percepción para fortalecer de manera continua la calidad del servicio prestado.</p>
    `,
    source: DEFAULT_SOURCE,
    imageUrl: null,
    imageAlt: "Boletín informativo de octubre 2026",
    pdfUrl:
      "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2026/Bolet%C3%ADn%2008%20Unidad%20de%20Quejas%2C%20Reclamos%20y%20Atenci%C3%B3n%20al%20Ciudadano%20%281%29.pdf",
  },
  {
    id: "boletin-2026-09",
    slug: "boletin-mes-de-septiembre-2026",
    title: "Boletín N.° 07 — Participación ciudadana y control social",
    period: "Septiembre 2026",
    year: "2026",
    publishedAt: "2026-09-01T00:00:00Z",
    summary:
      "Espacios institucionales de participación, diálogo público, rendición de cuentas y mecanismos para ejercer el control social en la gestión universitaria.",
    contentHtml: `
      <h2>Participar fortalece la gestión pública universitaria</h2>
      <p>En esta edición destacamos los escenarios y herramientas mediante los cuales estudiantes, docentes, egresados, personal administrativo y ciudadanía en general pueden incidir activamente en la vida universitaria.</p>
      <h3>Escenarios clave de participación</h3>
      <ul>
        <li><strong>Asamblea Universitaria y Consejo de Participación Universitaria:</strong> instancias de deliberación y promoción de procesos democráticos.</li>
        <li><strong>Rendición de cuentas:</strong> espacios permanentes de información, explicación y diálogo sobre los resultados institucionales.</li>
        <li><strong>Consulta ciudadana y colaboración abierta:</strong> canales para aportar propuestas de mejora sobre planes, proyectos y servicios.</li>
      </ul>
      <blockquote>La transparencia y el control social son pilares fundamentales del servicio público en la Universidad Distrital Francisco José de Caldas.</blockquote>
    `,
    source: DEFAULT_SOURCE,
    imageUrl: null,
    imageAlt: "Boletín informativo de septiembre 2026",
    pdfUrl:
      "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2026/Bolet%C3%ADn%20No.%207%20-%20Unidad%20de%20Quejas%2C%20Reclamos%20y%20Atenci%C3%B3n%20al%20Ciudadano%20%281%29.pdf",
  },
  {
    id: "boletin-2026-07",
    slug: "boletin-mes-de-julio-2026",
    title: "Boletín N.° 06 (Julio) — Orientación en procesos académicos y trámites",
    period: "Julio 2026",
    year: "2026",
    publishedAt: "2026-07-01T00:00:00Z",
    summary:
      "Orientaciones frecuentes para aspirantes y estudiantes sobre trámites académicos, certificados, admisiones y consulta en directorios oficiales.",
    contentHtml: `
      <h2>Orientación sobre trámites y servicios universitarios</h2>
      <p>Durante el inicio del segundo semestre académico, la Unidad consolida las consultas más frecuentes recibidas en nuestros canales de servicio a la ciudadanía para agilizar la orientación a aspirantes, estudiantes y graduados.</p>
      <h3>Trámites de consulta frecuente</h3>
      <ul>
        <li>Inscripción y matrícula de aspirantes a programas de pregrado y posgrado.</li>
        <li>Expedición de certificados de notas, constancias de estudio y certificados de paz y salvo.</li>
        <li>Renovación de matrícula, registro de asignaturas, movilidad académica y procesos de grado.</li>
      </ul>
      <p>Recuerda consultar la sección de <strong>Preguntas frecuentes</strong> y la pestaña de <strong>Trámites y servicios</strong> para conocer los pasos detallados de cada procedimiento administrativo.</p>
    `,
    source: DEFAULT_SOURCE,
    imageUrl: null,
    imageAlt: "Boletín informativo de julio 2026",
    pdfUrl:
      "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2026/Boletin%20No.%206%20-%20JULIO%20Unidad%20de%20Quejas%2C%20Reclamos%20y%20Atenci%C3%B3n%20al%20Ciudadano%20%281%29.pdf",
  },
  {
    id: "boletin-2026-06",
    slug: "boletin-mes-de-junio-2026",
    title: "Boletín N.° 06 (Junio) — Atención diferencial e inclusión",
    period: "Junio 2026",
    year: "2026",
    publishedAt: "2026-06-01T00:00:00Z",
    summary:
      "Lineamientos institucionales de accesibilidad, enfoque diferencial y atención preferencial para garantizar un servicio cercano y sin barreras.",
    contentHtml: `
      <h2>Servicio accesible y con enfoque diferencial</h2>
      <p>En cumplimiento de la Política Pública Distrital de Servicio a la Ciudadanía y del Reglamento Interno de Atención al Ciudadano (Resolución de Rectoría N.° 204 de 2021), la Universidad promueve prácticas de atención sin barreras físicas, técnicas ni comunicativas.</p>
      <h3>Principios que guían nuestra atención</h3>
      <ul>
        <li><strong>Atención preferencial:</strong> prioridad para personas con discapacidad, adultos mayores, mujeres gestantes y población en condición de vulnerabilidad.</li>
        <li><strong>Respeto y equidad:</strong> reconocimiento de la diversidad cultural, étnica, social y de género en cada interacción con la ciudadanía.</li>
        <li><strong>Accesibilidad digital:</strong> herramientas de ajuste visual y lectura integradas en el portal web institucional.</li>
      </ul>
    `,
    source: DEFAULT_SOURCE,
    imageUrl: null,
    imageAlt: "Boletín informativo de junio 2026",
    pdfUrl:
      "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2026/BOLET%C3%8DN%20N%C2%B0%2006%20-%20JUNIO%20-%20UNIDAD%20DE%20QUEJAS%20RECLAMOS%20Y%20ATENCI%C3%93N%20AL%20CIUDADANO.pdf",
  },
  {
    id: "boletin-2026-05",
    slug: "boletin-mes-de-mayo-2026",
    title: "Boletín Mayo — Seguimiento a peticiones y respuestas a anónimos",
    period: "Mayo 2026",
    year: "2026",
    publishedAt: "2026-05-01T00:00:00Z",
    summary:
      "Cómo consultar el estado de tus requerimientos radicados y cómo funciona la publicación de respuestas a peticiones anónimas por aviso web.",
    contentHtml: `
      <h2>Seguimiento transparente a tus solicitudes</h2>
      <p>Toda persona puede presentar peticiones identificadas o anónimas ante la Universidad Distrital. Conocer el mecanismo de notificación correspondiente permite consultar oportunamente los pronunciamientos institucionales.</p>
      <h3>¿Cómo consultar la respuesta?</h3>
      <ol>
        <li><strong>Peticiones con datos de contacto:</strong> ingresa con tu usuario o número de petición en Bogotá Te Escucha o revisa el correo electrónico registrado.</li>
        <li><strong>Peticiones anónimas:</strong> cuando no se suministra dirección física ni electrónica de notificación, la respuesta se publica en la cartelera virtual de <strong>Respuestas a Anónimos</strong> dentro de esta misma sección web.</li>
      </ol>
    `,
    source: DEFAULT_SOURCE,
    imageUrl: null,
    imageAlt: "Boletín informativo de mayo 2026",
    pdfUrl:
      "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2026/BOLET%C3%8DN%20MAYO%20UQRAC%20%282%29.pdf",
  },
  {
    id: "boletin-2026-04",
    slug: "boletin-mes-de-abril-2026",
    title: "Boletín N.° 03 — Carta de trato digno y figura del Defensor Ciudadano",
    period: "Abril 2026",
    year: "2026",
    publishedAt: "2026-04-01T00:00:00Z",
    summary:
      "Compromisos institucionales consagrados en la Carta de Trato Digno y alcance del Defensor del Ciudadano en la protección de derechos.",
    contentHtml: `
      <h2>Compromiso institucional con el trato digno</h2>
      <p>La Carta de Trato Digno de la Universidad Distrital establece los compromisos de amabilidad, oportunidad, confiabilidad y transparencia que rigen el servicio prestado por todos nuestros servidores y contratistas.</p>
      <h3>El rol del Defensor del Ciudadano</h3>
      <p>En consonancia con el artículo 76 de la Ley 1474 de 2011 y la normatividad interna universitaria, el Defensor del Ciudadano vela por que los derechos de los peticionarios y usuarios sean respetados y sus solicitudes reciban respuesta oportuna y de fondo.</p>
    `,
    source: DEFAULT_SOURCE,
    imageUrl: null,
    imageAlt: "Boletín informativo de abril 2026",
    pdfUrl:
      "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2026/Boletin%20No.%203%20-%20ABRIL%20Unidad%20de%20Quejas%2C%20Reclamos%20y%20Atenci%C3%B3n%20al%20Ciudadano%20%281%29.pdf",
  },
  {
    id: "boletin-2026-03",
    slug: "boletin-mes-de-marzo-2026",
    title: "Boletín Marzo — Derechos y deberes de la ciudadanía",
    period: "Marzo 2026",
    year: "2026",
    publishedAt: "2026-03-01T00:00:00Z",
    summary:
      "Síntesis de los derechos y deberes que asisten a toda persona en su relacionamiento con la administración universitaria según el CPACA y el reglamento interno.",
    contentHtml: `
      <h2>Derechos y deberes ante la administración universitaria</h2>
      <p>Una relación constructiva entre la ciudadanía y la Universidad se fundamenta en el ejercicio informado de los derechos y el cumplimiento corresponsable de los deberes establecidos en la Ley 1437 de 2011 (CPACA) y la Resolución 204 de 2021.</p>
      <h3>Principales derechos</h3>
      <ul>
        <li>Presentar peticiones respetuosas en cualquiera de las modalidades legales sin necesidad de apoderado.</li>
        <li>Obtener respuesta oportuna, clara, completa y de fondo dentro de los plazos legales.</li>
        <li>Recibir atención respetuosa, igualitaria y preferencial cuando la ley así lo disponga.</li>
      </ul>
      <h3>Principales deberes</h3>
      <ul>
        <li>Obrar conforme al principio de buena fe y suministrar información veraz y completa.</li>
        <li>Brindar un trato respetuoso a los servidores públicos, contratistas y demás ciudadanos en todos los canales de atención.</li>
        <li>Hacer uso responsable de las plataformas y puntos de servicio institucionales.</li>
      </ul>
    `,
    source: DEFAULT_SOURCE,
    imageUrl: null,
    imageAlt: "Boletín informativo de marzo 2026",
    pdfUrl:
      "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2026/DERECHOS%20Y%20DEBERES%20ANTE%20LA%20CIUDADANIA.pdf",
  },
  {
    id: "boletin-2026-02",
    slug: "boletin-mes-de-febrero-2026",
    title: "Boletín Febrero — Principales tipologías de peticiones (PQRS)",
    period: "Febrero 2026",
    year: "2026",
    publishedAt: "2026-02-01T00:00:00Z",
    summary:
      "Diferencias entre derecho de petición, queja, reclamo, sugerencia, consulta, solicitud de información, felicitación y denuncia por actos de corrupción.",
    contentHtml: `
      <h2>¿Cómo elegir la tipología adecuada al presentar tu PQRS?</h2>
      <p>Seleccionar correctamente el tipo de requerimiento permite direccionar tu solicitud con mayor rapidez al área competente y aplicar el trámite legal que corresponde:</p>
      <ul>
        <li><strong>Queja:</strong> manifestación de inconformidad frente a la conducta o atención de un servidor público o contratista.</li>
        <li><strong>Reclamo:</strong> exigencia o inconformidad por la prestación inadecuada o suspensión injustificada de un servicio institucional.</li>
        <li><strong>Sugerencia:</strong> propuesta o idea orientada al mejoramiento del servicio o de la gestión universitaria.</li>
        <li><strong>Consulta:</strong> solicitud de concepto o criterio sobre materias relacionadas con las competencias de la Universidad.</li>
        <li><strong>Solicitud de información o copias:</strong> requerimiento de datos o documentos públicos institucionales.</li>
        <li><strong>Denuncia por actos de corrupción:</strong> puesta en conocimiento de presuntas conductas irregulares o faltas disciplinarias en el ejercicio de funciones públicas.</li>
      </ul>
    `,
    source: DEFAULT_SOURCE,
    imageUrl: null,
    imageAlt: "Boletín informativo de febrero 2026",
    pdfUrl:
      "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2026/Principales%20Tipolog%C3%ADas_0.pdf",
  },
];

function withBoletinHref(
  items: Omit<BoletinPqrs, "href">[],
): BoletinPqrs[] {
  return items.map((item) => ({
    ...item,
    href: `/pqrs/boletines/${item.slug}`,
  }));
}

function sortBoletines(items: BoletinPqrs[]): BoletinPqrs[] {
  return [...items].sort(
    (first, second) =>
      new Date(second.publishedAt).getTime() -
      new Date(first.publishedAt).getTime(),
  );
}

/**
 * Obtiene los boletines de PQRS ordenados del más reciente al más antiguo.
 *
 * Cuando se defina el tipo de contenido en Drupal, basta con configurar su
 * nombre de máquina en `DRUPAL_BOLETINES_PQRS_TYPE` (p. ej. `boletin_pqrs`)
 * para consumir `/jsonapi/node/<tipo>` automáticamente; mientras no exista en
 * el CMS o si la respuesta aún viene vacía, retorna el catálogo estructurado
 * local sin generar errores 404.
 */
export async function getBoletinesPqrs(): Promise<BoletinPqrs[]> {
  const fallback = sortBoletines(withBoletinHref(FALLBACK_BOLETINES_PQRS));
  const drupalNodeType = process.env.DRUPAL_BOLETINES_PQRS_TYPE?.trim();
  if (!drupalNodeType) {
    return fallback;
  }

  const url = new URL(
    `/jsonapi/node/${encodeURIComponent(drupalNodeType)}`,
    getServerBaseUrl(),
  );
  url.searchParams.set("filter[status]", "1");
  url.searchParams.set("include", "field_imagen,field_pdf");
  url.searchParams.set("sort", "-created");
  url.searchParams.set("page[limit]", "100");

  try {
    const response = await fetchJson<DrupalBoletinResponse>(url);
    const mapped = mapDrupalBoletines(response);
    return mapped.length > 0 ? sortBoletines(mapped) : fallback;
  } catch (error) {
    console.error("[Boletines PQRS] No se pudieron cargar desde Drupal:", error);
    return fallback;
  }
}

export async function getBoletinPqrsBySlug(
  slug: string,
): Promise<BoletinPqrs | null> {
  const items = await getBoletinesPqrs();
  return items.find((item) => item.slug === slug) ?? null;
}

export async function getRecentBoletinesPqrs(
  excludeId?: string,
  limit = 5,
): Promise<BoletinPqrs[]> {
  const items = await getBoletinesPqrs();
  return items.filter((item) => item.id !== excludeId).slice(0, limit);
}

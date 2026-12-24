import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import DocumentCard from "@/components/common/document-card/document-card";
import styles from "./participacion-ciudadana.module.css";

type ResourceLink = {
  label: string;
  url: string;
  internal?: boolean;
};

type ParticipationPillar = {
  title: string;
  image: string;
  imageAlt: string;
  description: string;
  url: string;
  linkLabel: string;
  topics?: string[];
};

type MechanismDetail = {
  label: string;
  content: ReactNode;
};

type InstitutionalMechanism = {
  title: string;
  image: string;
  imageAlt: string;
  description: string;
  links: ResourceLink[];
  stackedLinks?: boolean;
  quote?: string;
  details: MechanismDetail[];
};

const RECLAMOS_FILES_BASE =
  "https://reclamos.udistrital.edu.co/sites/reclamos/files";

const PARTICIPATION_PILLARS: ParticipationPillar[] = [
  {
    title: "Conoce",
    image: `${RECLAMOS_FILES_BASE}/2022-12/CONOCE%20..png`,
    imageAlt: "Conoce: información de transparencia institucional",
    description:
      "Consulta información institucional y de transparencia de la Universidad.",
    url: "/transparencia",
    linkLabel: "Transparencia y Acceso a la Información Pública",
    topics: [
      "Mecanismos de contacto",
      "Información de interés",
      "Estructura orgánica y talento humano",
      "Normatividad",
      "Presupuesto e información financiera",
      "Planeación",
      "Control",
      "Contratación",
      "Trámites y servicios",
      "Instrumentos de gestión de información pública",
      "Transparencia pasiva",
      "Accesibilidad web",
      "Habeas data",
    ],
  },
  {
    title: "Propone",
    image: `${RECLAMOS_FILES_BASE}/2022-12/PROPONE.png`,
    imageAlt: "Propone: comparte propuestas ciudadanas",
    description:
      "Envía propuestas de mejora sobre la gestión y los servicios de la Universidad Distrital Francisco José de Caldas.",
    url: "https://bogota.gov.co/sdqs/",
    linkLabel: "Enviar una propuesta",
  },
  {
    title: "Prioriza",
    image: `${RECLAMOS_FILES_BASE}/2022-12/PRIORIZA_0.png`,
    imageAlt: "Prioriza: participa en decisiones ciudadanas",
    description:
      "Propón causas ciudadanas, vota en procesos electorales locales y participa en la decisión sobre los presupuestos participativos de tu localidad.",
    url: "https://gobiernoabiertobogota.gov.co/#/participacion",
    linkLabel: "Participar en Gobierno Abierto",
  },
];

const INSTITUTIONAL_MECHANISMS: InstitutionalMechanism[] = [
  {
    title: "Asamblea Universitaria",
    image: `${RECLAMOS_FILES_BASE}/participacion-ciudadana/2022-07/asamblea.jpg`,
    imageAlt: "Sesión de la Asamblea Universitaria",
    description:
      "Creada mediante el Acuerdo del Consejo Superior Universitario N.º 001 de 2020. Es el máximo órgano de participación para incidir en las políticas y planes institucionales de mediano y largo plazo, y en la reforma de los estatutos de la Universidad.",
    links: [
      {
        label: "Acuerdo del Consejo Superior Universitario N.º 001 de 2020",
        url: "http://sgral.udistrital.edu.co/xdata/csu/acu_2020-001.pdf",
      },
    ],
    quote:
      "Créese la Asamblea Universitaria, que se constituye en el máximo órgano de participación mediante el cual la comunidad universitaria incide en la elaboración de las políticas y planes institucionales de mediano y largo plazo; y en la reforma o modificación de los estatutos de la Universidad Distrital Francisco José de Caldas.",
    details: [
      {
        label: "Mecanismo de participación",
        content:
          "Las sesiones de la Asamblea, según el artículo 6 del Acuerdo 001 de 2020.",
      },
      {
        label: "Quiénes pueden participar",
        content: (
          <>
            <span>100 representantes, distribuidos así:</span>
            <ul className={styles.representativeList}>
              <li>
                <strong>40</strong>
                <span>representantes docentes</span>
              </li>
              <li>
                <strong>40</strong>
                <span>representantes estudiantiles de pregrado y posgrado</span>
              </li>
              <li>
                <strong>10</strong>
                <span>
                  servidores públicos no docentes (empleados administrativos y
                  trabajadores oficiales)
                </span>
              </li>
              <li>
                <strong>10</strong>
                <span>representantes de egresados</span>
              </li>
            </ul>
            <small className={styles.representativeNote}>
              Composición establecida en el artículo 3 del Acuerdo 001 de 2020.
            </small>
          </>
        ),
      },
    ],
  },
  {
    title: "Formulación y planeación de políticas estratégicas",
    image: `${RECLAMOS_FILES_BASE}/participacion-ciudadana/2022-07/politicas.JPG`,
    imageAlt: "Participación en la planeación de políticas estratégicas",
    description:
      "Conoce los espacios y documentos para participar en la formulación y planeación de las políticas estratégicas de la Universidad.",
    links: [
      {
        label:
          "Plan Estratégico de Desarrollo PED 2018–2030: construcción colectiva",
        url: "http://planeacion.udistrital.edu.co:8080/metodologia",
      },
      {
        label: "Plan Maestro de Espacios Educativos",
        url: "http://planeacion.udistrital.edu.co:8080/metodologia",
      },
      {
        label: "Direccionamiento Estratégico",
        url: "http://planeacion.udistrital.edu.co:8080/inicio",
      },
    ],
    stackedLinks: true,
    details: [
      {
        label: "Mecanismo de participación",
        content:
          "Virtual. La modalidad puede cambiar de acuerdo con las medidas vigentes.",
      },
      {
        label: "Quiénes pueden participar",
        content:
          "Miembros de la comunidad universitaria y ciudadanía en general.",
      },
      {
        label: "Área responsable",
        content: "Oficina Asesora de Planeación y Control.",
      },
    ],
  },
  {
    title: "Estrategia de Rendición de Cuentas",
    image: `${RECLAMOS_FILES_BASE}/participacion-ciudadana/2024-03/Story%20V2.png`,
    imageAlt: "Estrategia anual de Rendición de Cuentas",
    description:
      "La Universidad presenta anualmente a la comunidad y a la ciudadanía los resultados de su gestión. La estrategia busca informar, explicar y generar diálogo con los grupos de interés.",
    links: [
      {
        label: "Consultar la Rendición de Cuentas",
        url: "https://comunidad.udistrital.edu.co/rendicioncuentas/",
      },
    ],
    details: [
      {
        label: "Mecanismos de participación",
        content:
          "Encuentros presenciales en auditorios de las facultades, chat institucional, correo electrónico y línea telefónica.",
      },
      {
        label: "Quiénes pueden participar",
        content:
          "Miembros de la comunidad universitaria y ciudadanía en general.",
      },
      {
        label: "Área responsable",
        content: "Oficina Asesora de Planeación y Control.",
      },
    ],
  },
  {
    title: "Procesos Electorales",
    image: `${RECLAMOS_FILES_BASE}/participacion-ciudadana/2022-07/procesos.jpg`,
    imageAlt: "Procesos electorales de la Universidad Distrital",
    description:
      "Consulta elecciones de representantes a los consejos y a la Asamblea Universitaria, así como información sobre inscripción de candidatos, requisitos, tarjetones, votaciones, censos y resultados.",
    links: [
      {
        label: "Consultar Elecciones UD",
        url: "https://comunidad.udistrital.edu.co/elecciones/",
      },
    ],
    details: [
      {
        label: "Mecanismo de participación",
        content:
          "Virtual. La modalidad puede cambiar de acuerdo con las medidas vigentes.",
      },
      {
        label: "Quiénes pueden participar",
        content: "Miembros de la comunidad universitaria.",
      },
      {
        label: "Áreas responsables",
        content:
          "Consejo de Participación Universitaria y Secretaría General.",
      },
    ],
  },
  {
    title: "Consejo de Participación Universitaria",
    image: `${RECLAMOS_FILES_BASE}/participacion-ciudadana/2022-06/participacion.png`,
    imageAlt: "Consejo de Participación Universitaria",
    description:
      "Instancia asesora del Consejo Superior Universitario encargada de promover la participación de la comunidad en la vida universitaria y en las consultas y procesos electorales, garantizando su transparencia y oportunidad.",
    links: [
      {
        label: "Acuerdo del Consejo Superior Universitario N.º 005 de 2012",
        url: "https://sgral.udistrital.edu.co/xdata/csu/acu_2012-005.pdf",
      },
      {
        label: "Información del Consejo de Participación Universitaria",
        url: "https://sgral.udistrital.edu.co/sgral/index.php?option=com_content&task=view&id=90&Itemid=90",
      },
    ],
    stackedLinks: true,
    details: [
      {
        label: "Mecanismos de participación",
        content: "Presencial, virtual o mixto.",
      },
      {
        label: "Quiénes pueden participar",
        content: (
          <a
            href="https://sgral.udistrital.edu.co/sgral/index.php?option=com_content&task=view&id=27&Itemid=60"
            rel="noopener noreferrer"
            target="_blank"
          >
            Consulta los miembros
          </a>
        ),
      },
      {
        label: "Área responsable",
        content: "Consejo de Participación Universitaria.",
      },
    ],
  },
];

function ResourceCards({
  links,
  stacked = false,
}: {
  links: ResourceLink[];
  stacked?: boolean;
}) {
  return (
    <div
      className={`${styles.resourceGrid} ${
        stacked ? styles.resourceGridStacked : ""
      }`}
    >
      {links.map((link) =>
        link.internal ? (
          <Link
            className={styles.internalResourceLink}
            href={link.url}
            key={`${link.url}-${link.label}`}
          >
            <span className={styles.internalResourceBody}>
              <span className={styles.internalResourceLabel}>{link.label}</span>
              <span className={styles.internalResourceMeta}>Ir a sección</span>
            </span>
            <svg
              aria-hidden="true"
              className={styles.internalResourceArrow}
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                d="M5 12h14m-7-7 7 7-7 7"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
          </Link>
        ) : (
          <DocumentCard
            key={`${link.url}-${link.label}`}
            description="Recurso institucional"
            href={link.url}
            kind="enlace"
            label={link.label}
            meta="Enlace externo"
          />
        ),
      )}
    </div>
  );
}

export default function ParticipacionCiudadanaContent() {
  return (
    <div className={styles.participation}>
      <header className={styles.introduction}>
        <div>
          <p className={styles.eyebrow}>Participación ciudadana</p>
          <h4>Conoce, propone y prioriza</h4>
          <p>
            Encuentra información, comparte propuestas y participa en las
            decisiones que fortalecen la relación entre la Universidad y la
            ciudadanía.
          </p>
        </div>
        <p className={styles.legalBasis}>
          <strong>Marco normativo</strong>
          <span>
            Decreto Distrital 189 de 2020 y Directiva 005 de 2020 de la Alcaldía
            Mayor de Bogotá.
          </span>
        </p>
      </header>

      <section aria-labelledby="participation-pillars-title">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>Canales ciudadanos</p>
          <h4 id="participation-pillars-title">
            Tres formas de participar
          </h4>
        </div>
        <div className={styles.pillarGrid}>
          {PARTICIPATION_PILLARS.map((pillar) => (
            <article className={styles.pillarCard} key={pillar.title}>
              <div className={styles.pillarImage}>
                <Image
                  alt={pillar.imageAlt}
                  height={360}
                  src={pillar.image}
                  unoptimized
                  width={640}
                />
              </div>
              <div className={styles.pillarBody}>
                <h5>{pillar.title}</h5>
                <p>{pillar.description}</p>
                {pillar.topics ? (
                  <ul className={styles.topicList}>
                    {pillar.topics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                ) : null}
                <ResourceCards
                  links={[
                    {
                      internal: pillar.url.startsWith("/"),
                      label: pillar.linkLabel,
                      url: pillar.url,
                    },
                  ]}
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="institutional-mechanisms-title">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>Participación en la Universidad</p>
          <h4 id="institutional-mechanisms-title">
            Mecanismos institucionales
          </h4>
          <p>
            Conoce los espacios, procesos y canales disponibles para participar
            en la vida universitaria.
          </p>
        </div>
        <div className={styles.mechanismList}>
          {INSTITUTIONAL_MECHANISMS.map((mechanism, index) => (
            <article className={styles.mechanismCard} key={mechanism.title}>
              <div className={styles.mechanismImage}>
                <Image
                  alt={mechanism.imageAlt}
                  height={480}
                  src={mechanism.image}
                  unoptimized
                  width={640}
                />
              </div>
              <div className={styles.mechanismBody}>
                <p className={styles.mechanismIndex}>
                  Mecanismo {String(index + 1).padStart(2, "0")}
                </p>
                <h5>{mechanism.title}</h5>
                <p className={styles.mechanismDescription}>
                  {mechanism.description}
                </p>
                {mechanism.quote ? (
                  <blockquote className={styles.quote}>
                    {mechanism.quote}
                  </blockquote>
                ) : null}
                {mechanism.links.length ? (
                  <ResourceCards
                    links={mechanism.links}
                    stacked={mechanism.stackedLinks}
                  />
                ) : null}
                <dl className={styles.details}>
                  {mechanism.details.map((detail) => (
                    <div className={styles.detail} key={detail.label}>
                      <dt>{detail.label}</dt>
                      <dd>{detail.content}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

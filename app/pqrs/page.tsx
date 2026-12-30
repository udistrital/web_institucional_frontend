import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import BreadCrumbs from "@/components/common/bread-crumbs/bread-crumbs";
import SectionTabs from "@/components/common/section-tabs/section-tabs";
import DocumentCard, {
  TIPO_LABEL,
  getDocumentKindFromUrl,
} from "@/components/common/document-card/document-card";
import PerfilCard from "@/components/common/perfiles/perfil-card";
import LucideIcon from "@/components/common/org-chart/lucide-icon-local";
import AnchorNav from "@/components/common/anchor-nav/anchor-nav";
import { slugFiltro } from "@/lib/filtros";
import { getPublicBaseUrl, resolveUrl } from "@/services/api";
import {
  getBoletinesPqrs,
  type BoletinPqrs,
} from "@/services/boletines-pqrs";
import { getFaculties, type Faculty } from "@/services/facultades";
import { cargarSedes, type Sede } from "@/services/sedes";
import {
  BadgeCheck,
  CircleGauge,
  ClipboardCheck,
  Clock3,
  Coins,
  Earth,
  Equal,
  Eye,
  HandHeart,
  HandHelping,
  Handshake,
  Heart,
  HeartHandshake,
  Lightbulb,
  MapPin,
  MapPinned,
  Megaphone,
  MessagesSquare,
  Network,
  Scale,
  Shapes,
  ShieldCheck,
  Target,
  UserRound,
  UsersRound,
  Workflow,
  Zap,
} from "lucide";
import {
  ATENCION_CIUDADANO,
  ATENCION_CIUDADANO_MENU,
  DEFENSOR_CIUDADANO,
  PQRS_BOGOTA_TE_ESCUCHA,
  PQRS_ADDITIONAL_SECTIONS,
  PQRS_DOCUMENTACION,
  PQRS_FOLLOW_UP_GUIDE,
  PQRS_OTROS_MEDIOS,
  PQRS_REGISTRATION_GUIDE,
  PQRS_SUBMISSION_GUIDE,
  PQRS_TIPOLOGIA,
  TRAMITES_SERVICIOS,
  type Principle,
  SECTIONS,
  SOBRE_NOSOTROS,
  type TeamMember,
  type Subsection,
  type SubsectionContent,
} from "./content";
import AnonymousResponsesTable from "./anonymous-responses-table";
import BoletinesPqrsCatalog, { LatestBoletinesGrid } from "./boletines-pqrs";
import { FAIR_EVENTS } from "./ferias-data";
import FeriasUniversitarias, { LatestFairsGrid } from "./ferias-universitarias";
import InformesGestion from "./informes-gestion";
import {
  QuickActionIcon,
  SectionIcon,
  type HeadingIconId,
  type QuickActionIconId,
} from "./icons";
import MenuParticipaContent from "./menu-participa";
import ParticipacionCiudadanaContent from "./participacion-ciudadana";
import PqrsContactFooter from "./pqrs-contact-footer";
import PqrsHero from "./pqrs-hero";
import PreguntasFrecuentesContent from "./preguntas-frecuentes.mdx";
import PreguntasFrecuentesSearch from "./preguntas-frecuentes-search";
import type { LucideNode } from "@/components/common/org-chart/org-chart-icons";
import styles from "./page.module.css";

const PRINCIPLE_ICONS: Record<Principle["icon"], LucideNode> = {
  citizenship: UsersRound as LucideNode,
  respect: Heart as LucideNode,
  transparency: Eye as LucideNode,
  participation: Handshake as LucideNode,
  equity: Scale as LucideNode,
  diversity: Shapes as LucideNode,
  identity: UserRound as LucideNode,
  solidarity: HeartHandshake as LucideNode,
  rights: ShieldCheck as LucideNode,
  perdurability: Clock3 as LucideNode,
  "co-responsibility": Network as LucideNode,
  territoriality: MapPinned as LucideNode,
  "preferential-attention": HandHelping as LucideNode,
  universality: Earth as LucideNode,
  coordination: Workflow as LucideNode,
  coverage: MapPin as LucideNode,
  accessibility: HandHeart as LucideNode,
  inclusion: UsersRound as LucideNode,
  innovation: Lightbulb as LucideNode,
  opportunity: Target as LucideNode,
  celerity: Zap as LucideNode,
  economy: Coins as LucideNode,
  efficacy: CircleGauge as LucideNode,
  impartiality: Equal as LucideNode,
  morality: BadgeCheck as LucideNode,
  publicity: Megaphone as LucideNode,
  contradiction: MessagesSquare as LucideNode,
  "good-faith": Handshake as LucideNode,
  responsibility: ClipboardCheck as LucideNode,
};

export const metadata: Metadata = {
  title: "Unidad de Quejas, Reclamos y Atención al Ciudadano",
  description:
    "Consulta los canales de atención al ciudadano, boletines, ferias universitarias y la información institucional de la Unidad de Quejas, Reclamos y Atención al Ciudadano de la Universidad Distrital Francisco José de Caldas.",
};

const LATEST_BULLETINS_LIMIT = 3;
const LATEST_FAIRS_LIMIT = 3;

const HOME_QUICK_ACTIONS: {
  id: QuickActionIconId;
  title: string;
  description: string;
  href: string;
  external?: boolean;
}[] = [
  {
    id: "file-petition",
    title: "Radicar una PQRS",
    description:
      "Presenta derechos de petición, quejas, reclamos o sugerencias en Bogotá Te Escucha.",
    href: "https://bogota.gov.co/sdqs/crear-peticion",
    external: true,
  },
  {
    id: "track-petition",
    title: "Consultar mi petición",
    description:
      "Revisa el estado y seguimiento de tu solicitud con tu número de radicado.",
    href: "https://bogota.gov.co/sdqs/consultar-peticion",
    external: true,
  },
  {
    id: "service-channels",
    title: "Puntos y canales de atención",
    description:
      "Ubica nuestras sedes presenciales, líneas telefónicas y medios virtuales.",
    href: "#atencion-ciudadano-pqrs/presenciales",
  },
  {
    id: "faqs",
    title: "Preguntas frecuentes",
    description:
      "Resuelve inquietudes sobre admisiones, certificados, matrículas y trámites.",
    href: "#atencion-ciudadano-pqrs/preguntas-frecuentes",
  },
];

function getPublicResourceUrl(path: string, baseUrl: string): string {
  const url = resolveUrl(path, baseUrl);
  if (!url) {
    throw new Error(`No se pudo resolver el recurso de PQRS: ${path}`);
  }
  return url;
}

function TeamDetails({ member }: { member: TeamMember }) {
  return (
    <div className={styles.teamDetails}>
      {member.salaryGroup ? (
        <p>Escala salarial: {member.salaryGroup}</p>
      ) : null}
      {member.location ? <p>Sede: {member.location}</p> : null}
      <p>
        Correo: <a href={`mailto:${member.email}`}>{member.email}</a>
      </p>
      <p>Teléfono: {member.phone}</p>
    </div>
  );
}

function TeamProfile({ member }: { member: TeamMember }) {
  return (
    <li className={styles.teamItem}>
      <PerfilCard
        etiquetaPuesto="Cargo / vinculación"
        mostrarTrayectoria={false}
        perfil={{
          id: member.name,
          nombre: member.name,
          puesto: member.role,
          correo: member.email,
          descripcion: null,
          imageUrl: null,
          imageAlt: `Fotografía de ${member.name}`,
        }}
      >
        <div className={styles.desktopTeamInfo}>
          <TeamDetails member={member} />
        </div>
        <details className={styles.mobileTeamInfo}>
          <summary>Información adicional</summary>
          <TeamDetails member={member} />
        </details>
      </PerfilCard>
    </li>
  );
}

type PresentialServicePoint = {
  id: string;
  name: string;
  address: string | null;
  schedule: string | null;
  imageUrl: string | null;
  imageAlt: string;
};

const PRESENTIAL_FACULTY_SLUGS = [
  "facultad-de-ingenieria",
  "facultad-de-artes-asab",
  "facultad-del-medio-ambiente-y-recursos-naturales",
  "facultad-de-ciencias-y-educacion",
  "facultad-tecnologica",
];

type TelephoneServicePoint = {
  id: string;
  name: string;
  schedule: string;
  phone: string;
};

const TELEPHONE_FACULTY_POINTS = [
  {
    slug: "facultad-de-ingenieria",
    schedule: "Lunes a viernes de 8:00 a.m. a 4:00 p.m.",
  },
  {
    slug: "facultad-del-medio-ambiente-y-recursos-naturales",
    schedule: "Martes de 8:00 a.m. a 4:00 p.m.",
  },
  {
    slug: "facultad-tecnologica",
    schedule: "Lunes a viernes de 8:00 a.m. a 4:00 p.m.",
  },
  {
    slug: "facultad-de-ciencias-y-educacion",
    schedule: "Lunes y miércoles de 8:00 a.m. a 4:00 p.m.",
  },
];

const TELEPHONE_SEDE_POINTS = [
  {
    slug: "aduanilla-de-paiba",
    schedule: "Lunes a viernes de 8:00 a.m. a 4:00 p.m.",
  },
  {
    slug: "ciudadela-universitaria-bosa-porvenir",
    name: "Ciudadela Universitaria El Porvenir - Bosa",
    schedule: "Lunes, miércoles, jueves y viernes de 8:00 a.m. a 4:00 p.m.",
  },
];

const ATENCION_CIUDADANO_PBX = "601 323 9300 ext. 1421";
const TELEPHONE_SERVICE_POINT_ORDER = [
  "facultad-de-ingenieria",
  "facultad-del-medio-ambiente-y-recursos-naturales",
  "ciudadela-universitaria-el-porvenir-bosa",
  "facultad-tecnologica",
  "facultad-de-ciencias-y-educacion",
  "aduanilla-de-paiba",
];

function getPresentialServicePoints(
  faculties: Faculty[],
  sedes: Sede[],
): PresentialServicePoint[] {
  const facultiesBySlug = new Map(
    faculties.map((faculty) => [slugFiltro(faculty.title), faculty]),
  );
  const facultyPoints = PRESENTIAL_FACULTY_SLUGS.flatMap((slug) => {
    const faculty = facultiesBySlug.get(slug);
    if (!faculty) return [];

    return [{
      id: faculty.id,
      name: faculty.title,
      address: faculty.attributes.field_direccion?.trim() || null,
      schedule: faculty.attributes.field_horario?.trim() || null,
      imageUrl: faculty.imageUrl,
      imageAlt: faculty.imageAlt,
    }];
  });
  const aduanilla = sedes.find(
    (sede) => slugFiltro(sede.nombre) === "aduanilla-de-paiba",
  );
  const bosa = sedes.find((sede) =>
    slugFiltro(sede.nombre).startsWith("ciudadela-universitaria-bosa-porvenir"),
  );
  const sedePoints = [aduanilla, bosa].flatMap((sede) =>
    sede
      ? [{
          id: sede.id,
          name: `Sede ${sede.nombre.replace(/\s+-\s+entrada\s+\d+$/i, "")}`,
          address: sede.direccion,
          schedule: sede.horarioAtencion,
          imageUrl: sede.imageUrl,
          imageAlt: sede.imageAlt,
        }]
      : [],
  );

  return [...facultyPoints, ...sedePoints];
}

function getTelephoneServicePoints(
  faculties: Faculty[],
  sedes: Sede[],
): TelephoneServicePoint[] {
  const facultiesBySlug = new Map(
    faculties.map((faculty) => [slugFiltro(faculty.title), faculty]),
  );
  const facultyPoints = TELEPHONE_FACULTY_POINTS.flatMap((item) => {
    const faculty = facultiesBySlug.get(item.slug);
    if (!faculty) return [];

    return [{
      id: faculty.id,
      name: faculty.title,
      schedule: item.schedule,
      phone: ATENCION_CIUDADANO_PBX,
    }];
  });
  const sedePoints = TELEPHONE_SEDE_POINTS.flatMap((item) => {
    const sede = sedes.find((candidate) =>
      slugFiltro(candidate.nombre).startsWith(item.slug),
    );
    if (!sede) return [];

    return [{
      id: sede.id,
      name: item.name ?? sede.nombre.replace(/\s+-\s+entrada\s+\d+$/i, ""),
      schedule: item.schedule,
      phone: ATENCION_CIUDADANO_PBX,
    }];
  });

  const order = new Map(
    TELEPHONE_SERVICE_POINT_ORDER.map((slug, index) => [slug, index]),
  );

  return [...facultyPoints, ...sedePoints].sort(
    (first, second) =>
      (order.get(slugFiltro(first.name)) ?? TELEPHONE_SERVICE_POINT_ORDER.length) -
      (order.get(slugFiltro(second.name)) ?? TELEPHONE_SERVICE_POINT_ORDER.length),
  );
}

function SubsectionBody({
  content,
  publicBaseUrl,
  subsectionId,
  presentialServicePoints,
  telephoneServicePoints,
  bulletins,
}: {
  content: SubsectionContent;
  publicBaseUrl: string;
  subsectionId: string;
  presentialServicePoints: PresentialServicePoint[];
  telephoneServicePoints: TelephoneServicePoint[];
  bulletins: readonly BoletinPqrs[];
}) {
  switch (content.type) {
    case "participation":
      return <ParticipacionCiudadanaContent />;
    case "menu-participa":
      return <MenuParticipaContent />;
    case "prose": {
      const paragraphs = content.paragraphs.map((paragraph, index) =>
        typeof paragraph === "string" ? (
          <p key={index}>{paragraph}</p>
        ) : (
          <p key={index}>
            {paragraph.before}
            <a
              className={styles.inlineDocumentLink}
              href={getPublicResourceUrl(paragraph.link.url, publicBaseUrl)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {paragraph.link.label}
            </a>
            {paragraph.after}
          </p>
        ),
      );
      const documentLinks = content.links?.length ? (
        <div
          className={`${styles.linkCards} ${
            subsectionId === "virtuales" ? styles.virtualChannelLinks : ""
          }`}
        >
          {content.links.map((link) => (
            <DocumentCard
              key={link.url}
              label={link.label}
              href={getPublicResourceUrl(link.url, publicBaseUrl)}
              kind={getDocumentKindFromUrl(link.url)}
            />
          ))}
        </div>
      ) : null;

      if (content.image) {
        return (
          <div className={styles.proseSections}>
            <figure
              className={`${styles.separatedImage} ${
                subsectionId === "mision" ? styles.missionImage : ""
              }`}
            >
              <Image
                src={getPublicResourceUrl(content.image.src, publicBaseUrl)}
                alt={content.image.alt}
                width={960}
                height={480}
                unoptimized
              />
            </figure>
            <div className={styles.proseCard}>{paragraphs}</div>
            {documentLinks ? (
              <div className={styles.separatedDocument}>{documentLinks}</div>
            ) : null}
          </div>
        );
      }

      return (
        <>
          <div className={styles.proseCard}>{paragraphs}</div>
          {documentLinks}
        </>
      );
    }
    case "faqs":
      return (
        <PreguntasFrecuentesSearch>
          <PreguntasFrecuentesContent />
        </PreguntasFrecuentesSearch>
      );
    case "anonymous-responses":
      return <AnonymousResponsesTable records={content.records} />;
    case "report-library":
      return <InformesGestion />;
    case "fair-events":
      return <FeriasUniversitarias />;
    case "bulletins":
      return <BoletinesPqrsCatalog bulletins={bulletins} />;
    case "functions":
      return (
        <>
          <div className={styles.proseCard}>
            <p>{content.intro}</p>
          </div>
          <ol className={styles.functionsList}>
            {content.items.map((item, index) => (
              <li key={index}>
                <span className={styles.functionNumber}>{index + 1}</span>
                <div className={styles.functionBody}>
                  <p>{item.text}</p>
                  {item.details ? (
                    <ul>
                      {item.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </>
      );
    case "principles":
      return (
        <>
          <div className={styles.proseCard}>
            <p>{content.intro}</p>
          </div>
          <ul className={styles.principlesList}>
            {[...content.items]
              .sort((first, second) => first.description.length - second.description.length)
              .map((principle) => (
              <li className={styles.principleCard} key={principle.name}>
                <span className={styles.principleIcon} aria-hidden="true">
                  <LucideIcon node={PRINCIPLE_ICONS[principle.icon]} />
                </span>
                <h4>{principle.name}</h4>
                <p>{principle.description}</p>
              </li>
              ))}
          </ul>
        </>
      );
    case "documents":
      return (
        <section
          className={styles.documentsPanel}
          aria-labelledby="pqrs-seguimiento-title"
        >
          <h4
            id="pqrs-seguimiento-title"
            className={styles.resourceSectionTitle}
          >
            Documentos de monitoreo y seguimiento
          </h4>
          <ul className={styles.documentsGrid}>
            {content.documents.map((document) => {
              const kind = getDocumentKindFromUrl(document.url);
              return (
                <li key={document.url}>
                  <DocumentCard
                    label={document.label}
                    href={getPublicResourceUrl(document.url, publicBaseUrl)}
                    kind={kind}
                    meta={`${TIPO_LABEL[kind]} · Actualizado el ${document.updatedAt}`}
                    hideArrowOnMobile
                  />
                </li>
              );
            })}
          </ul>
        </section>
      );
    case "document-library":
      return (
        <section
          className={styles.documentsPanel}
          aria-labelledby={`${subsectionId}-documents-title`}
        >
          <div className={styles.documentLibraryHeader}>
            <h4
              id={`${subsectionId}-documents-title`}
              className={styles.resourceSectionTitle}
            >
              {content.title}
            </h4>
            <Image
              className={styles.documentLibraryImage}
              src={getPublicResourceUrl(content.image.src, publicBaseUrl)}
              alt={content.image.alt}
              width={128}
              height={128}
              unoptimized
            />
          </div>
          <ul className={styles.documentsGrid}>
            {content.documents.map((document) => (
              <li key={document.url}>
                <DocumentCard
                  label={document.label}
                  href={getPublicResourceUrl(document.url, publicBaseUrl)}
                  kind={getDocumentKindFromUrl(document.url)}
                />
              </li>
            ))}
          </ul>
        </section>
      );
    case "service-points":
      return (
        <>
          {presentialServicePoints.length ? (
            <ul className={styles.servicePointGrid}>
              {presentialServicePoints.map((point) => (
                <li key={point.id}>
                  <article className={styles.servicePointCard}>
                    <div className={styles.servicePointImageFrame}>
                      {point.imageUrl ? (
                        <Image
                          alt={point.imageAlt}
                          className={styles.servicePointImage}
                          fill
                          sizes="(max-width: 700px) 100vw, 40vw"
                          src={point.imageUrl}
                          unoptimized
                        />
                      ) : (
                        <span className={styles.servicePointImageFallback}>
                          UD
                        </span>
                      )}
                    </div>
                    <div className={styles.servicePointBody}>
                      <h4>{point.name}</h4>
                      <dl className={styles.servicePointDetails}>
                        {point.address ? (
                          <div>
                            <dt>Dirección</dt>
                            <dd>{point.address}</dd>
                          </div>
                        ) : null}
                        {point.schedule ? (
                          <div>
                            <dt>Horario de atención</dt>
                            <dd>{point.schedule}</dd>
                          </div>
                        ) : null}
                      </dl>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          ) : (
            <div className={styles.servicePointStatus} role="alert">
              No fue posible cargar los puntos presenciales desde Drupal.
            </div>
          )}
          {presentialServicePoints.length > 0 &&
          presentialServicePoints.length <
            PRESENTIAL_FACULTY_SLUGS.length + 2 ? (
            <p className={styles.servicePointStatus} role="status">
              Algunos puntos presenciales no están disponibles en Drupal.
            </p>
          ) : null}
        </>
      );
    case "telephone-service-points":
      return telephoneServicePoints.length ? (
        <>
          <ul className={styles.servicePointGrid}>
            {telephoneServicePoints.map((point) => (
              <li key={point.id}>
                <article className={styles.servicePointCard}>
                  <div className={styles.servicePointBody}>
                    <h4>{point.name}</h4>
                    <dl className={styles.servicePointDetails}>
                      <div>
                        <dt>Horario de atención</dt>
                        <dd>{point.schedule}</dd>
                      </div>
                      <div>
                        <dt>PBX</dt>
                        <dd>{point.phone}</dd>
                      </div>
                    </dl>
                  </div>
                </article>
              </li>
            ))}
          </ul>
          {telephoneServicePoints.length <
          TELEPHONE_FACULTY_POINTS.length + TELEPHONE_SEDE_POINTS.length ? (
            <p className={styles.servicePointStatus} role="status">
              Algunos puntos telefónicos no están disponibles en Drupal.
            </p>
          ) : null}
        </>
      ) : (
        <div className={styles.servicePointStatus} role="alert">
          No fue posible cargar los puntos telefónicos desde Drupal.
        </div>
      );
    case "suggestion-boxes":
      return (
        <>
          <figure className={styles.suggestionBoxImageFrame}>
            <Image
              alt={content.image.alt}
              className={styles.suggestionBoxImage}
              height={540}
              src={getPublicResourceUrl(content.image.src, publicBaseUrl)}
              unoptimized
              width={960}
            />
          </figure>
          <ul className={styles.servicePointGrid}>
            {content.locations.map((location) => (
              <li key={location.id}>
                <article className={styles.servicePointCard}>
                  <div className={styles.servicePointBody}>
                    <h4>{location.name}</h4>
                    <dl className={styles.servicePointDetails}>
                      <div>
                        <dt>Dirección</dt>
                        <dd>{location.address}</dd>
                      </div>
                      <div>
                        <dt>Ubicación</dt>
                        <dd>{location.location}</dd>
                      </div>
                    </dl>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </>
      );
    case "petition-guide":
      return (
        <div className={styles.petitionGuide}>
          <div className={styles.petitionGuideIntro}>
            <p>{content.description}</p>
          </div>
          <div className={styles.petitionGuideGrid}>
            <article className={styles.petitionGuideCard}>
              <h4>¿Cómo interponer una petición?</h4>
              <p>{content.filing.description}</p>
              <a
                className={styles.petitionGuideLink}
                href={content.filing.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Radicar una petición
              </a>
            </article>
            <article className={styles.petitionGuideCard}>
              <h4>Seguimiento de peticiones</h4>
              <p>{content.followUp.description}</p>
              <a
                className={styles.petitionGuideLink}
                href={content.followUp.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Consultar una petición
              </a>
            </article>
            <article className={`${styles.petitionGuideCard} ${styles.responseTermsCard}`}>
              <h4>Términos de atención</h4>
              <dl className={styles.responseTerms}>
                {content.responseTerms.map((term) => (
                  <div key={term.category}>
                    <dt>{term.category}</dt>
                    <dd>{term.days} días hábiles</dd>
                  </div>
                ))}
              </dl>
            </article>
          </div>
        </div>
      );
    case "step-guide":
      return (
        <ol className={styles.registrationSteps}>
          {content.steps.map((step, index) => (
            <li className={styles.registrationStep} key={step.title}>
              <span className={styles.registrationStepNumber} aria-hidden="true">
                {index + 1}
              </span>
              <div className={styles.registrationStepContent}>
                <h4>{step.title}</h4>
                <p>{step.description}</p>
                {step.link ? (
                  <a
                    className={styles.petitionGuideLink}
                    href={getPublicResourceUrl(step.link.url, publicBaseUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {step.link.label}
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      );
    case "petition-typology":
      return (
        <ul className={styles.petitionTypologyGrid}>
          {content.items.map((item) => (
            <li key={item.name}>
              <article className={styles.petitionTypologyCard}>
                <h4>{item.name}</h4>
                <p>{item.description}</p>
              </article>
            </li>
          ))}
        </ul>
      );
    case "other-petition-channels":
      return (
        <div className={styles.otherPetitionChannels}>
          <div className={styles.otherChannelGrid}>
            <article className={styles.petitionGuideCard}>
              <h4>Canal virtual</h4>
              <p>
                Sistema Distrital para la Gestión de Peticiones Ciudadanas
                (SDQS) — Bogotá Te Escucha
              </p>
              <a
                className={styles.petitionGuideLink}
                href={content.virtual.systemUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ingresar a Bogotá Te Escucha
              </a>
              <p className={styles.otherChannelEmailLabel}>
                Correo electrónico
              </p>
              <a
                className={styles.otherChannelEmail}
                href={`mailto:${content.virtual.email}`}
              >
                {content.virtual.email}
              </a>
            </article>
            <article className={styles.petitionGuideCard}>
              <h4>Canal telefónico</h4>
              <p>
                PBX: <strong>{content.telephone.pbx}</strong>
              </p>
              <p className={styles.otherChannelEmailLabel}>
                Extensiones de Atención al Ciudadano
              </p>
              <ul className={styles.otherChannelExtensions}>
                {content.telephone.extensions.map((extension) => (
                  <li key={extension}>{extension}</li>
                ))}
              </ul>
            </article>
          </div>
          <section className={styles.petitionGuideCard}>
            <h4>Canal presencial</h4>
            <ul className={styles.otherChannelLocations}>
              {content.inPerson.map((item) => (
                <li key={item.location}>
                  <h5>{item.location}</h5>
                  <p>{item.address}</p>
                </li>
              ))}
            </ul>
          </section>
          <p className={styles.otherChannelSuggestion}>
            {content.suggestionNote}
          </p>
        </div>
      );
    case "documentation":
      return (
        <div className={styles.documentationContent}>
          <div className={styles.proseCard}>
            <p>{content.introduction}</p>
          </div>
          <ul className={styles.documentationGrid}>
            {content.documents.map((document) => (
              <li key={document.url}>
                <DocumentCard
                  label={document.label}
                  href={getPublicResourceUrl(document.url, publicBaseUrl)}
                  kind={document.kind}
                />
              </li>
            ))}
          </ul>
        </div>
      );
    case "team":
      return (
        <ul className={styles.teamGrid}>
          {content.members.map((member) => (
            <TeamProfile key={member.name} member={member} />
          ))}
        </ul>
      );
  }
}

function subsectionPanels(
  subsections: Subsection[],
  publicBaseUrl: string,
  presentialServicePoints: PresentialServicePoint[],
  telephoneServicePoints: TelephoneServicePoint[],
  bulletins: readonly BoletinPqrs[] = [],
): Record<string, ReactNode> {
  return Object.fromEntries(
    subsections.map((subsection) => [
      subsection.id,
      <section
        className={styles.subsection}
        key={subsection.id}
        aria-labelledby={`${subsection.id}-title`}
      >
        <p className={styles.eyebrow}>Atención al ciudadano</p>
        <h3 className={styles.subsectionTitle} id={`${subsection.id}-title`}>
          {subsection.label}
        </h3>
        <SubsectionBody
          content={subsection.content}
          publicBaseUrl={publicBaseUrl}
          subsectionId={subsection.id}
          presentialServicePoints={presentialServicePoints}
          telephoneServicePoints={telephoneServicePoints}
          bulletins={bulletins}
        />
      </section>,
    ]),
  );
}

function SectionHeading({
  iconId,
  kicker,
  title,
  titleId,
}: {
  iconId: HeadingIconId;
  kicker: string;
  title: string;
  titleId?: string;
}) {
  return (
    <div className={styles.sectionHeading}>
      <span className={styles.sectionHeadingIcon} aria-hidden="true">
        <SectionIcon id={iconId} />
      </span>
      <div>
        <p className={styles.eyebrow}>{kicker}</p>
        <h2 className={styles.panelTitle} id={titleId}>
          {title}
        </h2>
      </div>
    </div>
  );
}

function InfoPanel({
  iconId,
  title,
  kicker,
  description,
  children,
}: {
  iconId: HeadingIconId;
  title: string;
  kicker: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <article className={styles.panel} aria-label={title}>
      <SectionHeading iconId={iconId} kicker={kicker} title={title} />
      <div className={styles.proseCard}>
        <p>{description}</p>
      </div>
      {children}
    </article>
  );
}

export default async function PqrsPage() {
  const publicBaseUrl = getPublicBaseUrl();
  const [faculties, sedesResult, bulletins] = await Promise.all([
    getFaculties(),
    cargarSedes(),
    getBoletinesPqrs(),
  ]);
  const presentialServicePoints = getPresentialServicePoints(
    faculties,
    sedesResult.sedes,
  );
  const telephoneServicePoints = getTelephoneServicePoints(
    faculties,
    sedesResult.sedes,
  );

  const latestBulletins = bulletins.slice(0, LATEST_BULLETINS_LIMIT);
  const latestFairs = FAIR_EVENTS.slice(0, LATEST_FAIRS_LIMIT);

  const inicioPanel: ReactNode = (
    <div className={styles.homeBands} aria-label="Inicio">
      <section
        className={`${styles.homeBand} ${styles.homeBandQuickActions}`}
        aria-labelledby="inicio-accesos-title"
      >
        <div className={styles.homeBandInner}>
          <p className={styles.eyebrow}>Gestión rápida</p>
          <h2 className={styles.quickActionsHeading} id="inicio-accesos-title">
            ¿Qué necesitas hacer hoy?
          </h2>
          <ul className={styles.quickActionsGrid}>
            {HOME_QUICK_ACTIONS.map((action) => (
              <li key={action.id}>
                <a
                  className={styles.quickActionCard}
                  href={action.href}
                  target={action.external ? "_blank" : undefined}
                  rel={action.external ? "noopener noreferrer" : undefined}
                >
                  <span className={styles.quickActionIcon} aria-hidden="true">
                    <QuickActionIcon id={action.id} />
                  </span>
                  <span className={styles.quickActionTitle}>
                    {action.title}
                  </span>
                  <span className={styles.quickActionDescription}>
                    {action.description}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className={`${styles.homeBand} ${styles.homeBandBulletins}`}
        aria-labelledby="inicio-boletines-title"
      >
        <div className={styles.homeBandInner}>
          <div className={styles.homeSummaryHeader}>
            <div className={styles.homeSummaryIntro}>
              <div className={styles.sectionHeading}>
                <span className={styles.sectionHeadingIcon} aria-hidden="true">
                  <SectionIcon id="bulletins" />
                </span>
                <div>
                  <p className={styles.eyebrow}>Gestión y divulgación</p>
                  <h2
                    className={styles.subsectionTitle}
                    id="inicio-boletines-title"
                  >
                    Últimos boletines
                  </h2>
                </div>
              </div>
              <p className={styles.homeSummaryDescription}>
                Consulta las ediciones más recientes de los boletines
                informativos mensuales publicados por la Unidad.
              </p>
            </div>
            <a
              className={styles.actionLink}
              href="#atencion-ciudadano-pqrs/boletines"
            >
              Ver todos los boletines
            </a>
          </div>
          <LatestBoletinesGrid bulletins={latestBulletins} />
        </div>
      </section>

      <section
        className={`${styles.homeBand} ${styles.homeBandFairs}`}
        aria-labelledby="inicio-ferias-title"
      >
        <div className={styles.homeBandInner}>
          <div className={styles.homeSummaryHeader}>
            <div className={styles.homeSummaryIntro}>
              <div className={styles.sectionHeading}>
                <span
                  className={`${styles.sectionHeadingIcon} ${styles.sectionHeadingIconOnRed}`}
                  aria-hidden="true"
                >
                  <SectionIcon id="fairs" />
                </span>
                <div>
                  <p className={`${styles.eyebrow} ${styles.eyebrowOnRed}`}>
                    Orientación a la comunidad
                  </p>
                  <h2
                    className={`${styles.subsectionTitle} ${styles.titleOnRed}`}
                    id="inicio-ferias-title"
                  >
                    Últimas ferias universitarias
                  </h2>
                </div>
              </div>
              <p
                className={`${styles.homeSummaryDescription} ${styles.descriptionOnRed}`}
              >
                Conoce las ferias, charlas y visitas recientes en las que la
                Universidad comparte su oferta académica y orienta a aspirantes
                y ciudadanía.
              </p>
            </div>
            <a
              className={`${styles.actionLink} ${styles.actionLinkOnRed}`}
              href="#atencion-ciudadano-pqrs/ferias-universitarias"
            >
              Ver todas las ferias
            </a>
          </div>
          <LatestFairsGrid fairs={latestFairs} />
        </div>
      </section>
    </div>
  );

  const sobreNosotrosPanel: ReactNode = (
    <article className={styles.panel} aria-label="Sobre nosotros">
      <SectionHeading
        iconId="sobre-nosotros"
        kicker="Información institucional"
        title="Sobre nosotros"
      />
      <AnchorNav
        ariaLabel="Secciones de Sobre nosotros"
        items={SOBRE_NOSOTROS.map(({ id, label }) => ({ id, label }))}
        panels={subsectionPanels(SOBRE_NOSOTROS, publicBaseUrl, [], [])}
      />
    </article>
  );

  const atencionPanel: ReactNode = (
    <article className={styles.panel} aria-label="Atención al ciudadano - PQRS">
      <SectionHeading
        iconId="atencion-ciudadano-pqrs"
        kicker="Canales de atención"
        title="Atención al ciudadano - PQRS"
      />
      <AnchorNav
        key="atencion-ciudadano-menu"
        ariaLabel="Canales de Atención al ciudadano - PQRS"
        items={ATENCION_CIUDADANO.map(({ id, label }) => ({ id, label }))}
        groups={ATENCION_CIUDADANO_MENU}
        panels={{
          ...subsectionPanels(
            ATENCION_CIUDADANO,
            publicBaseUrl,
            presentialServicePoints,
            telephoneServicePoints,
          ),
          ...subsectionPanels(
            [DEFENSOR_CIUDADANO],
            publicBaseUrl,
            presentialServicePoints,
            telephoneServicePoints,
          ),
          ...subsectionPanels(
            [PQRS_BOGOTA_TE_ESCUCHA],
            publicBaseUrl,
            presentialServicePoints,
            telephoneServicePoints,
          ),
          ...subsectionPanels(
            [PQRS_REGISTRATION_GUIDE],
            publicBaseUrl,
            presentialServicePoints,
            telephoneServicePoints,
          ),
          ...subsectionPanels(
            [PQRS_SUBMISSION_GUIDE],
            publicBaseUrl,
            presentialServicePoints,
            telephoneServicePoints,
          ),
          ...subsectionPanels(
            [PQRS_FOLLOW_UP_GUIDE],
            publicBaseUrl,
            presentialServicePoints,
            telephoneServicePoints,
          ),
          ...subsectionPanels(
            [PQRS_TIPOLOGIA],
            publicBaseUrl,
            presentialServicePoints,
            telephoneServicePoints,
          ),
          ...subsectionPanels(
            [PQRS_OTROS_MEDIOS],
            publicBaseUrl,
            presentialServicePoints,
            telephoneServicePoints,
          ),
          ...subsectionPanels(
            [PQRS_DOCUMENTACION],
            publicBaseUrl,
            presentialServicePoints,
            telephoneServicePoints,
          ),
          ...subsectionPanels(
            PQRS_ADDITIONAL_SECTIONS,
            publicBaseUrl,
            presentialServicePoints,
            telephoneServicePoints,
            bulletins,
          ),
        }}
      />
    </article>
  );

  const tramitesPanel: ReactNode = (
    <InfoPanel
      iconId="tramites-servicios"
      title="Trámites y servicios"
      kicker="Información para la ciudadanía"
      description="Consulta los trámites y otros procedimientos administrativos de la Universidad Distrital, así como los directorios oficiales para ampliar la información."
    >
      <section aria-labelledby="tramites-procedures-title">
        <h3 className={styles.subsectionTitle} id="tramites-procedures-title">
          Trámites y otros procedimientos administrativos
        </h3>
        <ol className={styles.procedureList}>
          {TRAMITES_SERVICIOS.procedures.map((procedure, index) => (
            <li key={procedure}>
              <span className={styles.functionNumber} aria-hidden="true">
                {index + 1}
              </span>
              <span>{procedure}</span>
            </li>
          ))}
        </ol>
      </section>
      <section aria-labelledby="tramites-guide-title">
        <h3 className={styles.subsectionTitle} id="tramites-guide-title">
          Guía de Trámites y Servicio de Bogotá - Sistema Único de Información
          de Trámites
        </h3>
        <div className={styles.proseCard}>
          <p>
            La oficina de Quejas, Reclamos y Atención al Ciudadano lo invita a
            conocer más acerca de los{" "}
            <a
              className={styles.inlineDocumentLink}
              href={TRAMITES_SERVICIOS.directoryLinks[0].url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {TRAMITES_SERVICIOS.directoryLinks[0].label}
            </a>{" "}
            y el{" "}
            <a
              className={styles.inlineDocumentLink}
              href={TRAMITES_SERVICIOS.directoryLinks[1].url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {TRAMITES_SERVICIOS.directoryLinks[1].label}
            </a>
            .
          </p>
        </div>
      </section>
    </InfoPanel>
  );

  const sigudPanel: ReactNode = (
    <article
      className={styles.panel}
      aria-label="Procesos Asociados al SIGUD"
    >
      <SectionHeading
        iconId="procesos-sigud"
        kicker="Sistema Integrado de Gestión"
        title="Procesos Asociados al SIGUD"
      />
      <div className={styles.proseCard}>
        <p>
          Consulta el documento asociado al proceso de Servicio al Ciudadano.
        </p>
        <DocumentCard
          className={styles.sigudDocumentCard}
          label="Servicio al Ciudadano"
          href="https://udistrital.darumasoftware.com/app.php/staff/document/viewPublic?index=958"
          kind="enlace"
        />
      </div>
    </article>
  );

  const panels: Record<string, ReactNode> = {
    inicio: inicioPanel,
    "sobre-nosotros": sobreNosotrosPanel,
    "atencion-ciudadano-pqrs": atencionPanel,
    "tramites-servicios": tramitesPanel,
    "procesos-sigud": sigudPanel,
  };

  return (
    <main className={styles.page}>
      <PqrsHero />
      <BreadCrumbs variant="onDark" />
      <SectionTabs
        sections={SECTIONS.map((section) => ({
          ...section,
          icon: <SectionIcon id={section.id} />,
        }))}
        panels={panels}
        ariaLabel="Secciones de la Unidad de Quejas, Reclamos y Atención al Ciudadano"
        contentClassName={styles.tabsContent}
      />
      <PqrsContactFooter />
    </main>
  );
}

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import UdLogo from "@/components/common/ud-logo";
import BreadCrumbs from "@/components/common/bread-crumbs/bread-crumbs";
import SectionTabs from "@/components/common/section-tabs/section-tabs";
import { getMapUrl } from "@/lib/maps";
import { getCurriculoCalidadPage } from "@/services/curriculo-calidad";
import { getCycNuestraGestion } from "@/services/cyc-nuestra-gestion";
import { getCycPlanDeAccion } from "@/services/cyc-plan-de-accion";
import { getCycInformesDeGestion } from "@/services/cyc-informes-de-gestion";
import { getComiteInstitucionalTerms } from "@/services/comite-institucional-files";
import { getFaculties } from "@/services/facultades";
import FacultiesSection from "@/app/components/home/FacultiesSection";
import type { Faculty } from "@/types/domain";
import PurposesDiagram from "./components/purposes-diagram/purposes-diagram";
import SigudEmbedPanel from "./components/sigud-embed-panel/sigud-embed-panel";
import AnchorNav from "@/components/common/anchor-nav/anchor-nav";
import PlanDeAccionBar from "./components/plan-de-accion-bar/plan-de-accion-bar";
import InformesDeGestionBar from "./components/informes-de-gestion-bar/informes-de-gestion-bar";
import EquipoTabs from "./components/equipo-tabs/equipo-tabs";
import EstadisticasDashboard from "./components/estadisticas-dashboard/estadisticas-dashboard";
import ComunicadosLista from "./components/comunicados-lista/comunicados-lista";
import ProgramasRegistro from "./components/programas-registro/programas-registro";
import RequerimientosTabs from "./components/requerimientos-tabs/requerimientos-tabs";
import { cargarOfertaAcademica } from "@/services/oferta-academica";
import { getRegistroCalificadoContent } from "@/services/registro-calificado";
import { getTramitesRegistroCalificado } from "@/services/tramites-registro-calificado";
import { getProcesosDocumentosNormatividad } from "@/services/procesos-documentos-normatividad";
import {
  DocumentosGuia,
  Normatividad,
  ProcesosProcedimientos,
} from "./components/procesos-documentos-normatividad/procesos-documentos-normatividad";
import { getEquipoCyc } from "@/services/equipo-cyc";
import { getEstadisticasSemestre } from "@/services/estadisticas-semestre";
import { getCirculares } from "@/services/circulares";
import {
  SECTIONS,
  COMITE_SECCIONES,
  COMITE_INTRO,
  ACREDITACION_SECCIONES,
  REGISTRO_SECCIONES,
  REGISTRO_CALIFICADO_INTRO,
  REGISTRO_DOCUMENTACION_PESTANAS,
  GESTION_CURRICULAR_INTRO,
  GESTION_CURRICULAR_DOCUMENTOS,
  SIGUD_DOCUMENTOS,
} from "./content";
import { SectionIcon } from "./icons";
import styles from "./page.module.css";

const RUTAS_CURRICULO_CALIDAD = new Map([
  ["artes-asab", "artes-asab"],
  ["ciencias-educacion", "ciencias-educacion"],
  ["ciencias-matematicas-naturales", "ciencias-matematicas-naturales"],
  ["ciencias-salud", "ciencias-salud"],
  ["ingenieria", "ingenieria"],
  ["medio-ambiente-recursos-naturales", "medio-ambiente"],
  ["tecnologica", "tecnologica"],
]);

function aFacultadesCurriculoCalidad(faculties: Faculty[]): Faculty[] {
  return faculties.flatMap((faculty) => {
    const partes = faculty.href.split("/").filter(Boolean);
    const slug = partes[partes.length - 1];
    const ruta = slug ? RUTAS_CURRICULO_CALIDAD.get(slug) : undefined;
    return ruta ? [{ ...faculty, href: `/curriculo-calidad/${ruta}` }] : [];
  });
}

export default async function CurriculoCalidadPage() {
  let page = null;
  const facultiesPromise = getFaculties();
  const nuestraGestionPromise = getCycNuestraGestion();
  const planDeAccionPromise = getCycPlanDeAccion();
  const informesDeGestionPromise = getCycInformesDeGestion();
  const comiteTermsPromise = getComiteInstitucionalTerms();
  const equipoCycPromise = getEquipoCyc();
  const estadisticasPromise = getEstadisticasSemestre();
  const circularesPromise = getCirculares();
  const ofertaPromise = cargarOfertaAcademica();
  const registroCalificadoContentPromise = getRegistroCalificadoContent();
  const tramitesRegistroCalificadoPromise = getTramitesRegistroCalificado();
  const procesosDocumentosNormatividadPromise =
    getProcesosDocumentosNormatividad();

  try {
    page = await getCurriculoCalidadPage();
  } catch (error) {
    console.error("No se pudo cargar Currículo y calidad:", error);
  }

  if (!page) {
    return (
      <main className={styles.page}>
        <section className={styles.section}>
          <h1 className={styles.sectionTitle}>Currículo y calidad</h1>
          <p>Contenido no disponible.</p>
        </section>
      </main>
    );
  }

  const mapUrl = getMapUrl(page.address);
  const faculties = aFacultadesCurriculoCalidad(await facultiesPromise);
  const nuestraGestion = await nuestraGestionPromise;
  const planesDeAccion = await planDeAccionPromise;
  const informesDeGestion = await informesDeGestionPromise;
  const comiteTerms = await comiteTermsPromise;
  const equipoCyc = await equipoCycPromise;
  const estadisticas = await estadisticasPromise;
  const circulares = await circularesPromise;
  const oferta = await ofertaPromise;
  const registroCalificadoContent = await registroCalificadoContentPromise;
  const tramitesRegistroCalificado = await tramitesRegistroCalificadoPromise;
  const procesosDocumentosNormatividad =
    await procesosDocumentosNormatividadPromise;

  /* ---- Panel "Inicio" (lo que ya estaba) ---- */
  const inicioPanel: ReactNode = (
    <>
      <section className={styles.aboutSection} aria-labelledby="about-title">
        <div className={`${styles.section} ${styles.about}`}>
          <div className={styles.aboutCopy}>
            <p className={styles.eyebrow}>Sobre nosotros</p>
            <h2 className={styles.sectionTitle} id="about-title">
              Subsistema de Currículo y Calidad
            </h2>
            <div
              className={styles.richText}
              dangerouslySetInnerHTML={{ __html: page.aboutHtml }}
            />
          </div>
          <div className={styles.aboutMedia}>
            {page.aboutImageUrl && (
              <Image
                alt={page.aboutImageAlt}
                className={styles.aboutImage}
                fill
                sizes="(max-width: 768px) 100vw, 65vw"
                src={page.aboutImageUrl}
              />
            )}
          </div>
        </div>
      </section>

      <PurposesDiagram />

      <FacultiesSection
        faculties={faculties}
        title="Currículo y calidad por facultad"
      />
    </>
  );

  /* ---- Comité institucional (con submenú lateral) ---- */
  const comitePanel: ReactNode = (
    <article className={styles.panel} aria-labelledby="comite-title">
      <div className={styles.sectionHeading}>
        <span className={styles.sectionHeadingIcon} aria-hidden="true">
          <SectionIcon id="comite-institucional" />
        </span>
        <div>
          <p className={styles.sectionKicker}>Gobierno del subsistema</p>
          <h2 id="comite-title">Comité institucional</h2>
        </div>
      </div>

      <AnchorNav
        items={COMITE_SECCIONES}
        panels={{
          "nuestra-gestion": (
            <section id="nuestra-gestion" className={styles.subSection}>
          <h3 className={styles.gestionSectionTitle}>Nuestra gestión</h3>
          {nuestraGestion.length > 0 ? (
            <div className={styles.gestionBlocks}>
              {nuestraGestion.map((item) => (
                <article className={styles.gestionBlock} key={item.id}>
                  <h4 className={styles.gestionTitle}>{item.title}</h4>
                  <div
                    className={styles.richText}
                    dangerouslySetInnerHTML={{ __html: item.contentHtml }}
                  />
                  {item.title.toLowerCase().includes("comite institucional") ? (
                    <div className={styles.comiteLinks}>
                      {comiteTerms.map((term) => (
                        <Link
                          className={styles.comiteLink}
                          href={`/curriculo-calidad/comite-institucional?tipo=${term.slug}`}
                          key={term.id}
                        >
                          {term.name}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                  {item.title.toLowerCase().includes("plan de acción") ? (
                    <PlanDeAccionBar items={planesDeAccion} />
                  ) : null}
                  {item.title.toLowerCase().includes("informe") ? (
                    <InformesDeGestionBar items={informesDeGestion} />
                  ) : null}
                </article>
              ))}
            </div>
          ) : (
            <div className={`${styles.proseCard} ${styles.gestionFallback}`}>
              {COMITE_INTRO.map((parrafo, index) => (
                <p key={index}>{parrafo}</p>
              ))}
            </div>
          )}
            </section>
          ),

          "equipo-trabajo": (
            <section id="equipo-trabajo" className={styles.subSection}>
              <h3 className={styles.subSectionTitle}>Equipo de trabajo</h3>
              <EquipoTabs integrantes={equipoCyc} />
            </section>
          ),

          estadisticas: (
            <section id="estadisticas" className={styles.subSection}>
              <h3 className={styles.subSectionTitle}>Estadísticas</h3>
              <EstadisticasDashboard semestres={estadisticas} />
            </section>
          ),

          comunicaciones: (
            <section id="comunicaciones" className={styles.subSection}>
              <h3 className={styles.subSectionTitle}>Comunicaciones</h3>
              <ComunicadosLista circulares={circulares} />
            </section>
          ),
        }}
      />
    </article>
  );

  /* ---- Registro calificado ---- */
  const registroPanel: ReactNode = (
    <article className={styles.panel} aria-labelledby="registro-title">
      <div className={styles.sectionHeading}>
        <span className={styles.sectionHeadingIcon} aria-hidden="true">
          <SectionIcon id="registro-calificado" />
        </span>
        <div>
          <p className={styles.sectionKicker}>Programas académicos</p>
          <h2 id="registro-title">Registro calificado</h2>
        </div>
      </div>

      <AnchorNav
        items={REGISTRO_SECCIONES}
        panels={Object.fromEntries(
          REGISTRO_SECCIONES.flatMap<[string, ReactNode]>((seccion) =>
            seccion.children
              ? seccion.children.map<[string, ReactNode]>((child) => [
                  child.id,
                  <section id={child.id} className={styles.subSection} key={child.id}>
                    <h3 className={styles.subSectionTitle}>{child.label}</h3>
                    {procesosDocumentosNormatividad ? (
                      child.id === "procesos-procedimientos" ? (
                        <ProcesosProcedimientos
                          html={procesosDocumentosNormatividad.procesosHtml}
                        />
                      ) : child.id === "documentos-guia" ? (
                        <DocumentosGuia
                          documentos={procesosDocumentosNormatividad.documentosGuia}
                        />
                      ) : (
                        <Normatividad
                          categorias={procesosDocumentosNormatividad.normatividad}
                        />
                      )
                    ) : (
                      <div
                        className={styles.richText}
                        dangerouslySetInnerHTML={{
                          __html:
                            REGISTRO_DOCUMENTACION_PESTANAS.find(
                              (pestana) => pestana.id === child.id,
                            )?.contentHtml ?? "",
                        }}
                      />
                    )}
                  </section>,
                ])
              : [
                  [
                    seccion.id,
                    <section id={seccion.id} className={styles.subSection} key={seccion.id}>
                      <h3 className={styles.subSectionTitle}>{seccion.label}</h3>
                      {seccion.id === "programas-registro" ? (
                        <ProgramasRegistro
                          programas={oferta.programas}
                          noDisponible={oferta.noDisponible}
                        />
                      ) : seccion.id === "requerimientos" && tramitesRegistroCalificado.length > 0 ? (
                        <RequerimientosTabs requerimientos={tramitesRegistroCalificado} />
                      ) : seccion.id === "que-es" && registroCalificadoContent?.tipo === "separado" ? (
                        <>
                          <div
                            className={styles.richText}
                            dangerouslySetInnerHTML={{
                              __html: registroCalificadoContent.introduccionHtml,
                            }}
                          />
                          <div className={styles.registroTables}>
                            <details className={styles.registroTable}>
                              <summary>Condiciones de calidad del programa</summary>
                              <div
                                className={styles.richText}
                                dangerouslySetInnerHTML={{
                                  __html: registroCalificadoContent.tabla1Html,
                                }}
                              />
                            </details>
                            <details className={styles.registroTable}>
                              <summary>Condiciones de calidad institucionales</summary>
                              <div
                                className={styles.richText}
                                dangerouslySetInnerHTML={{
                                  __html: registroCalificadoContent.tabla2Html,
                                }}
                              />
                            </details>
                          </div>
                          <aside
                            className={styles.registroNote}
                            dangerouslySetInnerHTML={{
                              __html: registroCalificadoContent.notaHtml,
                            }}
                          />
                        </>
                      ) : seccion.id === "que-es" && registroCalificadoContent?.tipo === "legado" ? (
                        <div
                          className={styles.richText}
                          dangerouslySetInnerHTML={{
                            __html: registroCalificadoContent.contentHtml,
                          }}
                        />
                      ) : (
                        <div className={`${styles.proseCard} ${styles.gestionFallback}`}>
                          {REGISTRO_CALIFICADO_INTRO.map((parrafo, index) => (
                            <p key={index}>{parrafo}</p>
                          ))}
                        </div>
                      )}
                    </section>,
                  ],
                ],
          ),
        )}
      />
    </article>
  );

  /* ---- Acreditación ---- */
  const acreditacionPanel: ReactNode = (
    <article className={styles.panel} aria-labelledby="acreditacion-title">
      <div className={styles.sectionHeading}>
        <span className={styles.sectionHeadingIcon} aria-hidden="true">
          <SectionIcon id="acreditacion" />
        </span>
        <div>
          <p className={styles.sectionKicker}>Calidad académica</p>
          <h2 id="acreditacion-title">Acreditación</h2>
        </div>
      </div>

      <AnchorNav
        ariaLabel="Subsecciones de Acreditación"
        items={ACREDITACION_SECCIONES}
        panels={Object.fromEntries(
          ACREDITACION_SECCIONES.flatMap<[string, ReactNode]>((seccion) =>
            seccion.children
              ? seccion.children.map<[string, ReactNode]>((child) => [
                  child.id,
                  <section
                    id={child.id}
                    className={styles.subSection}
                    key={child.id}
                  >
                    <h3 className={styles.subSectionTitle}>{child.label}</h3>
                  </section>,
                ])
              : [
                  [
                    seccion.id,
                    <section
                      id={seccion.id}
                      className={styles.subSection}
                      key={seccion.id}
                    >
                      <h3 className={styles.subSectionTitle}>{seccion.label}</h3>
                      {seccion.id === "programas-acreditacion" && (
                        <ProgramasRegistro
                          programas={oferta.programas}
                          noDisponible={oferta.noDisponible}
                          tipo="acreditacion"
                        />
                      )}
                    </section>,
                  ],
                ],
          ),
        )}
      />
    </article>
  );

  /* ---- Gestión curricular ---- */
  const gestionPanel: ReactNode = (
    <article className={styles.panel} aria-labelledby="gestion-title">
      <div className={styles.sectionHeading}>
        <span className={styles.sectionHeadingIcon} aria-hidden="true">
          <SectionIcon id="gestion-curricular" />
        </span>
        <div>
          <p className={styles.sectionKicker}>Planes de estudio</p>
          <h2 id="gestion-title">Gestión curricular</h2>
        </div>
      </div>

      <div className={styles.proseCard}>
        {GESTION_CURRICULAR_INTRO.map((parrafo, index) => (
          <p key={index}>{parrafo}</p>
        ))}
      </div>

      <div className={styles.docsGrid}>
        {GESTION_CURRICULAR_DOCUMENTOS.map((doc, index) => (
          <div className={styles.docCard} key={index}>
            <h3>Documento {index + 1}</h3>
            <p>{doc}</p>
          </div>
        ))}
      </div>
    </article>
  );

  /* ---- Procesos SIGUD ---- */
  const sigudPanel: ReactNode = (
    <article className={styles.panel} aria-labelledby="sigud-title">
      <div className={styles.sectionHeading}>
        <span className={styles.sectionHeadingIcon} aria-hidden="true">
          <SectionIcon id="procesos-sigud" />
        </span>
        <div>
          <p className={styles.sectionKicker}>Sistema de gestión documental</p>
          <h2 id="sigud-title">Procesos SIGUD</h2>
        </div>
      </div>

      {SIGUD_DOCUMENTOS.map((documento) => (
        <SigudEmbedPanel
          key={documento.id}
          id={documento.id}
          kicker="Procesos SIGUD"
          title={documento.label}
          url={documento.url}
          embeddable={documento.embeddable}
        />
      ))}
    </article>
  );

  const panels: Record<string, ReactNode> = {
    inicio: inicioPanel,
    "comite-institucional": comitePanel,
    "registro-calificado": registroPanel,
    acreditacion: acreditacionPanel,
    "gestion-curricular": gestionPanel,
    "procesos-sigud": sigudPanel,
  };

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        {page.heroImageUrl ? (
          <Image
            alt={page.heroImageAlt}
            className={styles.heroImage}
            fill
            priority
            sizes="100vw"
            src={page.heroImageUrl}
          />
        ) : (
          <div className={styles.heroFallback} aria-hidden="true" />
        )}
        <div className={styles.heroContent}>
          <UdLogo className={styles.logo} />
          <h1 className={styles.heroTitle}>Currículo y calidad</h1>
        </div>
      </header>
      <BreadCrumbs variant="onDark" />

      <SectionTabs
        sections={SECTIONS.map((s) => ({
          ...s,
          icon: <SectionIcon id={s.id} />,
        }))}
        panels={panels}
        ariaLabel="Secciones de Currículo y calidad"
        contentClassName={styles.tabsContent}
      />

      <section className={styles.contactSection} aria-labelledby="contact-title">
        <div className={`${styles.section} ${styles.contact}`}>
          <div>
            <h2 className={styles.sectionTitle} id="contact-title">
              Contacto
            </h2>
            <div
              className={styles.contactDetails}
              dangerouslySetInnerHTML={{ __html: page.contactHtml }}
            />
          </div>
          {mapUrl && (
          <div>
            <h3 className={styles.mapTitle}>Ubicación</h3>
            <iframe
              className={styles.map}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={mapUrl}
              title="Mapa de ubicación del Subsistema de Currículo y Calidad"
            />
          </div>
          )}
        </div>
      </section>
    </main>
  );
}

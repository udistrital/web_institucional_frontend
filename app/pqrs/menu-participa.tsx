"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type SVGProps,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import DocumentCard, {
  getDocumentKindFromUrl,
} from "@/components/common/document-card/document-card";
import {
  MENU_PARTICIPA_INTRODUCTION,
  MENU_PARTICIPA_TOPICS,
  type MenuParticipaLink,
  type MenuParticipaTopic,
  type MenuParticipaTopicId,
} from "./menu-participa-data";
import styles from "./menu-participa.module.css";

const baseIconProps: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
};

const TOPIC_ICONS: Record<
  MenuParticipaTopicId,
  (props: SVGProps<SVGSVGElement>) => ReactNode
> = {
  "participa-identificacion-problemas": (props) => (
    <svg {...baseIconProps} {...props}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <circle cx="11.5" cy="14.5" r="2.5" />
      <path d="M13.3 16.3 15 18" />
    </svg>
  ),
  "participa-planeacion-presupuesto": (props) => (
    <svg {...baseIconProps} {...props}>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  ),
  "participa-consulta-ciudadana": (props) => (
    <svg {...baseIconProps} {...props}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <path d="M8 9h8" />
      <path d="M8 13h5" />
    </svg>
  ),
  "participa-colaboracion-innovacion": (props) => (
    <svg {...baseIconProps} {...props}>
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path d="M12 2a7 7 0 0 0-4 12.74c.6.5 1 1.2 1 1.96V18h6v-1.3c0-.76.4-1.46 1-1.96A7 7 0 0 0 12 2z" />
    </svg>
  ),
  "participa-rendicion-cuentas": (props) => (
    <svg {...baseIconProps} {...props}>
      <path d="M3 3v18h18" />
      <path d="M7 16v-5" />
      <path d="M12 16V8" />
      <path d="M17 16v-9" />
    </svg>
  ),
  "participa-control-ciudadano": (props) => (
    <svg {...baseIconProps} {...props}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
};

function TopicIcon({
  id,
  ...props
}: { id: MenuParticipaTopicId } & SVGProps<SVGSVGElement>) {
  return <>{TOPIC_ICONS[id](props)}</>;
}

const normalizar = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

function renderParagraphSegment(
  segment: string | MenuParticipaLink,
  index: number,
) {
  if (typeof segment === "string") return segment;
  return (
    <a
      key={`${segment.url}-${index}`}
      className={styles.inlineLink}
      href={segment.url}
      rel="noopener noreferrer"
      target="_blank"
    >
      {segment.label}
    </a>
  );
}

type ResultadoBusqueda = {
  enlace: MenuParticipaLink;
  temaNumero: number;
  temaTitulo: string;
  subseccionNumero: string;
  cajaTitulo: string;
};

export default function MenuParticipaContent() {
  const reduceMotion = useReducedMotion();
  const duracion = reduceMotion ? 0 : 0.3;
  const [activo, setActivo] = useState<MenuParticipaTopic | null>(null);
  const [subseccionAbierta, setSubseccionAbierta] = useState<string | null>(
    null,
  );
  const [scrollTargetId, setScrollTargetId] = useState<string | null>(null);
  const [termino, setTermino] = useState("");
  const buscadorId = useId();
  const buscadorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!activo) return;

    const frame = window.requestAnimationFrame(() => {
      buscadorRef.current?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [activo, reduceMotion]);

  useEffect(() => {
    if (!activo || !subseccionAbierta) return;

    let frame = 0;
    const timeout = window.setTimeout(() => {
      frame = window.requestAnimationFrame(() => {
        const heading = document.getElementById(
          `participa-subseccion-${activo.id}-${subseccionAbierta}-heading`,
        );
        if (!heading) return;

        setScrollTargetId(heading.id);
      });
    }, duracion * 1000);

    return () => {
      window.clearTimeout(timeout);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [activo, duracion, subseccionAbierta]);

  useEffect(() => {
    if (!scrollTargetId) return;

    const frame = window.requestAnimationFrame(() => {
      const heading = document.getElementById(scrollTargetId);
      if (!heading) return;

      const margenSuperior = Number.parseFloat(
        getComputedStyle(heading).scrollMarginTop,
      );
      const destino =
        heading.getBoundingClientRect().top +
        window.scrollY -
        (Number.isFinite(margenSuperior) ? margenSuperior : 0);

      window.scrollTo({
        top: Math.max(0, destino),
        behavior: reduceMotion ? "auto" : "smooth",
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [reduceMotion, scrollTargetId]);

  const terminoLimpio = termino.trim();
  const busquedaActiva = terminoLimpio.length > 0;

  const resultados = useMemo<ResultadoBusqueda[]>(() => {
    if (!busquedaActiva) return [];
    const palabras = normalizar(terminoLimpio)
      .split(/\s+/)
      .filter(Boolean);
    if (palabras.length === 0) return [];

    const vistos = new Set<string>();
    const encontrados: ResultadoBusqueda[] = [];

    for (const tema of MENU_PARTICIPA_TOPICS) {
      tema.toolboxes.forEach((caja, index) => {
        const subseccionNumero = `${tema.number}.${index + 1}`;
        for (const enlace of caja.links) {
          const textoBuscable = normalizar(`${enlace.label} ${caja.title}`);
          if (palabras.every((palabra) => textoBuscable.includes(palabra))) {
            const clave = `${enlace.url}::${enlace.label}`;
            if (!vistos.has(clave)) {
              vistos.add(clave);
              encontrados.push({
                enlace,
                temaNumero: tema.number,
                temaTitulo: tema.label,
                subseccionNumero,
                cajaTitulo: caja.title,
              });
            }
          }
        }
      });
    }

    return encontrados;
  }, [busquedaActiva, terminoLimpio]);

  const alternarTema = (tema: MenuParticipaTopic) => {
    const cerrando = activo?.id === tema.id;
    setSubseccionAbierta(null);
    setScrollTargetId(null);
    setActivo(cerrando ? null : tema);
  };

  const limpiarBusqueda = () => setTermino("");

  return (
    <div className={styles.container}>
      <div className={styles.intro}>
        <p className={styles.introKicker}>
          {MENU_PARTICIPA_INTRODUCTION.kicker}
        </p>
        <p className={styles.introText}>
          {MENU_PARTICIPA_INTRODUCTION.description}
        </p>
        <p className={styles.introText}>
          {MENU_PARTICIPA_INTRODUCTION.guidance}
        </p>
      </div>

      <div className={styles.buscador} ref={buscadorRef}>
        <label className={styles.buscadorLabel} htmlFor={buscadorId}>
          Buscar herramientas y documentos
        </label>
        <div className={styles.buscadorCampo}>
          <span className={styles.buscadorIcono} aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </span>
          <input
            id={buscadorId}
            type="search"
            className={styles.buscadorInput}
            value={termino}
            onChange={(event) => setTermino(event.target.value)}
            placeholder="Busca un recurso o enlace (ej. rendición de cuentas, presupuesto, PQRS)"
            autoComplete="off"
          />
          {busquedaActiva ? (
            <button
              type="button"
              className={styles.buscadorLimpiar}
              onClick={limpiarBusqueda}
              aria-label="Limpiar búsqueda"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          ) : null}
        </div>
      </div>

      {busquedaActiva ? (
        <div className={styles.resultados}>
          {resultados.length === 0 ? (
            <div className={styles.resultadosVacio} role="status">
              <p className={styles.resultadosVacioTexto}>
                No se encontraron resultados para{" "}
                <strong>&ldquo;{terminoLimpio}&rdquo;</strong>. Prueba con otras
                palabras o revisa las categorías del menú.
              </p>
              <button
                type="button"
                className={styles.resultadosVacioBoton}
                onClick={limpiarBusqueda}
              >
                Limpiar búsqueda
              </button>
            </div>
          ) : (
            <>
              <p className={styles.resultadosContador} role="status">
                {resultados.length}{" "}
                {resultados.length === 1 ? "resultado" : "resultados"} para{" "}
                <strong>&ldquo;{terminoLimpio}&rdquo;</strong>
              </p>
              <ul className={styles.resultadosGrid}>
                {resultados.map((resultado) => (
                  <li
                    key={`${resultado.enlace.url}-${resultado.enlace.label}`}
                  >
                    <DocumentCard
                      label={resultado.enlace.label}
                      href={resultado.enlace.url}
                      hideArrowOnMobile
                      kind={getDocumentKindFromUrl(resultado.enlace.url)}
                      description={`${resultado.temaNumero} · ${resultado.temaTitulo} › ${resultado.subseccionNumero} ${resultado.cajaTitulo}`}
                    />
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      ) : (
        <AnimatePresence mode="wait" initial={false}>
          {!activo ? (
            <motion.ul
              key="mosaico"
              className={styles.mosaico}
              id="menu-participa-mosaico"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: duracion, ease: "easeInOut" }}
            >
              {MENU_PARTICIPA_TOPICS.map((tema) => (
                <li key={tema.id}>
                  <button
                    type="button"
                    className={styles.tarjeta}
                    onClick={() => alternarTema(tema)}
                    aria-controls="detalle-menu-participa"
                  >
                    <span className={styles.tarjetaIcono} aria-hidden="true">
                      <TopicIcon id={tema.id} />
                    </span>
                    <span className={styles.tarjetaTitulo}>
                      <span className={styles.tarjetaNumero}>
                        {tema.number}.
                      </span>{" "}
                      {tema.label}
                    </span>
                    <span className={styles.tarjetaDescripcion}>
                      {tema.description}
                    </span>
                    <span className={styles.tarjetaVerMas} aria-hidden="true">
                      Ver información
                      <svg
                        className={styles.tarjetaVerMasIcono}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                  </button>
                </li>
              ))}
            </motion.ul>
          ) : (
            <motion.div
              id="detalle-menu-participa"
              key={activo.id}
              className={styles.detalle}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
              transition={{ duration: duracion, ease: "easeInOut" }}
            >
              <div className={styles.detalleInner}>
                <div className={styles.detalleHeader}>
                  <button
                    type="button"
                    className={styles.detalleVolver}
                    onClick={() => {
                      setSubseccionAbierta(null);
                      setScrollTargetId(null);
                      setActivo(null);
                    }}
                  >
                    <svg
                      className={styles.detalleVolverIcono}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M19 12H5" />
                      <path d="m12 19-7-7 7-7" />
                    </svg>
                    Volver
                  </button>
                  <span
                    className={styles.detalleHeaderIcono}
                    aria-hidden="true"
                  >
                    <TopicIcon id={activo.id} />
                  </span>
                  <h4 className={styles.detalleTitulo}>
                    <span className={styles.detalleNumero}>
                      {activo.number}.
                    </span>{" "}
                    {activo.label}
                  </h4>
                </div>

                <div className={styles.detalleDescripcion}>
                  {activo.paragraphs.map((paragraph, index) => (
                    <p key={`${activo.id}-paragraph-${index}`}>
                      {paragraph.map(renderParagraphSegment)}
                    </p>
                  ))}
                </div>

                {activo.responseTerms ? (
                  <section
                    className={styles.tiemposRespuesta}
                    aria-labelledby={`${activo.id}-response-terms`}
                  >
                    <h5
                      className={styles.tiemposTitulo}
                      id={`${activo.id}-response-terms`}
                    >
                      Tiempos de respuesta a los requerimientos
                    </h5>
                    <dl className={styles.tiemposLista}>
                      {activo.responseTerms.map((term) => (
                        <div key={term.description}>
                          <dt>{term.description}</dt>
                          <dd>{term.days} días hábiles</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                ) : null}

                {activo.toolboxes.length === 1 ? (
                  <ul className={styles.documentos}>
                    {activo.toolboxes[0].links.map((enlace) => (
                      <li key={`${enlace.url}-${enlace.label}`}>
                        <DocumentCard
                          label={enlace.label}
                          href={enlace.url}
                          hideArrowOnMobile
                          kind={getDocumentKindFromUrl(enlace.url)}
                        />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className={styles.subsecciones}>
                    {activo.toolboxes.map((caja, index) => {
                      const numeroSub = `${activo.number}.${index + 1}`;
                      const subAbierta = subseccionAbierta === numeroSub;
                      const panelId = `participa-subseccion-${activo.id}-${numeroSub}`;
                      return (
                        <section className={styles.subseccion} key={caja.title}>
                          <h5
                            className={styles.subseccionTitulo}
                            id={`${panelId}-heading`}
                          >
                            <button
                              type="button"
                              className={styles.subseccionToggle}
                              aria-expanded={subAbierta}
                              aria-controls={panelId}
                              onClick={() => {
                                setScrollTargetId(null);
                                setSubseccionAbierta(
                                  subAbierta ? null : numeroSub,
                                );
                              }}
                            >
                              <span className={styles.subseccionToggleTexto}>
                                {numeroSub}. {caja.title}
                              </span>
                              <svg
                                className={styles.subseccionChevron}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <polyline points="6 9 12 15 18 9" />
                              </svg>
                            </button>
                          </h5>
                          <AnimatePresence initial={false}>
                            {subAbierta ? (
                              <motion.div
                                id={panelId}
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{
                                  duration: duracion,
                                  ease: "easeInOut",
                                }}
                                style={{ overflow: "hidden" }}
                              >
                                <ul className={styles.documentos}>
                                  {caja.links.map((enlace) => (
                                    <li key={`${enlace.url}-${enlace.label}`}>
                                      <DocumentCard
                                        label={enlace.label}
                                        href={enlace.url}
                                        hideArrowOnMobile
                                        kind={getDocumentKindFromUrl(enlace.url)}
                                      />
                                    </li>
                                  ))}
                                </ul>
                              </motion.div>
                            ) : null}
                          </AnimatePresence>
                        </section>
                      );
                    })}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}

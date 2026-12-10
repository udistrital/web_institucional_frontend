"use client";

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import styles from "./org-chart.module.css";
import LucideIcon from "./lucide-icon-local";
import { ICONO_TIPO } from "./org-chart-icons";
import type { NodoOrganigrama, TipoNodoOrg } from "./types";

/**
 * Organigrama interactivo renderizado desde un árbol de datos.
 *
 * Presenta la jerarquía como un DIAGRAMA TOP-DOWN tipo mapa mental / organigrama
 * clásico: cada dependencia es una tarjeta COMPACTA (solo icono y nombre, con
 * acento por tipo), el padre se centra ENCIMA de sus hijos y los hijos se
 * despliegan en una FILA HORIZONTAL debajo, unidos por conectores en forma de
 * "peine" (una bajada desde el padre, una barra horizontal entre hermanos y una
 * derivación vertical tipada hacia cada hijo), dibujados en CSS. El árbol se
 * muestra COMPLETO (todo expandido) de entrada.
 *
 * Como el mapa completo es más ancho que la página, se presenta en un VISOR con
 * PAN & ZOOM: una capa interior (`.canvas`) se transforma con translate+scale.
 * El visor hace zoom-to-fit al cargar (todo el mapa visible), permite acercar/
 * alejar con la RUEDA del ratón centrada en el puntero, y DESPLAZARSE
 * arrastrando (clic sostenido dentro del recuadro). Un clic simple sobre una
 * tarjeta abre su detalle; si el puntero se arrastra más de un umbral, el gesto
 * se interpreta como pan y no abre el modal. Controles de la barra: acercar,
 * alejar, ajustar a pantalla y pantalla completa (Fullscreen API).
 *
 * El DETALLE del nodo (tipo, descripción, responsable, transición y enlace) se
 * abre bajo demanda en un MODAL (diálogo) accesible, para no ocupar espacio
 * permanente ni competir con el lienzo.
 *
 * Accesibilidad: implementa el patrón WAI-ARIA `tree` (roles tree/treeitem/
 * group, aria-expanded, aria-selected, aria-level) con un único nodo enfocable
 * a la vez (roving tabIndex) y navegación por teclado con flechas, Enter/
 * Espacio y Home/End. El elemento que recibe foco ES el propio
 * `<li role="treeitem">`, que además CONTIENE el `role="group"` de sus hijos
 * (el grupo es descendiente del treeitem que lo expande, como exige el patrón):
 * rol, estado y tabIndex viven en el elemento enfocable para que el lector de
 * pantalla anuncie nombre, nivel, expansión y selección al navegar. Los
 * conectores son pseudo-elementos CSS decorativos sin captura de puntero. El
 * modal es un `role="dialog"` modal: atrapa el foco, cierra con Escape o clic en
 * el fondo, y devuelve el foco a la tarjeta que lo abrió. El pan/zoom es una
 * ayuda de puntero: no sustituye el teclado, que sigue navegando el árbol.
 *
 * Es un Client Component (estado + teclado + foco del modal + transformaciones
 * de puntero) y recibe solo props serializables (el árbol de datos), según la
 * frontera server/client.
 */

/**
 * Ids de los nodos que arrancan EXPANDIDOS en la vista inicial. Se muestra la
 * cabecera institucional —Consejo Superior (`csu`) y Rectoría (`rectoria`)— con
 * su primer nivel visible: los tres consejos, el staff de Rectoría y las cuatro
 * vicerrectorías. El resto de ramas (Secretaría General, cada vicerrectoría,
 * etc.) arranca COLAPSADO y se despliega con el chevron de cada tarjeta o con el
 * botón "Expandir todo". Solo se expanden de inicio los ids de esta lista que
 * realmente tengan hijos.
 */
const EXPANDIDOS_INICIALES = ["csu", "rectoria"];

/** Etiqueta legible de cada tipo de nodo, mostrada en el modal de detalle. */
const ETIQUETA_TIPO: Record<TipoNodoOrg, string> = {
  consejo: "Órgano colegiado",
  rectoria: "Rectoría",
  vicerrectoria: "Vicerrectoría",
  facultad: "Facultad",
  oficina: "Oficina",
  unidad: "Unidad",
  instituto: "Instituto",
  centro: "Centro",
  escuela: "Escuela",
  emisora: "Emisora",
};

/** Leyenda de los nodos en período de transición (misma para todos). */
const LEYENDA_TRANSICION =
  "En período de transición (Art. 96 Acuerdo 04 del CSU de 2025).";

/** Color de familia por defecto cuando el nodo no declara `color` explícito. */
const COLOR_POR_TIPO: Record<TipoNodoOrg, "rojo" | "dorado" | "cian" | "verde"> =
  {
    consejo: "dorado",
    rectoria: "dorado",
    vicerrectoria: "verde",
    facultad: "verde",
    oficina: "cian",
    unidad: "cian",
    instituto: "verde",
    centro: "verde",
    escuela: "verde",
    emisora: "dorado",
  };

/** Clase CSS del color de familia de un nodo (toma `color` o lo deriva del tipo). */
const claseColor = (nodo: NodoOrganigrama): string => nodo.color ?? COLOR_POR_TIPO[nodo.tipo];

/** Límites y paso del zoom manual del visor; el ajuste puede alejarse más. */
const ZOOM_MIN = 0.05;
const ZOOM_MAX = 2.5;
const ZOOM_STEP = 1.15;
/** Píxeles de arrastre a partir de los cuales el gesto es pan (no clic). */
const UMBRAL_PAN = 4;
/** Margen (px) alrededor del mapa al hacer zoom-to-fit. */
const FIT_MARGEN = 24;

type OrgChartProps = {
  /** Nodo raíz del árbol a renderizar. */
  raiz: NodoOrganigrama;
  /** Etiqueta accesible del árbol (role="tree"). */
  ariaLabel: string;
};

/** Transformación del lienzo: desplazamiento (x, y) y escala. */
type Transform = { x: number; y: number; k: number };
type TouchPoint = { x: number; y: number };
type PinchTransform = {
  distance: number;
  k: number;
  originX: number;
  originY: number;
};

/** Chevron que rota según el estado de expansión del nodo. */
function Chevron() {
  return (
    <svg
      className={styles.chevronIcon}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/** Icono de cierre (X) del modal. */
function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export default function OrgChart({ raiz, ariaLabel }: OrgChartProps) {
  // Prefijo único para los ids de ARIA (evita colisiones si hay más de un
  // árbol en la página).
  const uid = useId();

  /**
   * Lista ordenada de todos los nodos del árbol en recorrido en profundidad,
   * cada uno con su nivel y su id de padre. Es la base para el teclado (moverse
   * por los nodos "visibles") y para render recursivo sin recalcular.
   */
  const nodos = useMemo(() => aplanar(raiz), [raiz]);

  // Conjunto de ids que tienen hijos: sirve para "expandir todo" y para derivar
  // el estado del botón global sin recorrer el árbol en cada render.
  const idsConHijos = useMemo(
    () => nodos.filter((n) => n.hijos?.length).map((n) => n.id),
    [nodos],
  );

  // Ids de los nodos expandidos. El mapa arranca mostrando solo la CABECERA
  // (Consejo Superior y Rectoría con su primer nivel): se expanden únicamente
  // los ids de `EXPANDIDOS_INICIALES` que tengan hijos, y el resto de ramas
  // queda colapsado. El visor pan/zoom hace zoom-to-fit sobre esa vista inicial.
  const [expandidos, setExpandidos] = useState<Set<string>>(
    () =>
      new Set<string>(
        EXPANDIDOS_INICIALES.filter((id) => idsConHijos.includes(id)),
      ),
  );

  // Nodo cuyo detalle se muestra en el modal. `null` = modal cerrado.
  const [detalle, setDetalle] = useState<string | null>(null);
  // Nodo enfocable (roving tabIndex). Arranca en la raíz.
  const [enfocado, setEnfocado] = useState<string>(raiz.id);

  const treeRef = useRef<HTMLUListElement>(null);
  // Tarjeta que abrió el modal: se guarda para devolverle el foco al cerrar.
  const origenFoco = useRef<HTMLElement | null>(null);
  // Contenedor del diálogo, para atrapar el foco mientras está abierto.
  const dialogRef = useRef<HTMLDivElement>(null);

  // --- Visor pan/zoom ---
  // `viewport` es el recuadro recortado; `canvas` es la capa transformada que
  // contiene el árbol. `wrap` es el contenedor que entra en pantalla completa.
  const wrapRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState<Transform>({ x: 0, y: 0, k: 1 });
  const [arrastrando, setArrastrando] = useState(false);
  const [pantallaCompleta, setPantallaCompleta] = useState(false);
  const pantallaCompletaAnterior = useRef(pantallaCompleta);
  const ajusteInicialRealizado = useRef(false);
  const ajusteCompletoPendiente = useRef(false);
  const ubicacionAntesAlternar = useRef<{
    id: string;
    cx: number;
    cy: number;
  } | null>(null);
  // Estado mutable del gesto de arrastre (no provoca render).
  const gesto = useRef<{
    activo: boolean;
    movido: boolean;
    startX: number;
    startY: number;
    baseX: number;
    baseY: number;
  }>({ activo: false, movido: false, startX: 0, startY: 0, baseX: 0, baseY: 0 });
  const puntosTactiles = useRef(new Map<number, TouchPoint>());
  const pellizco = useRef<PinchTransform | null>(null);

  // El botón global está "todo expandido" cuando todos los nodos con hijos lo
  // están. Deriva su etiqueta/aria-expanded de este cálculo (sin estado propio).
  const todoExpandido =
    idsConHijos.length > 0 && idsConHijos.every((id) => expandidos.has(id));

  const estaExpandido = useCallback(
    (id: string) => expandidos.has(id),
    [expandidos],
  );

  const capturarUbicacionNodo = useCallback((id: string) => {
    const card = treeRef.current
      ?.querySelector<HTMLElement>(`[data-nodo="${id}"] [data-org-card]`);
    if (card) {
      const rect = card.getBoundingClientRect();
      ubicacionAntesAlternar.current = {
        id,
        cx: rect.left + rect.width / 2,
        cy: rect.top + rect.height / 2,
      };
    } else {
      ubicacionAntesAlternar.current = null;
    }
  }, []);

  const alternar = useCallback((id: string) => {
    if (id === "rectoria") {
      ajusteCompletoPendiente.current = true;
    } else {
      capturarUbicacionNodo(id);
    }

    setExpandidos((prev) => {
      const siguiente = new Set(prev);
      if (siguiente.has(id)) siguiente.delete(id);
      else siguiente.add(id);
      return siguiente;
    });
  }, [capturarUbicacionNodo]);

  /**
   * Calcula la transformación que encuadra TODO el mapa dentro del viewport
   * (zoom-to-fit): escala para que quepa a lo ancho y alto (con margen) y centra
   * el contenido. Se usa al cargar, al pulsar "Ajustar" y tras cambios de tamaño
   * o de salida/entrada de pantalla completa.
   */
  const ajustarAVista = useCallback(() => {
    const viewport = viewportRef.current;
    const canvas = canvasRef.current;
    if (!viewport || !canvas) return;
    // Dimensiones naturales del mapa (sin la escala actual).
    const anchoMapa = canvas.scrollWidth;
    const altoMapa = canvas.scrollHeight;
    if (!anchoMapa || !altoMapa) return;
    const anchoVp = viewport.clientWidth;
    const altoVp = viewport.clientHeight;
    const escala = Math.min(
      (anchoVp - FIT_MARGEN * 2) / anchoMapa,
      (altoVp - FIT_MARGEN * 2) / altoMapa,
      ZOOM_MAX,
    );
    const k = Math.min(escala, ZOOM_MAX);
    // Centra el mapa escalado dentro del viewport.
    const x = (anchoVp - anchoMapa * k) / 2;
    const y = (altoVp - altoMapa * k) / 2;
    setTransform({ x, y, k });
  }, []);

  /** Aplica un factor de zoom manteniendo fijo el punto (cx, cy) del viewport. */
  const zoomEn = useCallback(
    (factor: number, cx: number, cy: number) => {
      setTransform((prev) => {
        const kNuevo = Math.max(
          Math.min(prev.k * factor, ZOOM_MAX),
          ZOOM_MIN,
        );
        if (kNuevo === prev.k) return prev;
        // Mantiene el punto bajo el cursor en su lugar al escalar.
        const ratio = kNuevo / prev.k;
        const x = cx - (cx - prev.x) * ratio;
        const y = cy - (cy - prev.y) * ratio;
        return { x, y, k: kNuevo };
      });
    },
    [],
  );

  /** Zoom desde los botones +/−, centrado en el medio del viewport. */
  const zoomBoton = useCallback(
    (entra: boolean) => {
      const viewport = viewportRef.current;
      if (!viewport) return;
      const rect = viewport.getBoundingClientRect();
      zoomEn(entra ? ZOOM_STEP : 1 / ZOOM_STEP, rect.width / 2, rect.height / 2);
    },
    [zoomEn],
  );

  const iniciarPellizco = useCallback((base: Transform) => {
    const viewport = viewportRef.current;
    const puntos = Array.from(puntosTactiles.current.values()).slice(0, 2);
    if (!viewport || puntos.length < 2) {
      pellizco.current = null;
      return;
    }

    const rect = viewport.getBoundingClientRect();
    const cx = (puntos[0].x + puntos[1].x) / 2 - rect.left;
    const cy = (puntos[0].y + puntos[1].y) / 2 - rect.top;
    const distance = Math.max(
      Math.hypot(puntos[1].x - puntos[0].x, puntos[1].y - puntos[0].y),
      1,
    );

    pellizco.current = {
      distance,
      k: base.k,
      originX: (cx - base.x) / base.k,
      originY: (cy - base.y) / base.k,
    };
  }, []);

  // Zoom con la rueda del ratón, centrado en el puntero. Se registra como
  // listener NATIVO no-pasivo (en vez de onWheel de React, que es pasivo y no
  // permitiría `preventDefault`), para evitar que la rueda haga scroll de la
  // página mientras se está sobre el visor.
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const onWheelNativo = (event: WheelEvent) => {
      event.preventDefault();
      const rect = viewport.getBoundingClientRect();
      const cx = event.clientX - rect.left;
      const cy = event.clientY - rect.top;
      // deltaY < 0 (rueda hacia arriba) = acercar.
      zoomEn(event.deltaY < 0 ? ZOOM_STEP : 1 / ZOOM_STEP, cx, cy);
    };
    viewport.addEventListener("wheel", onWheelNativo, { passive: false });
    return () => viewport.removeEventListener("wheel", onWheelNativo);
  }, [zoomEn]);

  /** Inicio del arrastre para pan. */
  const onPointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      // Solo botón principal; ignora si el gesto arranca sobre un control.
      if (event.button !== 0) return;

      if (event.pointerType === "touch") {
        puntosTactiles.current.set(event.pointerId, {
          x: event.clientX,
          y: event.clientY,
        });

        if (puntosTactiles.current.size >= 2) {
          gesto.current.activo = false;
          gesto.current.movido = true;
          setArrastrando(false);
          iniciarPellizco(transform);
          puntosTactiles.current.forEach((_, pointerId) => {
            event.currentTarget.setPointerCapture(pointerId);
          });
        } else {
          pellizco.current = null;
          gesto.current = {
            activo: true,
            movido: false,
            startX: event.clientX,
            startY: event.clientY,
            baseX: transform.x,
            baseY: transform.y,
          };
        }
        return;
      }

      gesto.current = {
        activo: true,
        movido: false,
        startX: event.clientX,
        startY: event.clientY,
        baseX: transform.x,
        baseY: transform.y,
      };
    },
    [iniciarPellizco, transform],
  );

  const onPointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (event.pointerType === "touch") {
        if (!puntosTactiles.current.has(event.pointerId)) return;
        puntosTactiles.current.set(event.pointerId, {
          x: event.clientX,
          y: event.clientY,
        });

        const pinch = pellizco.current;
        const puntos = Array.from(puntosTactiles.current.values()).slice(0, 2);
        const viewport = viewportRef.current;
        if (pinch && puntos.length === 2 && viewport) {
          const rect = viewport.getBoundingClientRect();
          const cx = (puntos[0].x + puntos[1].x) / 2 - rect.left;
          const cy = (puntos[0].y + puntos[1].y) / 2 - rect.top;
          const distance = Math.max(
            Math.hypot(puntos[1].x - puntos[0].x, puntos[1].y - puntos[0].y),
            1,
          );
          const k = Math.max(
            Math.min(pinch.k * (distance / pinch.distance), ZOOM_MAX),
            Math.min(ZOOM_MIN, pinch.k),
          );
          gesto.current.movido = true;
          setTransform({
            x: cx - pinch.originX * k,
            y: cy - pinch.originY * k,
            k,
          });
          return;
        }
      }

      const g = gesto.current;
      if (!g.activo) return;
      const dx = event.clientX - g.startX;
      const dy = event.clientY - g.startY;
      if (!g.movido && Math.hypot(dx, dy) > UMBRAL_PAN) {
        g.movido = true;
        setArrastrando(true);
        viewportRef.current?.setPointerCapture?.(event.pointerId);
      }
      if (g.movido) {
        setTransform((prev) => ({ ...prev, x: g.baseX + dx, y: g.baseY + dy }));
      }
    },
    [],
  );

  const onPointerUp = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const g = gesto.current;

      if (event.pointerType === "touch") {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
        puntosTactiles.current.delete(event.pointerId);

        if (puntosTactiles.current.size >= 2) {
          g.activo = false;
          g.movido = true;
          setArrastrando(false);
          iniciarPellizco(transform);
          return;
        }

        if (puntosTactiles.current.size === 1) {
          const punto = Array.from(puntosTactiles.current.values())[0];
          pellizco.current = null;
          g.activo = true;
          g.movido = true;
          g.startX = punto.x;
          g.startY = punto.y;
          g.baseX = transform.x;
          g.baseY = transform.y;
          setArrastrando(false);
          return;
        }

        pellizco.current = null;
        g.activo = false;
        if (g.movido) setArrastrando(false);
        return;
      }

      g.activo = false;
      if (g.movido) {
        setArrastrando(false);
        viewportRef.current?.releasePointerCapture?.(event.pointerId);
      }
      // Si no hubo arrastre, el click de la tarjeta se maneja normalmente.
    },
    [iniciarPellizco, transform],
  );

  const onPointerLeave = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (event.pointerType !== "touch") onPointerUp(event);
    },
    [onPointerUp],
  );

  /**
   * Botón global: "Expandir todo" abre todos los nodos con hijos; "Colapsar
   * todo" deja solo la raíz expandida. Sincroniza TODAS las ramas de una vez.
   *
   * Al colapsar, si el nodo del roving tabIndex (`enfocado`) quedaba en una
   * rama que se cierra, desaparece del DOM y ningún treeitem visible tendría
   * `tabIndex=0`: el árbol saldría del orden de tabulación. Por eso se reasigna
   * el foco roving a la raíz (único treeitem que sigue visible tras colapsar).
   */
  const alternarTodo = useCallback(() => {
    ajusteCompletoPendiente.current = true;
    if (todoExpandido) {
      setExpandidos(new Set<string>([raiz.id]));
      setEnfocado(raiz.id);
    } else {
      setExpandidos(new Set(idsConHijos));
    }
  }, [todoExpandido, idsConHijos, raiz.id]);

  /** Lleva el foco del DOM a la fila (treeitem) del nodo indicado. */
  const enfocarNodo = useCallback((id: string) => {
    setEnfocado(id);
    treeRef.current
      ?.querySelector<HTMLElement>(`[data-nodo="${id}"]`)
      ?.focus();
  }, []);

  /**
   * Abre el modal de detalle del nodo indicado. Recuerda la tarjeta de origen
   * (el elemento activo) para restaurarle el foco al cerrar, y marca el roving
   * tabIndex en ese nodo para no romper la navegación por teclado del árbol.
   */
  const abrirDetalle = useCallback((id: string) => {
    origenFoco.current = (document.activeElement as HTMLElement) ?? null;
    setDetalle(id);
    setEnfocado(id);
  }, []);

  /** Cierra el modal y devuelve el foco a la tarjeta que lo abrió. */
  const cerrarDetalle = useCallback(() => {
    setDetalle(null);
    origenFoco.current?.focus();
    origenFoco.current = null;
  }, []);

  /** Clic en una tarjeta: abre el detalle, salvo que el gesto haya sido un pan. */
  const onCardClick = useCallback(
    (id: string) => {
      if (gesto.current.movido) return;
      abrirDetalle(id);
    },
    [abrirDetalle],
  );

  /** Entra o sale de pantalla completa sobre el contenedor del visor. */
  const alternarPantallaCompleta = useCallback(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen?.();
    } else {
      void wrap.requestFullscreen?.();
    }
  }, []);

  /**
   * Nodos actualmente visibles (cuyos ancestros están todos expandidos), en
   * orden de recorrido. Es el universo por el que se mueven las flechas
   * arriba/abajo del teclado.
   */
  const visibles = useMemo(
    () =>
      nodos.filter((n) =>
        n.ancestros.every((ancestroId) => expandidos.has(ancestroId)),
      ),
    [nodos, expandidos],
  );

  const onKeyDown = (
    event: React.KeyboardEvent<HTMLLIElement>,
    nodo: NodoEntry,
  ) => {
    // Las teclas de árbol solo las maneja el treeitem que tiene el foco, no sus
    // descendientes (cada treeitem hijo vuelve a borbotear su propio evento).
    if (event.currentTarget !== event.target) return;
    const indice = visibles.findIndex((n) => n.id === nodo.id);
    if (indice === -1) return;
    const tieneHijos = !!nodo.hijos?.length;
    const abierto = estaExpandido(nodo.id);

    switch (event.key) {
      case "ArrowDown": {
        event.preventDefault();
        const siguiente = visibles[indice + 1];
        if (siguiente) enfocarNodo(siguiente.id);
        break;
      }
      case "ArrowUp": {
        event.preventDefault();
        const previo = visibles[indice - 1];
        if (previo) enfocarNodo(previo.id);
        break;
      }
      case "ArrowRight": {
        event.preventDefault();
        if (tieneHijos && !abierto) {
          alternar(nodo.id);
        } else if (tieneHijos && abierto) {
          // Ya expandido: entra al primer hijo.
          const primerHijo = visibles[indice + 1];
          if (primerHijo && primerHijo.ancestros.includes(nodo.id)) {
            enfocarNodo(primerHijo.id);
          }
        }
        break;
      }
      case "ArrowLeft": {
        event.preventDefault();
        if (tieneHijos && abierto) {
          alternar(nodo.id);
        } else if (nodo.padreId) {
          // Nodo hoja o colapsado: sube al padre.
          enfocarNodo(nodo.padreId);
        }
        break;
      }
      case "Enter":
      case " ": {
        event.preventDefault();
        // La acción predeterminada del nodo por teclado: abre el detalle en el
        // modal y, si tiene hijos, alterna su expansión. (Con puntero, en
        // cambio, la tarjeta solo abre el detalle y el chevron es el objetivo
        // para expandir/colapsar.)
        abrirDetalle(nodo.id);
        if (tieneHijos) alternar(nodo.id);
        break;
      }
      case "Home": {
        event.preventDefault();
        enfocarNodo(visibles[0].id);
        break;
      }
      case "End": {
        event.preventDefault();
        enfocarNodo(visibles[visibles.length - 1].id);
        break;
      }
      default:
        break;
    }
  };

  // Índice por id a la versión enriquecida (nivel/padre/ancestros), para que
  // el render use el mismo contexto de recorrido que el teclado.
  const porId = useMemo(() => {
    const mapa = new Map<string, NodoEntry>();
    nodos.forEach((n) => mapa.set(n.id, n));
    return mapa;
  }, [nodos]);

  const nodoDetalle = detalle ? porId.get(detalle) ?? null : null;

  /**
   * Gestión del foco y el teclado del modal mientras está abierto: enfoca el
   * diálogo al abrir, cierra con Escape y atrapa el Tab dentro del diálogo
   * (foco circular entre sus elementos enfocables). El efecto solo se activa
   * cuando hay un nodo en detalle.
   */
  useEffect(() => {
    if (!nodoDetalle) return;
    const dialogo = dialogRef.current;
    if (!dialogo) return;

    // Enfoca el primer elemento enfocable del diálogo (el botón de cierre).
    const enfocables = () =>
      Array.from(
        dialogo.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
    enfocables()[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        cerrarDetalle();
        return;
      }
      if (event.key !== "Tab") return;
      const lista = enfocables();
      if (lista.length === 0) return;
      const primero = lista[0];
      const ultimo = lista[lista.length - 1];
      if (event.shiftKey && document.activeElement === primero) {
        event.preventDefault();
        ultimo.focus();
      } else if (!event.shiftKey && document.activeElement === ultimo) {
        event.preventDefault();
        primero.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [nodoDetalle, cerrarDetalle]);

  // La carga inicial se ajusta una vez. Las acciones individuales conservan
  // la ubicación del nodo; el botón global encuadra todo el diagrama.
  useLayoutEffect(() => {
    if (pantallaCompletaAnterior.current !== pantallaCompleta) {
      pantallaCompletaAnterior.current = pantallaCompleta;
      ajusteCompletoPendiente.current = true;
    }

    if (ajusteCompletoPendiente.current) {
      ajusteCompletoPendiente.current = false;
      ajustarAVista();
      return;
    }

    const posicionAnterior = ubicacionAntesAlternar.current;

    if (posicionAnterior) {
      const card = treeRef.current
        ?.querySelector<HTMLElement>(
          `[data-nodo="${posicionAnterior.id}"] [data-org-card]`,
        );

      if (card) {
        const rect = card.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = posicionAnterior.cx - cx;
        const dy = posicionAnterior.cy - cy;

        if (dx !== 0 || dy !== 0) {
          setTransform((prev) => ({
            ...prev,
            x: prev.x + dx,
            y: prev.y + dy,
          }));
        }
      }

      ubicacionAntesAlternar.current = null;
      return;
    }

    if (!ajusteInicialRealizado.current) {
      ajustarAVista();
      ajusteInicialRealizado.current = true;
    }
  }, [expandidos, pantallaCompleta, ajustarAVista]);

  // Sincroniza el estado de pantalla completa con la Fullscreen API (incluye
  // la salida con Escape del navegador).
  useEffect(() => {
    const onFsChange = () => setPantallaCompleta(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  /**
   * Render recursivo de un grupo de hijos "abajo". La ORIENTACIÓN replica la
   * imagen oficial:
   *  - HORIZONTAL (peine): los hijos directos del CSU (consejos + Rectoría) y de
   *    Rectoría (las cuatro vicerrectorías) se reparten en una fila.
   *  - VERTICAL (columna indentada tipo "árbol"): los hijos de una vicerrectoría
   *    y de cualquier nivel más profundo se apilan hacia abajo, como en el
   *    organigrama real (cada rama es una columna, no una fila ancha).
   */
  const renderHijos = (padre: NodoEntry, hijos: NodoOrganigrama[]) => {
    const horizontal = padre.id === "csu" || padre.id === "rectoria";

    // Caso especial: la Vicerrectoría de Formación muestra sus hijos en DOS
    // columnas verticales lado a lado, como en la imagen oficial: a la izquierda
    // las facultades y a la derecha el resto (escuelas, oficinas y unidades de
    // apoyo). Ambas columnas cuelgan del mismo tronco bajo la vicerrectoría.
    if (padre.id === "vicerrectoria-formacion") {
      const facultades = hijos
        .map((h) => porId.get(h.id)!)
        .filter((h) => h.tipo === "facultad");
      const apoyo = hijos
        .map((h) => porId.get(h.id)!)
        .filter((h) => h.tipo !== "facultad");
      return (
        <div className={styles.dosColumnas}>
          <ul role="group" className={styles.groupVertical}>
            {facultades.map((hijo) => renderNodo(hijo))}
          </ul>
          <ul role="group" className={styles.groupVertical}>
            {apoyo.map((hijo) => renderNodo(hijo))}
          </ul>
        </div>
      );
    }

    return (
      <ul
        role="group"
        className={horizontal ? styles.group : styles.groupVertical}
      >
        {hijos.map((hijo) => renderNodo(porId.get(hijo.id)!))}
      </ul>
    );
  };

  /**
   * Columna de staff lateral (izquierda o derecha del padre): apila los nodos
   * indicados en un `role="group"` vertical. Cada nodo se renderiza con
   * `renderNodo`, de modo que conserva su tarjeta, su estado ARIA y el teclado;
   * el estilo del conector lateral lo aporta el CSS a partir de `data-lado`.
   */
  const renderColumnaStaff = (
    hijos: NodoEntry[],
    lado: "izquierda" | "derecha",
  ) => (
    <ul role="group" className={styles.staffCol} data-lado={lado}>
      {hijos.map((hijo) => renderNodo(hijo))}
    </ul>
  );

  const renderNodo = (nodo: NodoEntry) => {
    const tieneHijos = !!nodo.hijos?.length;
    const abierto = estaExpandido(nodo.id);
    const esSeleccionado = detalle === nodo.id;
    const esAsesoria = nodo.relacion === "asesoria";

    // Separa los hijos por ubicación. Los laterales (staff) se colocan en
    // columnas a los costados del padre; los "abajo" forman la fila horizontal
    // clásica con el peine de conectores.
    const hijosEntries = (nodo.hijos ?? []).map((h) => porId.get(h.id)!);
    const staffIzq = hijosEntries.filter((h) => h.ubicacion === "izquierda");
    const staffDer = hijosEntries.filter((h) => h.ubicacion === "derecha");
    const hijosAbajo = hijosEntries.filter(
      (h) => h.ubicacion !== "izquierda" && h.ubicacion !== "derecha",
    );
    const tieneStaff = staffIzq.length > 0 || staffDer.length > 0;

    // Caso especial de la CÚPULA (CSU): reproduce la imagen oficial en niveles
    // verticales: CSU arriba, los consejos de asesoría en una fila intermedia, y
    // Rectoría debajo centrada. Para ello el grupo del CSU se divide en dos
    // filas: los consejos (hijos sin hijos propios, relación de asesoría) y la
    // Rectoría. Esto solo aplica al nodo raíz.
    const esCupula = nodo.id === "csu";
    const consejos = esCupula
      ? hijosAbajo.filter((h) => h.id !== "rectoria")
      : [];
    const rectoriaEntry = esCupula
      ? hijosAbajo.find((h) => h.id === "rectoria")
      : undefined;

    // El `<li>` ES el treeitem: concentra rol, estado ARIA, roving tabIndex y
    // el teclado en el único elemento enfocable, y además CONTIENE el
    // `role="group"` de sus hijos, como exige el patrón WAI-ARIA tree (el grupo
    // debe ser descendiente del treeitem que lo expande). La `.card` interior
    // es la presentación visual y el objetivo del clic que abre el detalle.

    // Tarjeta del nodo (icono + nombre). Se extrae a una constante porque en el
    // caso de staff lateral debe ir DENTRO de la fila `.staffRow`, entre las dos
    // columnas de staff, y no como primer hijo suelto del `<li>`.
    const cardJsx = (
      <div
        data-org-card
        className={`${styles.card} ${styles[claseColor(nodo)]} ${
          esSeleccionado ? styles.cardSelected : ""
        }`}
        // El clic se maneja en la tarjeta, no en el `<li>` completo: el `<li>`
        // envuelve también el `role="group"` de los hijos y la zona de los
        // conectores, así que un clic ahí no debe abrir el detalle ni colapsar
        // la rama. El clic en la tarjeta SOLO abre el modal de detalle (salvo
        // que el gesto haya sido un pan); expandir o colapsar es trabajo del
        // chevron, que es un botón aparte.
        onClick={() => onCardClick(nodo.id)}
      >
        <span className={styles.cardIcon} aria-hidden="true">
          <LucideIcon node={ICONO_TIPO[nodo.tipo]} size={18} />
        </span>
        <span className={styles.cardName}>
          {nodo.nombre}
          {nodo.enTransicion ? (
            // Asterisco visible (y anunciado) para los nodos en transición.
            <span className={styles.transicionMark} title={LEYENDA_TRANSICION}>
              {" *"}
            </span>
          ) : null}
        </span>
        {tieneHijos ? (
          <button
            type="button"
            className={styles.chevron}
            // El chevron solo alterna la rama; detiene la propagación para no
            // disparar la apertura del detalle de la tarjeta que lo contiene.
            aria-label={`${abierto ? "Colapsar" : "Expandir"} ${nodo.nombre}`}
            aria-expanded={abierto}
            // Fuera del orden de Tab: el patrón WAI-ARIA tree expone UNA sola
            // parada tabulable (el treeitem con roving tabIndex), y expandir/
            // colapsar por teclado ya se resuelve con las flechas sobre él.
            // El chevron sigue alcanzable por puntero, y así no duplica
            // paradas de Tab ni el anuncio del estado de expansión.
            tabIndex={-1}
            // Evita que el mousedown del chevron inicie un gesto de pan.
            onPointerDown={(event) => event.stopPropagation()}
            onClick={(event) => {
              event.stopPropagation();
              alternar(nodo.id);
                setEnfocado(nodo.id);
              }}
            >
            <span className={abierto ? styles.chevronOpen : undefined}>
              <Chevron />
            </span>
          </button>
        ) : null}
      </div>
    );

    // Subárbol de hijos (bloque bajo la tarjeta), según el caso.
    const hijosJsx =
      tieneHijos && abierto ? (
        esCupula ? (
          <div className={styles.cupula}>
            {consejos.length > 0 ? (
              <ul
                role="group"
                className={`${styles.group} ${styles.groupAsesoria}`}
              >
                {consejos.map((hijo) => renderNodo(hijo))}
              </ul>
            ) : null}
            {rectoriaEntry ? (
              <ul role="group" className={styles.cupulaRectoria}>
                {renderNodo(rectoriaEntry)}
              </ul>
            ) : null}
          </div>
        ) : !tieneStaff ? (
          renderHijos(nodo, nodo.hijos!)
        ) : hijosAbajo.length > 0 ? (
          <ul role="group" className={styles.group}>
            {hijosAbajo.map((hijo) => renderNodo(hijo))}
          </ul>
        ) : null
      ) : null;

    return (
      <li
        key={nodo.id}
        role="treeitem"
        data-nodo={nodo.id}
        // Marca la relación de asesoría para pintar punteado el CODO (derivación)
        // de ESTE hijo; el tronco vertical compartido queda siempre neutro, de
        // modo que una ruta de autoridad bajo el mismo padre no cruza punteado.
        data-relacion={esAsesoria ? "asesoria" : undefined}
        // Marca la ubicación lateral para que el CSS dibuje el conector de staff.
        data-lado={
          nodo.ubicacion === "izquierda" || nodo.ubicacion === "derecha"
            ? nodo.ubicacion
            : undefined
        }
        aria-expanded={tieneHijos ? abierto : undefined}
        aria-selected={esSeleccionado}
        aria-level={nodo.nivel + 1}
        tabIndex={enfocado === nodo.id ? 0 : -1}
        className={`${styles.treeitem} ${tieneStaff ? styles.treeitemStaffHost : ""}`}
        onKeyDown={(event) => onKeyDown(event, nodo)}
      >
        {/* En el host de staff (Rectoría), la tarjeta va en una FILA entre las
            dos columnas de staff; las vicerrectorías cuelgan debajo. En el resto
            de nodos, la tarjeta va suelta y los hijos debajo. */}
        {tieneStaff && abierto ? (
          <div className={styles.staffRow}>
            {staffIzq.length > 0
              ? renderColumnaStaff(staffIzq, "izquierda")
              : null}
            {/* Columna central: la tarjeta de Rectoría arriba y un "tallo" que
                crece hasta el fondo de la fila de staff. De su pie sale la bajada
                de autoridad hacia la fila de vicerrectorías, de modo que el
                conector cubre toda la altura del staff lateral (que es variable)
                sin depender de medidas fijas. */}
            <div className={styles.staffCenter}>
              {cardJsx}
              <span className={styles.staffStem} aria-hidden="true" />
            </div>
            {staffDer.length > 0
              ? renderColumnaStaff(staffDer, "derecha")
              : null}
          </div>
        ) : (
          cardJsx
        )}

        {hijosJsx}
      </li>
    );
  };

  return (
    <div className={styles.layout}>
      <div
        ref={wrapRef}
        className={`${styles.diagramWrap} ${
          pantallaCompleta ? styles.diagramWrapFs : ""
        }`}
      >
        <div className={styles.toolbar}>
          <button
            type="button"
            className={styles.toggleAll}
            aria-expanded={todoExpandido}
            onClick={alternarTodo}
          >
            {todoExpandido ? "Colapsar todo" : "Expandir todo"}
          </button>

          {/* Controles del visor: zoom, ajustar y pantalla completa. */}
          <div className={styles.viewerControls}>
            <button
              type="button"
              className={styles.ctrlBtn}
              aria-label="Alejar"
              onClick={() => zoomBoton(false)}
            >
              <span aria-hidden="true">−</span>
            </button>
            <button
              type="button"
              className={styles.ctrlBtn}
              aria-label="Acercar"
              onClick={() => zoomBoton(true)}
            >
              <span aria-hidden="true">+</span>
            </button>
            <button
              type="button"
              className={styles.ctrlBtnText}
              onClick={ajustarAVista}
            >
              Ajustar
            </button>
            <button
              type="button"
              className={styles.ctrlBtnText}
              aria-pressed={pantallaCompleta}
              onClick={alternarPantallaCompleta}
            >
              {pantallaCompleta ? "Salir de pantalla completa" : "Pantalla completa"}
            </button>
          </div>

          {/* Leyenda de convenciones del diagrama (relaciones y transición). */}
          <ul className={styles.legend}>
            <li className={styles.legendItem}>
              <span className={styles.legendSolid} aria-hidden="true" />
              Línea de autoridad
            </li>
            <li className={styles.legendItem}>
              <span className={styles.legendDashed} aria-hidden="true" />
              Línea de asesoría
            </li>
            <li className={styles.legendItem}>
              <span className={styles.legendStar} aria-hidden="true">
                *
              </span>
              En transición
            </li>
          </ul>
        </div>

        {/* Viewport recortado con pan/zoom. El canvas interior se transforma. */}
        <div
          ref={viewportRef}
          className={`${styles.viewport} ${
            arrastrando ? styles.viewportDragging : ""
          }`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onPointerLeave={onPointerLeave}
        >
          <div
            ref={canvasRef}
            className={styles.canvas}
            style={{
              transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.k})`,
            }}
          >
            <ul
              ref={treeRef}
              role="tree"
              aria-label={ariaLabel}
              className={styles.tree}
            >
              {renderNodo(porId.get(raiz.id)!)}
            </ul>
          </div>
        </div>

        {/* Modal de detalle: role="dialog" modal, con foco atrapado y cierre
            por Escape o clic en el fondo. Va DENTRO de `.diagramWrap` para que
            también sea visible cuando el visor está en pantalla completa (el
            elemento fullscreen es `.diagramWrap`). Solo se monta cuando hay un
            nodo elegido. */}
        {nodoDetalle ? (
          <div
            className={styles.overlay}
            // Clic en el fondo (no en el diálogo) cierra el modal.
            onClick={(event) => {
              if (event.target === event.currentTarget) cerrarDetalle();
            }}
          >
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={`${uid}-dialog-title`}
              className={styles.dialog}
            >
              <button
                type="button"
                className={styles.dialogClose}
                aria-label="Cerrar detalle"
                onClick={cerrarDetalle}
              >
                <CloseIcon />
              </button>
              <p className={styles.detailTipo}>
                {ETIQUETA_TIPO[nodoDetalle.tipo]}
              </p>
              <h3 id={`${uid}-dialog-title`} className={styles.detailNombre}>
                {nodoDetalle.nombre}
              </h3>
              <dl className={styles.detailList}>
                <dt className={styles.detailTerm}>Descripción</dt>
                <dd className={styles.detailDef}>{nodoDetalle.descripcion}</dd>
                <dt className={styles.detailTerm}>Responsable</dt>
                <dd className={styles.detailDef}>{nodoDetalle.responsable}</dd>
              </dl>
              {nodoDetalle.enTransicion ? (
                <p className={styles.detailTransicion}>{LEYENDA_TRANSICION}</p>
              ) : null}
              {nodoDetalle.href ? (
                <a className={styles.detailLink} href={nodoDetalle.href}>
                  Ir a la dependencia
                </a>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Utilidades internas                                                */
/* ------------------------------------------------------------------ */

/** Nodo del árbol enriquecido con su contexto de recorrido. */
type NodoEntry = NodoOrganigrama & {
  /** Nivel de profundidad (0 = raíz); se emite como aria-level (nivel + 1). */
  nivel: number;
  /** Id del padre directo (undefined en la raíz). */
  padreId?: string;
  /** Ids de todos los ancestros, de la raíz hacia abajo (excluye al propio). */
  ancestros: string[];
};

/**
 * Aplana el árbol a una lista en recorrido en profundidad, anotando nivel,
 * padre y ancestros de cada nodo. Permite resolver el teclado (nodos visibles
 * y navegación) sin recorrer el árbol en cada tecla, y aporta el nivel que cada
 * treeitem publica como `aria-level`.
 */
function aplanar(raiz: NodoOrganigrama): NodoEntry[] {
  const salida: NodoEntry[] = [];
  const visitar = (
    nodo: NodoOrganigrama,
    nivel: number,
    padreId: string | undefined,
    ancestros: string[],
  ) => {
    salida.push({ ...nodo, nivel, padreId, ancestros });
    nodo.hijos?.forEach((hijo) =>
      visitar(hijo, nivel + 1, nodo.id, [...ancestros, nodo.id]),
    );
  };
  visitar(raiz, 0, undefined, []);
  return salida;
}

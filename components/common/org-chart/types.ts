/**
 * Contrato de tipos del organigrama interactivo.
 *
 * Vive en la carpeta del componente (no en los datos de la página) porque el
 * tipo es parte de la API de `OrgChart`: el archivo de datos del organigrama
 * importa estos tipos para construir su árbol. Así hay una sola fuente de
 * verdad del tipo y los datos quedan desacoplados de la implementación.
 */

/**
 * Categoría de un nodo del organigrama. Determina el acento visual (color del
 * borde superior de la tarjeta), el icono y la etiqueta legible mostrada en el
 * panel de detalle. Los tipos reflejan la estructura de la Versión 6 del
 * Organigrama General (Acuerdo 015 de 2026 del CSU).
 */
export type TipoNodoOrg =
  | "consejo"
  | "rectoria"
  | "vicerrectoria"
  | "facultad"
  | "oficina"
  | "unidad"
  | "instituto"
  | "centro"
  | "escuela"
  | "emisora";

/**
 * Tipo de relación jerárquica de un nodo con su padre. Controla el estilo del
 * conector: `autoridad` (línea sólida, valor por defecto) o `asesoria` (línea
 * punteada, p. ej. los consejos que asesoran al Consejo Superior Universitario).
 */
export type RelacionNodoOrg = "autoridad" | "asesoria";

/**
 * Ubicación de un hijo respecto de su padre, para reproducir la disposición del
 * organigrama oficial (no un árbol uniforme). Los hijos `abajo` (valor por
 * defecto) se reparten en la fila horizontal clásica bajo el padre; los hijos
 * `izquierda` y `derecha` se apilan como columnas de "staff" a los costados del
 * padre (p. ej., las oficinas de control y asesoría de Rectoría a la izquierda,
 * y la Secretaría General y sus unidades a la derecha). Solo se interpreta en el
 * primer nivel bajo Rectoría; en el resto del árbol los hijos van `abajo`.
 */
export type UbicacionNodoOrg = "abajo" | "izquierda" | "derecha";

/**
 * Color de familia de un nodo, tomado del organigrama OFICIAL (Versión 6). En la
 * imagen cada recuadro va rodeado por el color de su familia, que no coincide
 * siempre con el `tipo`; por eso el color es un dato explícito por nodo:
 *   - `rojo`   (#d21f26): oficinas de control (Control Interno y Disciplinario)
 *   - `dorado` (#e6a700): órganos de gobierno y staff dorado (CSU, consejos,
 *     Rectoría, Planeación, Secretaría General, Relaciones Internacionales,
 *     Publicaciones, Emisora, Bienestar)
 *   - `cian`   (#17a9d6): oficinas y unidades administrativas/de apoyo
 *   - `verde`  (#5a9c3a): vicerrectorías académicas, facultades, institutos,
 *     escuelas y centros
 */
export type ColorNodoOrg = "rojo" | "dorado" | "cian" | "verde";

/** Nodo del árbol del organigrama. */
export type NodoOrganigrama = {
  /** Identificador único y estable; se usa como key de React y en los ARIA ids. */
  id: string;
  /** Nombre de la dependencia u órgano. */
  nombre: string;
  /** Categoría del nodo. */
  tipo: TipoNodoOrg;
  /** Descripción breve de la dependencia (dato de prueba). */
  descripcion: string;
  /** Responsable o cargo a cargo de la dependencia (dato de prueba). */
  responsable: string;
  /**
   * Relación con el padre. Se omite para la relación por defecto (`autoridad`,
   * línea sólida); solo se declara `asesoria` cuando el conector debe pintarse
   * punteado (relación de asesoría, no de mando).
   */
  relacion?: RelacionNodoOrg;
  /**
   * Ubicación respecto del padre. Se omite para la posición por defecto
   * (`abajo`); se declara `izquierda` o `derecha` para los órganos de staff que
   * el organigrama oficial dibuja a los costados de Rectoría.
   */
  ubicacion?: UbicacionNodoOrg;
  /**
   * Color de familia del nodo, tomado del organigrama oficial. Determina el
   * color del borde de la tarjeta y del icono. Si se omite, el render lo deriva
   * del `tipo` (ver mapeo por defecto en el componente).
   */
  color?: ColorNodoOrg;
  /**
   * Marca de nodo en período de transición (Art. 96 Acuerdo 04 del CSU de
   * 2025). Cuando es `true` la tarjeta muestra un asterisco y el panel de
   * detalle incluye la leyenda correspondiente.
   */
  enTransicion?: boolean;
  /**
   * Enlace opcional a la página de la dependencia. Se omite mientras no exista
   * una URL real: el panel de detalle solo renderiza la acción de navegación
   * cuando este campo tiene un destino verdadero (nunca un placeholder como
   * "#", que publicaría una acción rota).
   */
  href?: string;
  /** Dependencias hijas que cuelgan de este nodo. */
  hijos?: NodoOrganigrama[];
};

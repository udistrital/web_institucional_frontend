export type Point = { x: number; y: number };

/**
 * Ángulos en grados, sentido antihorario, con 0° a la derecha (como en
 * matemáticas). El eje Y de SVG crece hacia abajo, de ahí el signo menos.
 */
export function polarToCartesian(
  cx: number,
  cy: number,
  radius: number,
  angleDeg: number,
): Point {
  const angle = (angleDeg * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(angle),
    y: cy - radius * Math.sin(angle),
  };
}

const round = (value: number) => Math.round(value * 100) / 100;
const roundPoint = ({ x, y }: Point): Point => ({ x: round(x), y: round(y) });

/**
 * Atributo `d` de un sector de dona que recorre de `startDeg` a `endDeg`
 * en sentido antihorario (`endDeg` debe ser mayor que `startDeg`).
 */
export function donutSegmentPath(
  cx: number,
  cy: number,
  outerRadius: number,
  innerRadius: number,
  startDeg: number,
  endDeg: number,
): string {
  const outerStart = polarToCartesian(cx, cy, outerRadius, startDeg);
  const outerEnd = polarToCartesian(cx, cy, outerRadius, endDeg);
  const innerEnd = polarToCartesian(cx, cy, innerRadius, endDeg);
  const innerStart = polarToCartesian(cx, cy, innerRadius, startDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;

  // sweep-flag 0 = antihorario en pantalla; el arco interior vuelve en 1.
  return [
    `M ${round(outerStart.x)} ${round(outerStart.y)}`,
    `A ${outerRadius} ${outerRadius} 0 ${largeArc} 0 ${round(outerEnd.x)} ${round(outerEnd.y)}`,
    `L ${round(innerEnd.x)} ${round(innerEnd.y)}`,
    `A ${innerRadius} ${innerRadius} 0 ${largeArc} 1 ${round(innerStart.x)} ${round(innerStart.y)}`,
    "Z",
  ].join(" ");
}

export type SegmentLayout = {
  path: string;
  /** Centro del sector, donde se coloca el contenido (ícono y título). */
  center: Point;
  /** Desplazamiento hacia afuera usado al resaltar el sector. */
  offset: Point;
};

type RingOptions = {
  count: number;
  cx: number;
  cy: number;
  outerRadius: number;
  innerRadius: number;
  /** Ángulo (°) del centro del primer sector. */
  firstCenterDeg: number;
  /** Separación angular (°) entre sectores contiguos. */
  gapDeg: number;
  /** Distancia (unidades del viewBox) que se desplaza un sector resaltado. */
  popDistance: number;
};

export function buildRing({
  count,
  cx,
  cy,
  outerRadius,
  innerRadius,
  firstCenterDeg,
  gapDeg,
  popDistance,
}: RingOptions): SegmentLayout[] {
  const step = 360 / count;
  const middleRadius = (outerRadius + innerRadius) / 2;

  return Array.from({ length: count }, (_, index) => {
    // Cada sector sigue al anterior en sentido antihorario.
    const centerDeg = firstCenterDeg + index * step;
    const startDeg = centerDeg - step / 2 + gapDeg / 2;
    const endDeg = centerDeg + step / 2 - gapDeg / 2;
    const pop = polarToCartesian(0, 0, popDistance, centerDeg);

    return {
      path: donutSegmentPath(cx, cy, outerRadius, innerRadius, startDeg, endDeg),
      center: roundPoint(polarToCartesian(cx, cy, middleRadius, centerDeg)),
      offset: roundPoint(pop),
    };
  });
}

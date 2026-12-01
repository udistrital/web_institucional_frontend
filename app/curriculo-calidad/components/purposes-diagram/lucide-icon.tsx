import { createElement, type SVGProps } from "react";

/** Forma de los íconos del paquete `lucide`: lista de [etiqueta, atributos]. */
export type LucideNode = ReadonlyArray<
  readonly [string, Record<string, string | number | undefined>]
>;

type LucideIconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  node: LucideNode;
  size?: number | string;
};

/**
 * Dibuja un ícono de `lucide` como SVG en línea. El paquete vanilla no
 * incluye componentes de React, solo los datos de cada ícono.
 */
export default function LucideIcon({
  node,
  size = 24,
  strokeWidth = 2,
  ...props
}: LucideIconProps) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
      viewBox="0 0 24 24"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {node.map(([tag, attrs], index) => createElement(tag, { key: index, ...attrs }))}
    </svg>
  );
}

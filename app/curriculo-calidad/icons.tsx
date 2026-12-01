import type { ComponentType, SVGProps } from "react";
import type { SectionId } from "./content";

/**
 * Iconos de línea (estilo consistente con el resto del sitio: viewBox 24x24,
 * trazo de 2px, sin relleno) para el menú secundario de Currículo y Calidad.
 */
const base: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
};

function InicioIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M3 11l9-8 9 8" />
      <path d="M5 10v10h14V10" />
      <path d="M9 20v-6h6v6" />
    </svg>
  );
}

function ComiteIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="9" cy="8" r="3" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M3 20c0-3 2.5-5 6-5s6 2 6 5" />
      <path d="M15 20c.3-2 2-3.5 5-3.5" />
    </svg>
  );
}

function RegistroIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M6 3h9l3 3v15H6z" />
      <path d="M9 8h6M9 12h6M9 16h4" />
      <circle cx="17" cy="17" r="3" />
      <path d="M15.5 17l1 1 2-2" />
    </svg>
  );
}

function AcreditacionIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="9" r="5" />
      <path d="M9 14l-2 7 5-3 5 3-2-7" />
      <path d="M10 9l1.5 1.5L14 8" />
    </svg>
  );
}

function GestionIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M4 5h16v14H4z" />
      <path d="M8 5v14M4 9h4M4 13h4M4 17h4" />
      <path d="M11 9h6M11 13h6M11 17h5" />
    </svg>
  );
}

function SigudIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="3" width="7" height="5" rx="1" />
      <rect x="14" y="3" width="7" height="5" rx="1" />
      <rect x="8.5" y="16" width="7" height="5" rx="1" />
      <path d="M6.5 8v3h11V8M12 11v5" />
    </svg>
  );
}

const ICONS: Record<SectionId, ComponentType<SVGProps<SVGSVGElement>>> = {
  inicio: InicioIcon,
  "comite-institucional": ComiteIcon,
  "registro-calificado": RegistroIcon,
  acreditacion: AcreditacionIcon,
  "gestion-curricular": GestionIcon,
  "procesos-sigud": SigudIcon,
};

export function SectionIcon({ id }: { id: SectionId }) {
  const Icon = ICONS[id];
  return <Icon />;
}
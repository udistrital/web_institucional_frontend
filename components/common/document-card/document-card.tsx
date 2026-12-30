import styles from "./document-card.module.css";

/** Formato del documento. Determina el ícono/badge y el texto por defecto. */
export type DocumentKind = "pdf" | "pptx" | "doc" | "xlsx" | "enlace";

type DocumentCardProps = {
  /** Título visible del documento. */
  label: string;
  /** URL del recurso oficial (se abre en una pestaña nueva). */
  href: string;
  /** Formato del documento. Por defecto "pdf". */
  kind?: DocumentKind;
  /** Descripción o considerando oficial opcional. */
  description?: string;
  /**
   * Texto secundario en mayúsculas (p. ej. "Actualizado el …" o el tipo de
   * documento). Si se omite, se usa la etiqueta del formato.
   */
  meta?: string;
  className?: string;
  hideArrowOnMobile?: boolean;
};

export const TIPO_LABEL: Record<DocumentKind, string> = {
  pdf: "Documento PDF",
  pptx: "Presentación PowerPoint",
  doc: "Documento Word",
  xlsx: "Hoja de cálculo Excel",
  enlace: "Enlace externo",
};

/** Deduce el formato de un recurso a partir de la extensión de su URL. */
export function getDocumentKindFromUrl(url: string): DocumentKind {
  const cleanUrl = url.split(/[?#]/)[0].toLowerCase();
  if (cleanUrl.endsWith(".pdf")) return "pdf";
  if (
    cleanUrl.endsWith(".xls") ||
    cleanUrl.endsWith(".xlsx") ||
    cleanUrl.endsWith(".csv")
  ) {
    return "xlsx";
  }
  if (cleanUrl.endsWith(".doc") || cleanUrl.endsWith(".docx")) return "doc";
  if (cleanUrl.endsWith(".ppt") || cleanUrl.endsWith(".pptx")) return "pptx";
  return "enlace";
}

/** Ícono de enlace externo. */
function ExternalLinkIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}

/** Ícono de navegación a sección interna. */
function InternalArrowIcon() {
  return (
    <svg
      aria-hidden="true"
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
  );
}

/** Ícono representativo del formato del documento. */
function DocumentIcon({
  kind,
  isInternalSection,
}: {
  kind: DocumentKind;
  isInternalSection: boolean;
}) {
  if (isInternalSection) {
    return <InternalArrowIcon />;
  }
  if (kind === "enlace") {
    return <ExternalLinkIcon />;
  }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
      <path d="M14 3v6h6" />
      {kind === "pdf" ? (
        <path d="M8 13h8M8 17h5" />
      ) : kind === "pptx" ? (
        <path d="M9 13h3a1.5 1.5 0 0 1 0 3H9zM9 13v6" />
      ) : kind === "xlsx" ? (
        <path d="M8 12h8v6H8zM8 15h8M12 12v6" />
      ) : (
        <path d="M8 13h8M8 17h5M8 9h2" />
      )}
    </svg>
  );
}

/**
 * Tarjeta de documento compartida para recursos externos. Toda la tarjeta es
 * un enlace que abre el documento oficial en una pestaña nueva. Unifica la
 * presentación de documentos en organigrama, SIGUD, políticas y normatividad.
 */
export default function DocumentCard({
  label,
  href,
  kind = "pdf",
  description,
  meta,
  className = "",
  hideArrowOnMobile = false,
}: DocumentCardProps) {
  const isInternalSection = href.startsWith("#");
  const defaultMeta = isInternalSection ? "Ir a sección" : TIPO_LABEL[kind];

  return (
    <a
      className={[
        styles.card,
        className,
        hideArrowOnMobile ? styles.hideArrowOnMobile : "",
      ]
        .filter(Boolean)
        .join(" ")}
      href={href}
      target={isInternalSection ? undefined : "_blank"}
      rel={isInternalSection ? undefined : "noopener noreferrer"}
    >
      <span className={`${styles.icon} ${styles[kind]}`} aria-hidden="true">
        <DocumentIcon kind={kind} isInternalSection={isInternalSection} />
      </span>
      <span className={styles.body}>
        <span className={styles.label}>{label}</span>
        {description && (
          <span className={styles.description}>{description}</span>
        )}
        <span className={styles.meta}>{meta ?? defaultMeta}</span>
      </span>
      <span className={styles.arrow} aria-hidden="true">
        {isInternalSection ? <InternalArrowIcon /> : <ExternalLinkIcon />}
      </span>
    </a>
  );
}

import type { Circular } from "@/services/circulares";
import { formatearFechaLarga } from "@/lib/fechas";
import styles from "./comunicados-lista.module.css";

function FileIcon() {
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
      <path d="M8 13h8M8 17h5" />
    </svg>
  );
}

function CalendarIcon() {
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
      <path d="M8 2v4M16 2v4" />
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M3 10h18" />
    </svg>
  );
}

function ContenidoTarjeta({ circular }: { circular: Circular }) {
  return (
    <>
      <span className={styles.icono} aria-hidden="true">
        <FileIcon />
      </span>
      <span className={styles.cuerpo}>
        <span className={styles.nombre}>{circular.nombre}</span>
        {circular.fecha && (
          <span className={styles.fecha}>
            <CalendarIcon />
            {formatearFechaLarga(circular.fecha)}
          </span>
        )}
      </span>
      {circular.pdfUrl && (
        <span className={styles.badge} aria-hidden="true">
          PDF
        </span>
      )}
    </>
  );
}

export default function ComunicadosLista({ circulares }: { circulares: Circular[] }) {
  if (!circulares.length) {
    return (
      <p className={styles.vacio}>
        Aún no hay circulares publicadas para esta sección.
      </p>
    );
  }

  return (
    <ul className={styles.lista}>
      {circulares.map((circular) => (
        <li key={circular.id}>
          {circular.pdfUrl ? (
            <a
              className={styles.tarjeta}
              href={circular.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ContenidoTarjeta circular={circular} />
            </a>
          ) : (
            <div className={`${styles.tarjeta} ${styles.tarjetaSinPdf}`}>
              <ContenidoTarjeta circular={circular} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

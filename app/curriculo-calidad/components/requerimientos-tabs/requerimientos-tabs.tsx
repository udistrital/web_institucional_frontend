"use client";
import { useState, type KeyboardEvent, type ReactNode } from "react";
import styles from "./requerimientos-tabs.module.css";
const ID_PREFIX_DEFECTO = "registro-requerimiento";
const ARIA_LABEL_DEFECTO = "Requerimientos para el trámite del registro calificado";
export type PestanaRequerimiento = {
  id: string;
  label: string;
  contentHtml?: string;
  content?: ReactNode;
};
type RequerimientosTabsProps = {
  requerimientos: PestanaRequerimiento[];
  /** Etiqueta accesible de la lista de pestañas. */
  ariaLabel?: string;
  /** Prefijo de los ids; debe ser distinto en cada instancia de la página. */
  idPrefix?: string;
};
export default function RequerimientosTabs({
  requerimientos,
  ariaLabel = ARIA_LABEL_DEFECTO,
  idPrefix: ID_PREFIX = ID_PREFIX_DEFECTO,
}: RequerimientosTabsProps) {
  const [activo, setActivo] = useState(requerimientos[0]?.id ?? "");
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const indice = requerimientos.findIndex((item) => item.id === activo);
    if (indice === -1) return;
    let siguiente = indice;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      siguiente = (indice + 1) % requerimientos.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      siguiente = (indice - 1 + requerimientos.length) % requerimientos.length;
    } else if (event.key === "Home") {
      siguiente = 0;
    } else if (event.key === "End") {
      siguiente = requerimientos.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    const nuevoId = requerimientos[siguiente].id;
    setActivo(nuevoId);
    document.getElementById(`${ID_PREFIX}-tab-${nuevoId}`)?.focus();
  };
  return (
    <div className={styles.wrap}>
      <div
        className={styles.tablist}
        role="tablist"
        aria-label={ariaLabel}
      >
        {requerimientos.map((requerimiento) => {
          const esActivo = requerimiento.id === activo;
          return (
            <button
              key={requerimiento.id}
              type="button"
              id={`${ID_PREFIX}-tab-${requerimiento.id}`}
              role="tab"
              aria-selected={esActivo}
              aria-controls={`${ID_PREFIX}-panel-${requerimiento.id}`}
              tabIndex={esActivo ? 0 : -1}
              className={`${styles.tab} ${esActivo ? styles.tabActive : ""}`}
              onClick={() => setActivo(requerimiento.id)}
              onKeyDown={onKeyDown}
            >
              {requerimiento.label}
            </button>
          );
        })}
      </div>
      {requerimientos.map((requerimiento) => (
        <div
          key={requerimiento.id}
          id={`${ID_PREFIX}-panel-${requerimiento.id}`}
          role="tabpanel"
          aria-labelledby={`${ID_PREFIX}-tab-${requerimiento.id}`}
          hidden={requerimiento.id !== activo}
          tabIndex={0}
          className={styles.panel}
        >
          <div className={styles.richText}>
            {requerimiento.content !== undefined ? (
              requerimiento.content
            ) : (
              <div
                dangerouslySetInnerHTML={{
                  __html: requerimiento.contentHtml ?? "",
                }}
              />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

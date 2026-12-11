"use client";

import { useEffect, useState } from "react";
import type { Laboratorio } from "@/services/laboratorios";
import ContactInfoModal from "@/components/common/contact-info-modal/ContactInfoModal";
import styles from "../page.module.css";

type InfoContactoLaboratorioProps = {
  laboratorio: Laboratorio;
  /** `true` si este panel es el abierto del acordeón (sólo afecta en apilado). */
  abierto: boolean;
  /** Alterna este panel en el acordeón de la vista apilada. */
  onToggle: () => void;
};

/** Ancho máximo (px) de la vista apilada; debe coincidir con la media query. */
const CELULAR = 1400;

/**
 * Datos de contacto del laboratorio dentro de un `<details>`.
 *
 * - En escritorio (ancho > CELULAR) el panel permanece abierto y plano (el
 *   botón se oculta por CSS).
 * - En la vista apilada funciona como acordeón: sólo un panel abierto a la vez,
 *   controlado por el componente padre mediante `abierto`/`onToggle`.
 */
export default function InfoContactoLaboratorio({
  laboratorio,
  abierto,
  onToggle,
}: InfoContactoLaboratorioProps) {
  // Arranca en `false` (escritorio) para coincidir con el SSR; tras hidratar se
  // ajusta al ancho real. Evita el desajuste de hidratación.
  const [esApilado, setEsApilado] = useState(false);

  useEffect(() => {
    const consulta = window.matchMedia(`(max-width: ${CELULAR}px)`);
    const sincronizar = () => setEsApilado(consulta.matches);

    sincronizar();
    consulta.addEventListener("change", sincronizar);
    return () => consulta.removeEventListener("change", sincronizar);
  }, []);

  // En escritorio siempre abierto; en apilado, sólo si es el panel activo.
  const estaAbierto = !esApilado || abierto;

  const renderDetalles = () => (
    <dl className={styles.details}>
      {laboratorio.direccion && (
        <div>
          <dt>Dirección</dt>
          <dd>{laboratorio.direccion}</dd>
        </div>
      )}
      {laboratorio.correo && (
        <div>
          <dt>Correo electrónico</dt>
          <dd>
            <a href={`mailto:${laboratorio.correo}`}>{laboratorio.correo}</a>
          </dd>
        </div>
      )}
      {laboratorio.telefono && (
        <div>
          <dt>Teléfono / PBX</dt>
          <dd dangerouslySetInnerHTML={{ __html: laboratorio.telefono }} />
        </div>
      )}
      {laboratorio.horario && (
        <div>
          <dt>Horario de atención</dt>
          <dd>{laboratorio.horario}</dd>
        </div>
      )}
    </dl>
  );

  return (
    <>
      <details className={styles.infoPanel} open={estaAbierto}>
        <summary
          className={styles.infoToggle}
          onClick={(event) => {
            // En apilado el acordeón controla el estado; se evita el toggle
            // nativo para no desincronizarlo. En escritorio no hay botón visible.
            event.preventDefault();
            onToggle();
          }}
        >
          <span className={styles.infoToggleOpen}>Ver más información</span>
          <span className={styles.infoToggleClose}>Ver menos</span>
        </summary>
        <div className={styles.infoContent}>{renderDetalles()}</div>
      </details>
      <ContactInfoModal
        title={`Información de contacto: ${laboratorio.nombre}`}
        triggerLabel="Ver más información"
        triggerClassName={styles.modalInfoTrigger}
      >
        {renderDetalles()}
      </ContactInfoModal>
    </>
  );
}

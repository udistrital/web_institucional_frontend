"use client";

import { useEffect, useState } from "react";
import type { Dependencia } from "@/services/dependencias";
import ContactInfoModal from "@/components/common/contact-info-modal/ContactInfoModal";
import styles from "../page.module.css";

type InfoContactoDependenciaProps = {
  dependencia: Dependencia;
  abierto: boolean;
  onToggle: () => void;
};

const CELULAR = 1400;

export default function InfoContactoDependencia({
  dependencia,
  abierto,
  onToggle,
}: InfoContactoDependenciaProps) {
  const [esApilado, setEsApilado] = useState(false);

  useEffect(() => {
    const consulta = window.matchMedia(`(max-width: ${CELULAR}px)`);
    const sincronizar = () => setEsApilado(consulta.matches);

    sincronizar();
    consulta.addEventListener("change", sincronizar);
    return () => consulta.removeEventListener("change", sincronizar);
  }, []);

  const renderDetalles = () => (
    <dl className={styles.details}>
      {dependencia.direccion && (
        <div>
          <dt>Dirección</dt>
          <dd>{dependencia.direccion}</dd>
        </div>
      )}
      {dependencia.correo && (
        <div>
          <dt>Correo electrónico</dt>
          <dd>
            <a href={`mailto:${dependencia.correo}`}>{dependencia.correo}</a>
          </dd>
        </div>
      )}
      {dependencia.telefono && (
        <div>
          <dt>Teléfono / PBX</dt>
          <dd>{dependencia.telefono}</dd>
        </div>
      )}
      {dependencia.horario && (
        <div>
          <dt>Horario de atención</dt>
          <dd>{dependencia.horario}</dd>
        </div>
      )}
    </dl>
  );

  return (
    <>
      <details className={styles.infoPanel} open={!esApilado || abierto}>
        <summary
          className={styles.infoToggle}
          onClick={(event) => {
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
        title={`Información de contacto: ${dependencia.nombre}`}
        triggerLabel="Ver más información"
        triggerClassName={styles.modalInfoTrigger}
      >
        {renderDetalles()}
      </ContactInfoModal>
    </>
  );
}

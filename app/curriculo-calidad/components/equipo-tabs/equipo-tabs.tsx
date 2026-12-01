"use client";

import { useMemo, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import type { IntegranteEquipo, RolEquipo } from "@/services/equipo-cyc";
import styles from "./equipo-tabs.module.css";

type Grupo = {
  rol: RolEquipo;
  label: string;
  integrantes: IntegranteEquipo[];
};

const ORDEN_ROLES: { rol: RolEquipo; label: string }[] = [
  { rol: "funcionarios", label: "Funcionarios de la dependencia" },
  { rol: "comite", label: "Integrantes del comité" },
];

function getIniciales(nombre: string) {
  const palabras = nombre.trim().split(/\s+/);
  return palabras.slice(0, 2).map((p) => p.charAt(0)).join("").toUpperCase() || "UD";
}

function PersonaCard({ persona }: { persona: IntegranteEquipo }) {
  return (
    <article className={styles.card}>
      <div className={styles.cardImage}>
        {persona.imageUrl ? (
          <Image
            alt={persona.imageAlt}
            className={styles.image}
            fill
            sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 25vw"
            src={persona.imageUrl}
          />
        ) : (
          <span aria-hidden="true" className={styles.imageFallback}>
            {getIniciales(persona.nombre)}
          </span>
        )}
      </div>
      <div className={styles.cardBody}>
        <h4 className={styles.nombre}>{persona.nombre}</h4>
        {persona.cargo && (
          <p className={styles.cargo}>
            <span>Cargo</span>
            {persona.cargo}
          </p>
        )}
        {persona.correo && (
          <a className={styles.correo} href={`mailto:${persona.correo}`}>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <span>{persona.correo}</span>
          </a>
        )}
      </div>
    </article>
  );
}

export default function EquipoTabs({ integrantes }: { integrantes: IntegranteEquipo[] }) {
  const grupos = useMemo<Grupo[]>(
    () =>
      ORDEN_ROLES.map(({ rol, label }) => ({
        rol,
        label,
        integrantes: integrantes.filter((persona) => persona.rol === rol),
      })).filter((grupo) => grupo.integrantes.length > 0),
    [integrantes],
  );

  const [activo, setActivo] = useState<RolEquipo | null>(grupos[0]?.rol ?? null);

  if (!grupos.length) {
    return (
      <p className={styles.vacio}>
        Aún no hay integrantes publicados para esta sección.
      </p>
    );
  }

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const indice = grupos.findIndex((g) => g.rol === activo);
    if (indice === -1) return;

    let siguiente = indice;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      siguiente = (indice + 1) % grupos.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      siguiente = (indice - 1 + grupos.length) % grupos.length;
    } else if (event.key === "Home") {
      siguiente = 0;
    } else if (event.key === "End") {
      siguiente = grupos.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nuevo = grupos[siguiente].rol;
    setActivo(nuevo);
    document.getElementById(`equipo-tab-${nuevo}`)?.focus();
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.tablist} role="tablist" aria-label="Segmentos del equipo de trabajo">
        {grupos.map((grupo) => {
          const esActivo = grupo.rol === activo;
          return (
            <button
              key={grupo.rol}
              type="button"
              id={`equipo-tab-${grupo.rol}`}
              role="tab"
              aria-selected={esActivo}
              aria-controls={`equipo-panel-${grupo.rol}`}
              tabIndex={esActivo ? 0 : -1}
              className={`${styles.tab} ${esActivo ? styles.tabActive : ""}`}
              onClick={() => setActivo(grupo.rol)}
              onKeyDown={onKeyDown}
            >
              {grupo.label}
              <span className={styles.badge}>{grupo.integrantes.length}</span>
            </button>
          );
        })}
      </div>

      {grupos.map((grupo) => (
        <div
          key={grupo.rol}
          id={`equipo-panel-${grupo.rol}`}
          role="tabpanel"
          aria-labelledby={`equipo-tab-${grupo.rol}`}
          hidden={grupo.rol !== activo}
        >
          <ul className={styles.grid}>
            {grupo.integrantes.map((persona) => (
              <li key={persona.id}>
                <PersonaCard persona={persona} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

"use client";

import { useState } from "react";
import type { InformeDeGestionItem } from "@/services/cyc-informes-de-gestion";
import styles from "./informes-de-gestion-bar.module.css";

type InformesDeGestionBarProps = {
  items: InformeDeGestionItem[];
};

function formatUpdatedAt(value: string | null): string | null {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("es-CO", { dateStyle: "long" }).format(date);
}

export default function InformesDeGestionBar({ items }: InformesDeGestionBarProps) {
  const [selectedId, setSelectedId] = useState(items[0]?.id ?? "");
  const selected = items.find((item) => item.id === selectedId) ?? items[0];

  if (!selected) return null;
  const updatedAt = formatUpdatedAt(selected.updatedAt);

  return (
    <div className={styles.wrapper} aria-label="Informes de gestión">
      {items.length > 0 ? (
        <div className={styles.filters}>
          <label className={styles.filterLabel} htmlFor="informe-gestion-year">
            Seleccionar año
          </label>
          <select
            className={styles.yearSelect}
            id="informe-gestion-year"
            value={selected.id}
            onChange={(event) => setSelectedId(event.target.value)}
          >
            {items.map((item) => (
              <option key={item.id} value={item.id}>
                {item.year}
              </option>
            ))}
          </select>
        </div>
      ) : null}

      <div className={styles.bar}>
        <div>
          <h5 className={styles.title}>Informe de gestión {selected.year}</h5>
          {updatedAt ? (
            <p className={styles.updatedAt}>Última actualización: {updatedAt}</p>
          ) : null}
        </div>
        <a
          className={styles.openLink}
          href={selected.fileUrl}
          rel="noopener noreferrer"
          target="_blank"
        >
          Abrir documento <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}

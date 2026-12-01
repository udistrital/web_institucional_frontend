"use client";

import { useState } from "react";
import type { PlanDeAccionItem } from "@/services/cyc-plan-de-accion";
import styles from "./plan-de-accion-bar.module.css";

type PlanDeAccionBarProps = {
  items: PlanDeAccionItem[];
};

function formatUpdatedAt(value: string | null): string | null {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat("es-CO", {
    dateStyle: "long",
  }).format(date);
}

export default function PlanDeAccionBar({ items }: PlanDeAccionBarProps) {
  const [selectedYear, setSelectedYear] = useState(items[0]?.year ?? null);
  const selected = items.find((item) => item.year === selectedYear) ?? items[0];

  if (!selected) return null;

  return (
    <div className={styles.wrapper} aria-label="Planes de acción">
      {items.length > 1 ? (
        <div className={styles.filters}>
          <label className={styles.filterLabel} htmlFor="plan-de-accion-year">
            Seleccionar año
          </label>
          <select
            className={styles.yearSelect}
            id="plan-de-accion-year"
            value={selected.year}
            onChange={(event) => setSelectedYear(Number(event.target.value))}
          >
            {items.map((item) => (
              <option key={item.id} value={item.year}>
                {item.year}
              </option>
            ))}
          </select>
        </div>
      ) : null}

      <div className={styles.bar}>
        <div>
          <h5 className={styles.title}>Plan de acción {selected.year}</h5>
          {formatUpdatedAt(selected.updatedAt) ? (
            <p className={styles.updatedAt}>
              Última actualización: {formatUpdatedAt(selected.updatedAt)}
            </p>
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

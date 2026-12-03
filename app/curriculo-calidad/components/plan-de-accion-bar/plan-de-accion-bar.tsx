"use client";

import { useMemo, useState } from "react";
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
  // Años únicos, en el orden que trae el servicio. Varios documentos del mismo
  // año comparten una sola opción del selector.
  const years = useMemo(() => {
    const vistos: number[] = [];
    for (const item of items) {
      if (!vistos.includes(item.year)) vistos.push(item.year);
    }
    return vistos;
  }, [items]);

  const [selectedYear, setSelectedYear] = useState(years[0] ?? null);

  if (selectedYear === null) return null;

  const delAnio = items.filter((item) => item.year === selectedYear);

  return (
    <div className={styles.wrapper} aria-label="Planes de acción">
      {years.length > 1 ? (
        <div className={styles.filters}>
          <label className={styles.filterLabel} htmlFor="plan-de-accion-year">
            Seleccionar año
          </label>
          <select
            className={styles.yearSelect}
            id="plan-de-accion-year"
            value={selectedYear}
            onChange={(event) => setSelectedYear(Number(event.target.value))}
          >
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      ) : null}

      <ul className={styles.list}>
        {delAnio.map((item) => {
          const updatedAt = formatUpdatedAt(item.updatedAt);
          return (
            <li className={styles.bar} key={item.id}>
              <div>
                <h5 className={styles.title}>{item.title}</h5>
                {updatedAt ? (
                  <p className={styles.updatedAt}>Última actualización: {updatedAt}</p>
                ) : null}
              </div>
              <a
                className={styles.openLink}
                href={item.fileUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                Abrir documento <span aria-hidden="true">↗</span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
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
  // Años únicos, en el orden que trae el servicio (desc). Varios documentos del
  // mismo año comparten una sola opción del selector.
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
    <div className={styles.wrapper} aria-label="Informes de gestión">
      {years.length > 0 ? (
        <div className={styles.filters}>
          <label className={styles.filterLabel} htmlFor="informe-gestion-year">
            Seleccionar año
          </label>
          <select
            className={styles.yearSelect}
            id="informe-gestion-year"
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

"use client";

import { useState } from "react";
import type { Laboratorio } from "@/services/laboratorios";
import useFiltrosLaboratorios from "../hooks/useFiltrosLaboratorios";
import FiltrosLaboratorios from "./FiltrosLaboratorios";
import TarjetaLaboratorio from "./TarjetaLaboratorio";
import styles from "../page.module.css";

type CatalogoLaboratoriosProps = {
  laboratorios: Laboratorio[];
};

export default function CatalogoLaboratorios({
  laboratorios,
}: CatalogoLaboratoriosProps) {
  const filtros = useFiltrosLaboratorios({ laboratorios });
  const resultados = filtros.laboratoriosFiltrados;

  // Acordeón: id del laboratorio con el panel de información abierto (sólo
  // aplica en la vista apilada; en escritorio los paneles van abiertos). Al
  // abrir uno se cierra el anterior.
  const [infoAbiertaId, setInfoAbiertaId] = useState<string | null>(null);

  return (
    <div className={styles.content}>
      <FiltrosLaboratorios
        area={filtros.area}
        areas={filtros.opcionesArea}
        busqueda={filtros.busqueda}
        onAreaChange={filtros.cambiarArea}
        onBusquedaChange={filtros.cambiarBusqueda}
        onLimpiar={filtros.limpiarFiltros}
        onSedeChange={filtros.cambiarSede}
        sede={filtros.sede}
        sedes={filtros.opcionesSede}
      />

      <div className={styles.resultsHeading}>
        <p className={styles.resultCount}>
          {resultados.length}{" "}
          {resultados.length === 1
            ? "laboratorio encontrado"
            : "laboratorios encontrados"}
        </p>
      </div>

      {resultados.length ? (
        <div className={styles.grid}>
          {resultados.map((laboratorio) => (
            <TarjetaLaboratorio
              key={laboratorio.id}
              laboratorio={laboratorio}
              infoAbierta={infoAbiertaId === laboratorio.id}
              onToggleInfo={() =>
                setInfoAbiertaId((actual) =>
                  actual === laboratorio.id ? null : laboratorio.id,
                )
              }
            />
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <h2>Sin resultados</h2>
          <p>
            No encontramos laboratorios con los filtros seleccionados. Ajusta la
            búsqueda o limpia los filtros para ver todo el listado.
          </p>
        </div>
      )}
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import { normalizarBusqueda } from "@/lib/filtros";
import type { Laboratorio } from "@/services/laboratorios";

type OpcionFiltro = { valor: string; etiqueta: string };

type UseFiltrosLaboratoriosProps = {
  laboratorios: Laboratorio[];
};

/** Construye opciones ordenadas y sin repetir a partir de un campo. */
function opcionesDesde(
  laboratorios: Laboratorio[],
  seleccionar: (lab: Laboratorio) => string,
): OpcionFiltro[] {
  const valores = Array.from(new Set(laboratorios.map(seleccionar)));
  valores.sort((a, b) => a.localeCompare(b, "es"));
  return valores.map((valor) => ({ valor, etiqueta: valor }));
}

export default function useFiltrosLaboratorios({
  laboratorios,
}: UseFiltrosLaboratoriosProps) {
  const [sede, setSede] = useState("");
  const [area, setArea] = useState("");
  const [busqueda, setBusqueda] = useState("");

  const opcionesSede = useMemo(
    () => opcionesDesde(laboratorios, (lab) => lab.sede),
    [laboratorios],
  );
  const opcionesArea = useMemo(
    () => opcionesDesde(laboratorios, (lab) => lab.area),
    [laboratorios],
  );

  const laboratoriosFiltrados = useMemo(() => {
    const termino = normalizarBusqueda(busqueda);
    return laboratorios.filter((lab) => {
      if (sede && lab.sede !== sede) return false;
      if (area && lab.area !== area) return false;
      if (termino) {
        const texto = normalizarBusqueda(
          `${lab.nombre} ${lab.responsable} ${lab.direccion}`,
        );
        if (!texto.includes(termino)) return false;
      }
      return true;
    });
  }, [laboratorios, sede, area, busqueda]);

  const limpiarFiltros = () => {
    setSede("");
    setArea("");
    setBusqueda("");
  };

  return {
    sede,
    area,
    busqueda,
    opcionesSede,
    opcionesArea,
    laboratoriosFiltrados,
    cambiarSede: setSede,
    cambiarArea: setArea,
    cambiarBusqueda: setBusqueda,
    limpiarFiltros,
  };
}

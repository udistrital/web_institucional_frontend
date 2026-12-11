"use client";

import { useState } from "react";
import type { Faculty } from "@/services/facultades";
import TarjetaFacultad from "./TarjetaFacultad";
import styles from "../../page.module.css";

export type FacultadConRuta = {
  faculty: Faculty;
  facultyHref: string | null;
};

type ListaFacultadesProps = {
  facultades: FacultadConRuta[];
};

/**
 * Listado de facultades con el panel de información como acordeón: en la vista
 * apilada sólo un panel abierto a la vez; al abrir uno se cierra el anterior.
 */
export default function ListaFacultades({ facultades }: ListaFacultadesProps) {
  const [infoAbiertaId, setInfoAbiertaId] = useState<string | null>(null);

  return (
    <div className={styles.grid}>
      {facultades.map(({ faculty, facultyHref }) => (
        <TarjetaFacultad
          key={faculty.id}
          faculty={faculty}
          facultyHref={facultyHref}
          infoAbierta={infoAbiertaId === faculty.id}
          onToggleInfo={() =>
            setInfoAbiertaId((actual) =>
              actual === faculty.id ? null : faculty.id,
            )
          }
        />
      ))}
    </div>
  );
}

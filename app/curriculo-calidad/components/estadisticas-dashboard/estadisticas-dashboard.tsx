"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import {
  Award,
  BadgeCheck,
  BookMarked,
  BookOpen,
  GraduationCap,
  Landmark,
  UsersRound,
} from "lucide";
import type {
  DatoEstadistica,
  EstadisticasSemestre,
} from "@/services/estadisticas-semestre";
import LucideIcon, { type LucideNode } from "../purposes-diagram/lucide-icon";
import styles from "./estadisticas-dashboard.module.css";

const ICONOS: Record<string, LucideNode> = {
  estudiantes: UsersRound,
  egresados: GraduationCap,
  facultades: Landmark,
  pregrado: BookOpen,
  posgrado: BookMarked,
  programas_acreditados: BadgeCheck,
};

/** Escala derivada del rojo institucional; el texto del ícono cuida el contraste. */
const ACENTOS: { color: string; texto: string }[] = [
  { color: "#8c1919", texto: "#ffffff" },
  { color: "#9b2a28", texto: "#ffffff" },
  { color: "#aa3c37", texto: "#ffffff" },
  { color: "#b84e46", texto: "#ffffff" },
  { color: "#d0766b", texto: "#1a1a1a" },
  { color: "#e18e7f", texto: "#1a1a1a" },
];

const formato = new Intl.NumberFormat("es-CO");

/** Cifra que cuenta desde cero cuando entra en pantalla (salvo movimiento reducido). */
function CifraAnimada({ valor }: { valor: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reducir = useReducedMotion();
  const [mostrado, setMostrado] = useState(valor);

  useEffect(() => {
    if (!visible || reducir) return;
    const control = animate(0, valor, {
      duration: 1.1,
      ease: "easeOut",
      onUpdate: (actual) => setMostrado(Math.round(actual)),
    });
    return () => control.stop();
  }, [visible, reducir, valor]);

  return (
    <>
      <span aria-hidden="true" ref={ref}>
        {formato.format(reducir ? valor : mostrado)}
      </span>
      <span className="sr-only">{formato.format(valor)}</span>
    </>
  );
}

type TarjetaProps = {
  dato: DatoEstadistica;
  indice: number;
  maximo: number;
  comparar: boolean;
};

function Tarjeta({ dato, indice, maximo, comparar }: TarjetaProps) {
  const acento = ACENTOS[indice % ACENTOS.length];
  const icono = ICONOS[dato.clave] ?? Award;
  const porcentaje = maximo > 0 ? Math.max((dato.valor / maximo) * 100, 4) : 0;
  const esMaximo = dato.valor >= maximo;

  return (
    <li
      className={styles.card}
      style={{ "--acento": acento.color } as CSSProperties}
    >
      <span
        aria-hidden="true"
        className={styles.icono}
        style={{ background: acento.color, color: acento.texto }}
      >
        <LucideIcon node={icono} size={22} />
      </span>
      <p className={styles.valor}>
        <CifraAnimada valor={dato.valor} />
      </p>
      <p className={styles.etiqueta}>{dato.etiqueta}</p>

      {comparar && (
        <div className={styles.comparacion}>
          <div
            aria-label={
              esMaximo
                ? "Es el valor máximo registrado"
                : `${Math.round(porcentaje)} % del valor máximo registrado`
            }
            className={styles.pista}
            role="img"
          >
            <div
              className={styles.relleno}
              style={{ width: `${porcentaje}%` }}
            />
          </div>
          <p className={styles.nota}>
            {esMaximo
              ? "Máximo registrado"
              : `Máximo registrado: ${formato.format(maximo)}`}
          </p>
        </div>
      )}
    </li>
  );
}

export default function EstadisticasDashboard({
  semestres,
}: {
  semestres: EstadisticasSemestre[];
}) {
  const [activoId, setActivoId] = useState<string | null>(semestres[0]?.id ?? null);

  if (!semestres.length) {
    return (
      <p className={styles.vacio}>
        Aún no hay estadísticas publicadas para esta sección.
      </p>
    );
  }

  const activo = semestres.find((s) => s.id === activoId) ?? semestres[0];
  const comparar = semestres.length > 1;

  // Máximo histórico de cada dato entre todos los semestres.
  const maximos = new Map<string, number>();
  for (const semestre of semestres) {
    for (const dato of semestre.datos) {
      maximos.set(dato.clave, Math.max(maximos.get(dato.clave) ?? 0, dato.valor));
    }
  }

  return (
    <div className={styles.dashboard}>
      <header className={styles.banda}>
        <div>
          <p className={styles.kicker}>Datos del semestre</p>
          <p className={styles.semestre}>{activo.semestre}</p>
        </div>

        {comparar && (
          <div className={styles.selector}>
            <label className={styles.selectorLabel} htmlFor="estadisticas-semestre">
              Semestre
            </label>
            <select
              className={styles.select}
              id="estadisticas-semestre"
              onChange={(event) => setActivoId(event.target.value)}
              value={activo.id}
            >
              {semestres.map((semestre) => (
                <option key={semestre.id} value={semestre.id}>
                  {semestre.semestre}
                </option>
              ))}
            </select>
          </div>
        )}
      </header>

      {/* La key reinicia la animación de cifras y barras al cambiar de semestre. */}
      <ul className={styles.grid} key={activo.id}>
        {activo.datos.map((dato, indice) => (
          <Tarjeta
            comparar={comparar}
            dato={dato}
            indice={indice}
            key={dato.clave}
            maximo={maximos.get(dato.clave) ?? dato.valor}
          />
        ))}
      </ul>
    </div>
  );
}

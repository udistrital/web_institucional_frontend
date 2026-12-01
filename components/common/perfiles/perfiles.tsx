import type { Integrante } from "@/services/integrantes";
import PerfilCard, { type VariantePerfil } from "./perfil-card";
import styles from "./perfiles.module.css";

export type PerfilesProps = {
  perfiles: Integrante[];
  /** Identificador para enlazar el título con la sección (accesibilidad). */
  id?: string;
  titulo?: string;
  /** Texto pequeño sobre el título. */
  kicker?: string;
  variante?: VariantePerfil;
  /** Si es `false` no se muestra la trayectoria de cada perfil. */
  mostrarTrayectoria?: boolean;
  /** Rótulo sobre el cargo en la variante `tarjeta`. */
  etiquetaPuesto?: string;
};

/**
 * Sección de perfiles. Solo presenta los datos que recibe; para cargarlos
 * según la taxonomía de la página usar `PerfilesPorArea`.
 */
export default function Perfiles({
  perfiles,
  id = "perfiles",
  titulo = "Perfiles",
  kicker,
  variante = "tarjeta",
  mostrarTrayectoria = true,
  etiquetaPuesto,
}: PerfilesProps) {
  if (!perfiles.length) return null;

  const titleId = `${id}-title`;

  return (
    <section aria-labelledby={titleId} className={styles.section}>
      <div className={styles.inner}>
        <header className={styles.heading}>
          {kicker && <p className={styles.kicker}>{kicker}</p>}
          <h2 className={styles.title} id={titleId}>
            {titulo}
          </h2>
        </header>

        <ul className={styles.grid} data-variante={variante}>
          {perfiles.map((perfil) => (
            <li key={perfil.id}>
              <PerfilCard
                etiquetaPuesto={etiquetaPuesto}
                mostrarTrayectoria={mostrarTrayectoria}
                perfil={perfil}
                variante={variante}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

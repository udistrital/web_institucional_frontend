import type { Metadata } from "next";
import Link from "next/link";
import BreadCrumbs from "@/components/common/bread-crumbs/bread-crumbs";
import { getBoletinesPqrs } from "@/services/boletines-pqrs";
import BoletinesPqrsCatalog from "../boletines-pqrs";
import PqrsContactFooter from "../pqrs-contact-footer";
import PqrsHero from "../pqrs-hero";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title:
    "Boletines — Unidad de Quejas, Reclamos y Atención al Ciudadano",
  description:
    "Consulta los boletines informativos mensuales de la Unidad de Quejas, Reclamos y Atención al Ciudadano de la Universidad Distrital Francisco José de Caldas.",
};

export default async function BoletinesPqrsPage() {
  const bulletins = await getBoletinesPqrs();

  return (
    <main className={styles.page}>
      <PqrsHero />
      <BreadCrumbs variant="onDark" />

      <div className={styles.content}>
        <Link
          className={styles.backLink}
          href="/pqrs#atencion-ciudadano-pqrs/boletines"
        >
          <svg
            aria-hidden="true"
            className={styles.backIcon}
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M19 12H5" />
            <path d="m12 19-7-7 7-7" />
          </svg>
          Volver a la Unidad de Quejas, Reclamos y Atención al Ciudadano
        </Link>

        <p className={styles.eyebrow}>Gestión y divulgación</p>
        <h2 className={styles.title}>Boletines de atención a la ciudadanía</h2>

        <BoletinesPqrsCatalog bulletins={bulletins} />
      </div>

      <PqrsContactFooter />
    </main>
  );
}

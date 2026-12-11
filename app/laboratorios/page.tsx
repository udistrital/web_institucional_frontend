import type { Metadata } from "next";
import BreadCrumbs from "@/components/common/bread-crumbs/bread-crumbs";
import PageHero from "@/components/common/page-hero";
import { cargarLaboratorios } from "@/services/laboratorios";
import CatalogoLaboratorios from "./components/CatalogoLaboratorios";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Laboratorios",
  description:
    "Directorio de laboratorios, salas y dependencias de la Universidad Distrital Francisco José de Caldas, con filtros por sede y área de conocimiento.",
};

export default async function LaboratoriosPage() {
  const { laboratorios, noDisponible } = await cargarLaboratorios();

  return (
    <section className={styles.page} aria-label="Laboratorios">
      <PageHero
        data={{
          title: [{ text: "Laboratorios", accent: true }],
          imageUrl: "/image/hero.jpeg",
          imageAlt: "Campus de la Universidad Distrital Francisco José de Caldas",
        }}
      />
      <BreadCrumbs variant="onDark" />
      {noDisponible ? (
        <div className={styles.content}>
          <div className={styles.emptyState}>
            <h2>Información no disponible</h2>
            <p>
              En este momento no pudimos cargar los laboratorios. Intenta
              nuevamente más tarde.
            </p>
          </div>
        </div>
      ) : (
        <CatalogoLaboratorios laboratorios={laboratorios} />
      )}
    </section>
  );
}

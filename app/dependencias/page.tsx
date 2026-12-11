import type { Metadata } from "next";
import BreadCrumbs from "@/components/common/bread-crumbs/bread-crumbs";
import PageHero from "@/components/common/page-hero";
import { cargarDependencias } from "@/services/dependencias";
import CatalogoDependencias from "./components/CatalogoDependencias";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Dependencias",
  description:
    "Consulta las dependencias de la Universidad Distrital Francisco José de Caldas y encuentra sus datos de contacto.",
};

export default async function DependenciasPage() {
  const { dependencias, noDisponible } = await cargarDependencias();

  return (
    <section className={styles.page} aria-label="Dependencias">
      <PageHero
        data={{
          title: [{ text: "Dependencias", accent: true }],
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
              En este momento no pudimos cargar las dependencias. Intenta
              nuevamente más tarde.
            </p>
          </div>
        </div>
      ) : (
        <CatalogoDependencias dependencias={dependencias} />
      )}
    </section>
  );
}

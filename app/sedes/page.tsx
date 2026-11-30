import type { Metadata } from "next";
import BreadCrumbs from "@/components/common/bread-crumbs/bread-crumbs";
import PageHero from "@/components/common/page-hero";
import { cargarSedes } from "@/services/sedes";
import SedesCatalog from "./SedesCatalog";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Sedes | Universidad Distrital Francisco José de Caldas",
  description:
    "Consulta las direcciones, códigos postales e imágenes de las sedes de la Universidad Distrital Francisco José de Caldas.",
};

export default async function SedesPage() {
  const { sedes, noDisponible } = await cargarSedes();
  return (
    <main className={styles.page}>
      <PageHero
        data={{
          title: "Sedes",
          imageUrl: "/image/hero.jpeg",
          imageAlt:
            "Campus de la Universidad Distrital Francisco José de Caldas",
        }}
      />
      <BreadCrumbs variant="onDark" />
      <SedesCatalog noDisponible={noDisponible} sedes={sedes} />
    </main>
  );
}

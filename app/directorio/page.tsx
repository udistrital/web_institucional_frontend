import type { Metadata } from "next";
import BreadCrumbs from "@/components/common/bread-crumbs/bread-crumbs";
import PageHero from "@/components/common/page-hero";
import { cargarDependencias } from "@/services/dependencias";
import { getFaculties } from "@/services/facultades";
import { cargarLaboratorios } from "@/services/laboratorios";
import { cargarOfertaAcademica } from "@/services/oferta-academica";
import DirectorioCatalogo from "./components/DirectorioCatalogo";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Directorio institucional",
  description:
    "Encuentra programas académicos, facultades, dependencias y laboratorios de la Universidad Distrital Francisco José de Caldas.",
};

export default async function DirectorioPage() {
  const [
    facultades,
    resultadoDependencias,
    resultadoLaboratorios,
    resultadoOferta,
  ] = await Promise.all([
    getFaculties(),
    cargarDependencias(),
    cargarLaboratorios(),
    cargarOfertaAcademica(),
  ]);
  const categoriasNoDisponibles = [
    resultadoDependencias.noDisponible ? "dependencias" : null,
    resultadoLaboratorios.noDisponible ? "laboratorios" : null,
    resultadoOferta.noDisponible ? "oferta académica" : null,
  ].filter((categoria): categoria is string => categoria !== null);

  return (
    <section className={styles.page} aria-label="Directorio institucional">
      <PageHero
        data={{
          title: [{ text: "Directorio", accent: true }],
          imageUrl: "/image/hero.jpeg",
          imageAlt: "Campus de la Universidad Distrital Francisco José de Caldas",
        }}
      />
      <BreadCrumbs variant="onDark" />

      <div className={styles.content}>
        <p className={styles.intro}>
          Explora en un solo lugar los programas académicos, facultades,
          dependencias y laboratorios de la Universidad.
        </p>
        <DirectorioCatalogo
          categoriasNoDisponibles={categoriasNoDisponibles}
          dependencias={resultadoDependencias.dependencias}
          facultades={facultades}
          laboratorios={resultadoLaboratorios.laboratorios}
          programas={resultadoOferta.programas}
        />
      </div>
    </section>
  );
}

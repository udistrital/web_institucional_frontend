import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BreadCrumbs from "@/components/common/bread-crumbs/bread-crumbs";
import UdLogo from "@/components/common/ud-logo";
import { getCurriculoCalidadPage } from "@/services/curriculo-calidad";
import {
  getComiteInstitucionalFiles,
  getComiteInstitucionalTerms,
} from "@/services/comite-institucional-files";
import Filter from "./filter";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Comité institucional | Currículo y calidad",
  description: "Consulta las actas y reuniones del Comité Institucional.",
};

export default async function ComiteInstitucionalPage() {
  const [page, files, terms] = await Promise.all([
    getCurriculoCalidadPage(),
    getComiteInstitucionalFiles(),
    getComiteInstitucionalTerms(),
  ]);

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        {page?.heroImageUrl ? (
          <Image
            alt={page.heroImageAlt}
            className={styles.heroImage}
            fill
            priority
            sizes="100vw"
            src={page.heroImageUrl}
          />
        ) : <div className={styles.heroFallback} aria-hidden="true" />}
        <div className={styles.heroContent}>
          <UdLogo className={styles.logo} />
          <h1 className={styles.heroTitle}>Currículo y calidad</h1>
        </div>
      </header>
      <BreadCrumbs variant="onDark" />

      <div className={styles.backContainer}>
        <Link className={styles.backLink} href="/curriculo-calidad#comite-institucional">
          <span aria-hidden="true">←</span> Regresar a Comité institucional
        </Link>
      </div>

      <Filter files={files} terms={terms} />
    </main>
  );
}

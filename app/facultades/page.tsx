import type { Metadata } from "next";
import styles from "./page.module.css";
import BreadCrumbs from "@/components/common/bread-crumbs/bread-crumbs";
import PageHero from "@/components/common/page-hero";
import { getFaculties } from "@/services/facultades";
import { slugFiltro } from "@/lib/filtros";
import { facultades as rutasFacultades } from "@/navegation/global";
import ListaFacultades from "./components/tarjeta/ListaFacultades";

export const metadata: Metadata = {
  title: "Facultades",
};

/**
 * Icono del encabezado "Encuentra tu facultad". Birrete académico, en el mismo
 * estilo de línea que los iconos de sección de "Sobre Nosotros"
 * (viewBox 24x24, trazo de 2px, sin relleno).
 */
function FacultadesIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  );
}

function getLocalFacultyHref(title: string) {
  const titleSlug = slugFiltro(title);

  return (
    rutasFacultades.find((faculty) => slugFiltro(faculty.nombre) === titleSlug)
      ?.href ?? null
  );
}

export default async function FacultadesPage() {
  const faculties = await getFaculties();

  return (
    <section className={styles.page} aria-label="Facultades">
      <PageHero
        data={{
          title: [{ text: "Facultades", accent: true }],
          imageUrl: "/image/hero.jpeg",
          imageAlt:
            "Campus de la Universidad Distrital Francisco José de Caldas",
        }}
      />

      <BreadCrumbs variant="onDark" />

      <div className={styles.content}>
        <div className={styles.sectionHeading}>
          <div className={styles.sectionHeadingMain}>
            <span className={styles.sectionHeadingIcon} aria-hidden="true">
              <FacultadesIcon />
            </span>
            <div>
              <p className={styles.sectionKicker}>Nuestra comunidad académica</p>
              <h2>Encuentra tu facultad</h2>
            </div>
          </div>
          <p className={styles.resultCount}>
            {faculties.length} {faculties.length === 1 ? "facultad disponible" : "facultades disponibles"}
          </p>
        </div>

        {faculties.length ? (
          <ListaFacultades
            facultades={faculties.map((faculty) => ({
              faculty,
              facultyHref: getLocalFacultyHref(faculty.attributes.title),
            }))}
          />
        ) : (
          <div className={styles.emptyState}>
            <h2>Información no disponible</h2>
            <p>En este momento no pudimos cargar las facultades. Intenta nuevamente más tarde.</p>
          </div>
        )}
      </div>
    </section>
  );
}

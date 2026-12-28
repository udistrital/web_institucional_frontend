import type { Metadata } from "next";
import Image from "next/image";
import BreadCrumbs from "@/components/common/bread-crumbs/bread-crumbs";
import Tarjet from "@/components/common/tarjet/tarjet";
import UdLogo from "@/components/common/ud-logo";
import { getCurriculoCalidadPage } from "@/services/curriculo-calidad";
import {
  getServiciosPorPerfil,
  type PerfilServicio,
} from "@/services/servicios";
import { mainNavigation, type ServiceProfile } from "@/navegation/audience_services";
import styles from "./profile-services-page.module.css";

type ProfileLabel =
  | "Estudiantes"
  | "Educadores"
  | "Administrativos"
  | "Egresados";

/** Relación entre la etiqueta visible del perfil y su llave en Drupal. */
const PERFIL_SERVICIO: Record<ProfileLabel, PerfilServicio> = {
  Estudiantes: "estudiantes",
  Educadores: "educadores",
  Administrativos: "administrativos",
  Egresados: "egresados",
};

type ProfileServicesPageProps = {
  profileLabel: ProfileLabel;
};

export function getProfileMetadata(profileLabel: ProfileLabel): Metadata {
  return {
    title: `Servicios - ${profileLabel}`,
  };
}

export default async function ProfileServicesPage({
  profileLabel,
}: ProfileServicesPageProps) {
  const [profile, curriculoCalidad, serviciosDrupal] = await Promise.all([
    Promise.resolve(
      mainNavigation.find((item) => item.label === profileLabel),
    ),
    getCurriculoCalidadPage(),
    getServiciosPorPerfil(PERFIL_SERVICIO[profileLabel]),
  ]);

  if (!profile) {
    return (
      <section className={styles.page}>
        <section className={styles.emptyState}>
          <h1>Perfil no disponible</h1>
          <p>No encontramos los servicios asociados a este perfil.</p>
        </section>
      </section>
    );
  }

  const services = profile.children ?? [];

  // Servicios adicionales administrados desde Drupal (contenido `servicio`).
  // Se agregan AL FINAL de los servicios existentes, sin reemplazarlos, para no
  // eliminar nada de lo que ya se tiene.
  const drupalServices: ServiceProfile[] = serviciosDrupal.map((servicio) => ({
    label: servicio.nombre,
    href: servicio.enlace || "#",
    image: servicio.imageUrl ?? undefined,
    overviewLabel: servicio.descripcion ?? undefined,
  }));

  const allServices = [...services, ...drupalServices];

  const title = `Servicios para ${profileLabel.toLocaleLowerCase("es")}`;
  const profileName = profileLabel.toLocaleLowerCase("es");
  const heroAlt =
    curriculoCalidad?.heroImageAlt ||
    "Universidad Distrital Francisco José de Caldas";

  return (
    <section className={styles.page}>
      <header className={styles.hero}>
        {curriculoCalidad?.heroImageUrl ? (
          <Image
            alt={heroAlt}
            className={styles.heroImage}
            fill
            priority
            sizes="100vw"
            src={curriculoCalidad.heroImageUrl}
          />
        ) : (
          <div className={styles.heroFallback} aria-hidden="true" />
        )}
        <div className={styles.heroContent}>
          <UdLogo className={styles.logo} />
          <h1 className={styles.heroTitle}>{title}</h1>
        </div>
      </header>

      <BreadCrumbs variant="onDark" />

      <section className={styles.content} aria-labelledby="services-title">
        <div className={styles.heading}>
          <p className={styles.kicker}>Universidad Distrital</p>
          <h1 id="services-title">{title}</h1>
          <p className={styles.description}>
            Consulta los servicios disponibles para {profileName}.
          </p>
        </div>

        {allServices.length > 0 ? (
          <div className={styles.grid}>
            {allServices.map((service) => (
              <Tarjet key={service.href} service={service} />
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <h2>Servicios no disponibles</h2>
            <p>
              En este momento no hay servicios publicados para este perfil.
            </p>
          </div>
        )}
      </section>
    </section>
  );
}

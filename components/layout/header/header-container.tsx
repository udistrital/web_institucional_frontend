import HeaderContainerClient from "./header-container-client";
import {
  mainNavigation,
  type ServiceProfile,
} from "@/navegation/audience_services";
import { getServiciosPorPerfil } from "@/services/servicios";

const PROFILE_SERVICE_KEYS = {
  Aspirantes: "aspirantes",
  Estudiantes: "estudiantes",
  Administrativos: "administrativos",
  Docentes: "docentes",
  Egresados: "egresados",
} as const;

export default async function HeaderContainer() {
  const serviceEntries = await Promise.all(
    Object.entries(PROFILE_SERVICE_KEYS).map(async ([label, perfil]) => {
      const servicios = await getServiciosPorPerfil(perfil);
      return [
        label,
        servicios.map<ServiceProfile>((servicio) => ({
          label: servicio.nombre,
          href: servicio.enlace || "#",
          image: servicio.imageUrl ?? undefined,
          overviewLabel: servicio.descripcion ?? undefined,
        })),
      ] as const;
    }),
  );

  const serviciosPorPerfil = new Map(serviceEntries);
  const profiles = mainNavigation
    .filter((profile) => profile.label.toLowerCase() !== "visitantes")
    .map((profile) => {
      const drupalServices = serviciosPorPerfil.get(profile.label) ?? [];
      if (!drupalServices.length) return profile;

      return {
        ...profile,
        children: [...(profile.children ?? []), ...drupalServices],
      };
    });

  return <HeaderContainerClient profiles={profiles} />;
}

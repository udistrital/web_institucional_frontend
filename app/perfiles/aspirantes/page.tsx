import type { Metadata } from "next";
import Hero from "./components/hero/hero";
import BreadCrumbs from "@/components/common/bread-crumbs/bread-crumbs";
import InfoCard from "./components/InfoCard";
import { TramitesSection } from "./components/tramites";
import Buttomsheet from "./components/buttomSheet/buttomSheet";
import Tarjet from "@/components/common/tarjet/tarjet";
import { getServiciosPorPerfil } from "@/services/servicios";
import type { ServiceProfile } from "@/navegation/audience_services";
import profileStyles from "../components/profile-services-page.module.css";

export const metadata: Metadata = {
  title: "Servicios - Aspirantes",
};

export default async function ServiciosAspirantesPage() {
  // Servicios adicionales administrados desde Drupal (contenido `servicio`).
  const serviciosDrupal = await getServiciosPorPerfil("aspirantes");
  const drupalServices: ServiceProfile[] = serviciosDrupal.map((servicio) => ({
    label: servicio.nombre,
    href: servicio.enlace || "#",
    image: servicio.imageUrl ?? undefined,
    overviewLabel: servicio.descripcion ?? undefined,
  }));
  return (
    <main>
      <Hero
        title="Aspirantes"
        subtitle="Conoce los procesos para aspirantes a la UD"
        backGroundImage="/image/image-aspirantes/primer ingreso.jpg"
        height="medium"
        alignment="right"
        primaryButton={{
          text: "Primer ingreso",
          href: "#tramites",
        }}
        secundaryButton={{
          text: "Resultados de admisiones",
        }}
      />
      <BreadCrumbs />
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-wide text-[#1a1a1a]">
          Conoce nuestros programas
        </h2>
        <div className="relative hidden sm:block h-px flex-1 ml-6 bg-gray-200">
          <span className="absolute left-0 top-0 h-0.5 w-12 -translate-y-1/4 bg-[#fdb400]" />
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 max-w-7xl mx-auto gap-6 px-6 py-8 items-stretch">
        <InfoCard
          iconSrc="/logotipos-ud/UD-red-white.svg"
          title="Programas de pregrado"
          subtitle="Oferta, requisitos y perfiles de egreso."
          buttonText="Ver ofertas de pregrado"
          buttonHref="/oferta-academica?nivel=pregrado"
        />
        <InfoCard
          iconSrc="/logotipos-ud/UD-black-white.svg"
          title="Programas de posgrado"
          subtitle="Especializaciones, maestrías y doctorados."
          buttonText="Ver ofertas de posgrado"
          buttonHref="/oferta-academica?nivel=posgrado"
        />
      </div>
      <TramitesSection />
      <div className="grid items-center py-8 max-w-7xl mx-auto">
        <InfoCard
          iconSrc="/image/image-aspirantes/graduacion oportuna.jpg"
          iconAlt="Graduación oportuna"
          title="Graduacion oportuna"
          subtitle="Conoce esta alternativa y termina tus estudios!"
          buttonText="Conocer mas"
          buttonHref="/programas/pregrado"
          variant="image"
        />
      </div>
      <section className="max-w-7xl mx-auto px-6 pb-12">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-wide text-[#1a1a1a] mb-4">
          Enlaces de interés
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 w-full">
          <Buttomsheet link="#" Style="red" variant="big" className="w-full">
            Preguntas frecuentes
          </Buttomsheet>
          <Buttomsheet link="#" Style="red" variant="big" className="w-full">
            Cupos especiales
          </Buttomsheet>
          <Buttomsheet link="#" Style="red" variant="big" className="w-full">
            Inhabilidades
          </Buttomsheet>
        </div>
      </section>

      {drupalServices.length > 0 ? (
        <section
          className="max-w-7xl mx-auto px-6 pb-12"
          aria-labelledby="servicios-drupal-title"
        >
          <h2
            id="servicios-drupal-title"
            className="text-xl sm:text-2xl font-semibold tracking-wide text-[#1a1a1a] mb-4"
          >
            Servicios
          </h2>
          <div className={profileStyles.grid}>
            {drupalServices.map((service) => (
              <Tarjet key={service.href} service={service} />
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}

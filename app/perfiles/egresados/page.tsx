import type { Metadata } from "next";
import ProfileServicesPage, {
  getProfileMetadata,
} from "../components/profile-services-page";

export const metadata: Metadata = getProfileMetadata("Egresados");

export default function ServiciosEgresadosPage() {
  return <ProfileServicesPage profileLabel="Egresados" />;
}

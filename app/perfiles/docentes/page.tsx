import type { Metadata } from "next";
import ProfileServicesPage, {
  getProfileMetadata,
} from "../components/profile-services-page";

export const metadata: Metadata = getProfileMetadata("Docentes");

export default function ServiciosDocentesPage() {
  return <ProfileServicesPage profileLabel="Docentes" />;
}

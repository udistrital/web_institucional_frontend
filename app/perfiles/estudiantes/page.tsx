import type { Metadata } from "next";
import ProfileServicesPage, {
  getProfileMetadata,
} from "../components/profile-services-page";

export const metadata: Metadata = getProfileMetadata("Estudiantes");

export default function ServiciosEstudiantesPage() {
  return <ProfileServicesPage profileLabel="Estudiantes" />;
}

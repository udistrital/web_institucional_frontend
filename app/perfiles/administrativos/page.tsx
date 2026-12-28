import type { Metadata } from "next";
import ProfileServicesPage, {
  getProfileMetadata,
} from "../components/profile-services-page";

export const metadata: Metadata = getProfileMetadata("Administrativos");

export default function ServiciosAdministrativosPage() {
  return <ProfileServicesPage profileLabel="Administrativos" />;
}

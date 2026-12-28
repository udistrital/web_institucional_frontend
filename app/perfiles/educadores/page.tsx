import type { Metadata } from "next";
import ProfileServicesPage, {
  getProfileMetadata,
} from "../components/profile-services-page";

export const metadata: Metadata = getProfileMetadata("Educadores");

export default function ServiciosEducadoresPage() {
  return <ProfileServicesPage profileLabel="Educadores" />;
}

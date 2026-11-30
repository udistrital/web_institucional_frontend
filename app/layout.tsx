import type { Metadata } from "next";
import { Lato, Montserrat } from "next/font/google";
import ScrollToTop from "@/components/layout/scroll-to-top/scroll-to-top";
import ContactWidget from "@/components/layout/contact-widget/contact-widget";
import AccessibilityToolbar from "@/components/layout/accessibility-toolbar/accessibility-toolbar";
import Footer from "@/components/layout/footer/footer";
import FooterReveal from "@/components/layout/footer/footer-reveal";
import HeaderContainer from "@/components/layout/header/header-container";
import "./globals.css";

// Montserrat es fuente variable: un solo archivo cubre todo el eje de peso
// (400–800), lo que permite usar extrabold (h1) sin descargar pesos sueltos.
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Universidad Distrital Francisco Jose de Caldas",
    template: "%s | Universidad Distrital",
  },
  description: "Portal institucional de la Universidad Distrital Francisco Jose de Caldas.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${montserrat.variable} ${lato.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <FooterReveal footer={<Footer />}>
          <HeaderContainer />
          <main>{children}</main>
        </FooterReveal>
        <ContactWidget />
        <ScrollToTop />
        <AccessibilityToolbar />
      </body>
    </html>
  );
}

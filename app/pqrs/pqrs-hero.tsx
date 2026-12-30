import Image from "next/image";
import styles from "./pqrs-hero.module.css";

type PqrsHeroProps = {
  /**
   * Cuando la página ya posee un `<h1>` propio (p. ej. el título individual de
   * un boletín), usar `false` para evitar múltiples `<h1>` en el documento.
   */
  asHeading?: boolean;
};

export default function PqrsHero({ asHeading = true }: PqrsHeroProps) {
  const LogoWrapper = asHeading ? "h1" : "div";

  return (
    <header className={styles.hero}>
      <Image
        alt="Campus de la Universidad Distrital Francisco José de Caldas"
        className={styles.heroBackground}
        fill
        priority
        sizes="100vw"
        src="/image/hero.jpeg"
      />
      <div className={styles.heroContent}>
        <LogoWrapper className={styles.heroLogoHeading}>
          <Image
            alt="Unidad de Quejas, Reclamos y Atención al Ciudadano"
            className={styles.heroLogo}
            height={374}
            priority
            src="/logotipos-ud/unidad-pqrs-negativo.png"
            width={2141}
          />
        </LogoWrapper>
      </div>
    </header>
  );
}

import { ContactIcon } from "./icons";
import styles from "./pqrs-contact-footer.module.css";

const PRESENTIAL_SCHEDULES = [
  {
    sede: "Sede Biblioteca Central Aduanilla de Paiba",
    days: "Lunes a viernes",
    hours: "8:00 a.m. a 12:00 m. y de 1:00 p.m. a 4:00 p.m.",
  },
  {
    sede: "Sede Bosa Porvenir",
    days: "Lunes, miércoles, jueves y viernes",
    hours: "8:00 a.m. a 12:00 m. y de 1:00 p.m. a 4:00 p.m.",
  },
  {
    sede: "Sede Tecnológica",
    days: "Lunes a viernes",
    hours: "8:00 a.m. a 12:00 m. y de 1:00 p.m. a 4:00 p.m.",
  },
  {
    sede: "Sede Ingeniería",
    days: "Lunes a viernes",
    hours: "8:00 a.m. a 12:00 m. y de 1:00 p.m. a 4:00 p.m.",
  },
  {
    sede: "Sede Macarena",
    days: "Lunes y miércoles",
    hours: "8:00 a.m. a 12:00 m. y de 1:00 p.m. a 4:00 p.m.",
  },
  {
    sede: "Sede Facultad de Artes",
    days: "Martes y jueves",
    hours: "8:00 a.m. a 12:00 m. y de 1:00 p.m. a 4:00 p.m.",
  },
  {
    sede: "Sede Vivero",
    days: "Martes",
    hours: "8:00 a.m. a 12:00 m. y de 1:00 p.m. a 4:00 p.m.",
  },
] as const;

export default function PqrsContactFooter() {
  return (
    <section
      className={styles.contactSection}
      aria-labelledby="pqrs-contact-title"
    >
      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.headingIcon} aria-hidden="true">
            <ContactIcon id="phone" />
          </span>
          <div>
            <p className={styles.kicker}>Canales directos</p>
            <h2 className={styles.title} id="pqrs-contact-title">
              Contacto y horarios de atención
            </h2>
          </div>
        </div>

        <div className={styles.grid}>
          <div className={styles.infoCard}>
            <h3 className={styles.blockTitle}>Información de la Unidad</h3>
            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <span className={styles.itemIcon} aria-hidden="true">
                  <ContactIcon id="person" />
                </span>
                <div>
                  <span className={styles.itemLabel}>Responsable</span>
                  <p className={styles.itemValue}>
                    Guillermo Eduardo Alfonso Gutiérrez
                  </p>
                </div>
              </li>

              <li className={styles.contactItem}>
                <span className={styles.itemIcon} aria-hidden="true">
                  <ContactIcon id="location" />
                </span>
                <div>
                  <span className={styles.itemLabel}>
                    Dirección y código postal
                  </span>
                  <p className={styles.itemValue}>
                    Calle 13 # 31 - 75 - Aduanilla de Paiba
                  </p>
                  <p className={styles.itemSubvalue}>
                    Código postal: 111611 - 111611537
                  </p>
                </div>
              </li>

              <li className={styles.contactItem}>
                <span className={styles.itemIcon} aria-hidden="true">
                  <ContactIcon id="mail" />
                </span>
                <div>
                  <span className={styles.itemLabel}>Correo electrónico</span>
                  <p className={styles.itemValue}>
                    <a
                      className={styles.mailLink}
                      href="mailto:reclamos@udistrital.edu.co"
                    >
                      reclamos@udistrital.edu.co
                    </a>
                  </p>
                </div>
              </li>

              <li className={styles.contactItem}>
                <span className={styles.itemIcon} aria-hidden="true">
                  <ContactIcon id="phone" />
                </span>
                <div>
                  <span className={styles.itemLabel}>Atención telefónica</span>
                  <p className={styles.itemValue}>
                    PBX: <strong>601 323 9300</strong> Ext: <strong>1421</strong>
                  </p>
                  <p className={styles.itemSubvalue}>
                    Teléfono directo: <strong>601 323 8340</strong>
                  </p>
                </div>
              </li>

              <li className={styles.contactItem}>
                <span className={styles.itemIcon} aria-hidden="true">
                  <ContactIcon id="chat" />
                </span>
                <div>
                  <span className={styles.itemLabel}>Chat Institucional</span>
                  <p className={styles.itemValue}>
                    Ubicado en la página principal de la web institucional, al
                    costado inferior derecho.
                  </p>
                  <p className={styles.itemSubvalue}>
                    Horario: lunes a viernes de 8:00 a.m. a 5:00 p.m. (jornada
                    continua).
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <div className={styles.scheduleCard}>
            <div className={styles.scheduleHeader}>
              <span className={styles.itemIcon} aria-hidden="true">
                <ContactIcon id="clock" />
              </span>
              <div>
                <h3 className={styles.blockTitle}>
                  Atención presencial por sede
                </h3>
                <p className={styles.scheduleSubtitle}>
                  Puntos habilitados para orientación y recepción de solicitudes
                </p>
              </div>
            </div>

            <ul className={styles.scheduleGrid}>
              {PRESENTIAL_SCHEDULES.map((item) => (
                <li className={styles.scheduleItem} key={item.sede}>
                  <h4 className={styles.sedeName}>{item.sede}</h4>
                  <span className={styles.sedeDays}>{item.days}</span>
                  <p className={styles.sedeHours}>{item.hours}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

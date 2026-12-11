import styles from "../page.module.css";

type OpcionFiltro = { valor: string; etiqueta: string };
type SimboloFiltro = "filtros" | "sede" | "area" | "buscar" | "limpiar";

function IconoFiltro({ nombre }: { nombre: SimboloFiltro }) {
  const iconos = {
    filtros: (
      <>
        <line x1="4" x2="20" y1="6" y2="6" />
        <line x1="7" x2="17" y1="12" y2="12" />
        <line x1="10" x2="14" y1="18" y2="18" />
      </>
    ),
    sede: (
      <>
        <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    area: (
      <>
        <path d="M2 7 12 3l10 4-10 4Z" />
        <path d="M6 10v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
        <path d="M22 7v6" />
      </>
    ),
    buscar: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    limpiar: (
      <>
        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className={styles.filterIcon}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {iconos[nombre]}
    </svg>
  );
}

type FiltrosLaboratoriosProps = {
  sede: string;
  area: string;
  busqueda: string;
  sedes: OpcionFiltro[];
  areas: OpcionFiltro[];
  onSedeChange: (valor: string) => void;
  onAreaChange: (valor: string) => void;
  onBusquedaChange: (valor: string) => void;
  onLimpiar: () => void;
};

export default function FiltrosLaboratorios({
  sede,
  area,
  busqueda,
  sedes,
  areas,
  onSedeChange,
  onAreaChange,
  onBusquedaChange,
  onLimpiar,
}: FiltrosLaboratoriosProps) {
  const hayFiltros = Boolean(sede || area || busqueda);

  return (
    <section aria-labelledby="filtros-laboratorios-title" className={styles.filters}>
      <div className={styles.filtersHeading}>
        <div className={styles.filtersTitleGroup}>
          <span className={styles.filtersTitleIcon}>
            <IconoFiltro nombre="filtros" />
          </span>
          <div>
            <p className={styles.sectionKicker}>Laboratorios y dependencias</p>
            <h1 id="filtros-laboratorios-title">Filtra la búsqueda</h1>
          </div>
        </div>
        {/* `suppressHydrationWarning`: el navegador puede restaurar el valor de
            los campos al recargar y dejar el botón habilitado antes de que
            React hidrate; el estado se reconcilia en el primer render del
            cliente sin afectar la interacción. */}
        <button
          className={styles.clearFilters}
          disabled={!hayFiltros}
          onClick={onLimpiar}
          suppressHydrationWarning
          type="button"
        >
          <IconoFiltro nombre="limpiar" />
          Limpiar filtros
        </button>
      </div>

      <div className={styles.filtersGrid}>
        <label className={styles.filterField}>
          <span className={styles.filterLabel}>
            <IconoFiltro nombre="sede" />
            Sede
          </span>
          <select
            autoComplete="off"
            onChange={(event) => onSedeChange(event.target.value)}
            value={sede}
          >
            <option value="">Todas las sedes</option>
            {sedes.map((opcion) => (
              <option key={opcion.valor} value={opcion.valor}>
                {opcion.etiqueta}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.filterField}>
          <span className={styles.filterLabel}>
            <IconoFiltro nombre="area" />
            Área de conocimiento
          </span>
          <select
            autoComplete="off"
            onChange={(event) => onAreaChange(event.target.value)}
            value={area}
          >
            <option value="">Todas las áreas</option>
            {areas.map((opcion) => (
              <option key={opcion.valor} value={opcion.valor}>
                {opcion.etiqueta}
              </option>
            ))}
          </select>
        </label>

        <label className={`${styles.filterField} ${styles.searchField}`}>
          <span className={styles.filterLabel}>Buscar laboratorio</span>
          <span className={styles.searchInputWrap}>
            <IconoFiltro nombre="buscar" />
            <input
              autoComplete="off"
              onChange={(event) => onBusquedaChange(event.target.value)}
              placeholder="Nombre, responsable o dirección"
              type="search"
              value={busqueda}
            />
          </span>
        </label>
      </div>
    </section>
  );
}

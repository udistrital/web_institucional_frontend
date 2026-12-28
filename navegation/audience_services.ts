/**
 * Ícono representativo del perfil. Se usa en la tarjeta de acceso por rol
 * (medallón sobre la imagen). Cada valor mapea a un SVG inline en
 * components/common/tarjet/profile-icons.tsx.
 */
export type ProfileIcon =
  | "aspirantes"
  | "estudiantes"
  | "docentes"
  | "administrativos"
  | "egresados"
  | "visitantes"

export type ServiceProfile = {
  label: string
  href: string
  image?: string
  overviewLabel?: string
  icon?: ProfileIcon
  layout?: "rows" | "columns"
  children?: ServiceProfile[]
}
export const mainNavigation: ServiceProfile[] = [
  {
    label: "Aspirantes",
    href: "/perfiles/aspirantes",
    image: "/image/soy aspirante.jpg",
    overviewLabel: "Proceso para aspirantes",
    icon: "aspirantes",
    layout: "rows",
    children: [
      { label: "primer ingreso", href: "/perfiles/aspirantes/primer-ingreso", image: "/image/image-aspirantes/primer-ingreso-ficha.jpg", overviewLabel: "Inscribite por primera vez a un programa de pregrado de nuestra auniversidad" },
      { label: "resultado admisiones", href: "/perfiles/aspirantes/resultado-admisiones", image: "/image/image-aspirantes/resultado admisiones.jpg", overviewLabel:"Conoce si fuiste adminitido en la UD" },
      { label: "Reingreso", href: "/perfiles/aspirantes/reingreso", image: "/image/image-aspirantes/reingreso.jpg", overviewLabel:"Vuelve a la Distri, retoma tus estudios ahora!" },
      { label: "Tranferencias", href: "/perfiles/aspirantes/transferencias", image: "/image/image-aspirantes/tranferencias.jpg", overviewLabel:"Si eres graduado de Ingeniería en Distribución y Redes Eléctricas, graduado, egresado o estudiante activo de Ingeniería en Telecomunicaciones, Ingeniería en Control y Automatización, Ingeniería Mecánica o Ingeniería de Producción, consulta esta opción." },
      { label: "Doble titulacion", href: "/perfiles/aspirantes/doble-titulacion", image: "/image/image-aspirantes/doble titulacion.jpg" , overviewLabel:""},
      { label: "Doble programa", href: "/perfiles/aspirantes/doble-programa", image: "/image/image-aspirantes/doble programa.jpg", overviewLabel:"" },
      { label: "Graduacion oportuna", href: "/perfiles/aspirantes/graduacion-oportuna", image: "/image/image-aspirantes/graduacion oportuna.jpg" , overviewLabel:""},
    ],
  },
  {
    label: "Estudiantes",
    href: "/perfiles/estudiantes",
    image: "/image/soy estudiante.jpeg",
    overviewLabel: "Servicios para estudiantes",
    icon: "estudiantes",
    layout: "columns",
    children: [
      { label: "Sistema de gestion academica", href: "/perfiles/estudiantes/sga" },
      { label: "Salud", href: "/perfiles/estudiantes/salud"},
      { label: "Apoyo alimentario", href: "/perfiles/estudiantes/museos" },
      { label: "Comite institucional de curriculo", href: "/perfiles/estudiantes/apoyo-alimentario"},
      { label: "Deportes", href: "/perfiles/estudiantes/bienestar" },
      { label: "Mesa de dialogo", href: "/perfiles/estudiantes/mesa-de-dialogo" },
      { label: "Distrinautas", href: "/perfiles/estudiantes/distrinautas" },
      { label: "Reliquidacion de matricula", href: "/perfiles/estudiantes/reliquidacion-de-matricula" }
    ],
  },
  {
    label: "Docentes",
    href: "/perfiles/docentes",
    image: "/image/soy docente.jpeg",
    overviewLabel: "Servicios para docentes",
    icon: "docentes",
    layout: "columns",
    children: [
      { label: "Movilidad academica", href: "/perfiles/docentes/mobilidad-academica" },
      { label: "Sistema de gestion academica-Acceso docente y administrativos", href: "/perfiles/docentes/sga-admin" },
      { label: "sistema integrado de gestion", href: "/perfiles/docentes/SIGUD" },
      { label: "Sistema de investigacopn SICIUD", href: "/perfiles/docentes/SICIUD" },
      { label: "Aulas virtuales posgrado", href: "/perfiles/docentes/aulas-virtuales-posgrado" },
      { label: "Aulas virtuales pregrado", href: "/perfiles/docentes/aulas-virtuales-pregrado" },
      { label: "Encuestas", href: "/perfiles/docentes/encuestas" },
      { label: "Microsoft", href: "/perfiles/docentes/microsoft" },
      { label: "Catalogo en linea", href: "/perfiles/docentes/catalogo-en-linea" },
      { label: "Grupos de investigacion", href: "/perfiles/docentes/grupos-de-investigacion" },
      { label: "correo institucional", href: "/perfiles/docentes/correo-institucional" },
      { label: "Revistas cientificas", href: "/perfiles/docentes/revistas-cientificas" },
      { label: "instelgencia institucional (BIS)", href: "/perfiles/docentes/BIS" },
      { label: "Biblioteca digital", href: "/perfiles/docentes/b-digital" },
      { label: "Laboratorios", href: "/perfiles/docentes/laboratorios" },
      { label: "Antivirus", href: "/perfiles/docentes/antivirus" },
      { label: "Servicio de descubrimiento", href: "/perfiles/docentes/servicio-de-descubrimiento" },
      { label: "Campus virtual", href: "/perfiles/docentes/campus-virtual" },
      { label: "Sermillero de investigacion", href: "/perfiles/docentes/sermillero-de-investigacion" },
      { label: "Sistema de conceptos legales", href: "/perfiles/docentes/sistema-de-conceptos-legales" }
    ],
  },
  {
    label: "Administrativos",
    href: "/perfiles/administrativos",
    image: "/image/soy funcionario.jpeg",
    overviewLabel: "Servicios para funcionarios",
    icon: "administrativos",
    layout: "columns",
    children: [
      { label: "Aplicativo para cumplidos CPS GAIA", href: "/perfiles/administrativos/gaia" },
      { label: "Sistema de informacion ICARO", href: "/perfiles/administrativos/icaro" },
      { label: "Escritorio virtual", href: "/perfiles/administrativos/escritorio-virtual" },
      { label: "Sistema de bibliotecas", href: "/perfiles/administrativos/sistema-de-bibliotecas" },
      { label: "Hora legal colombia", href: "/perfiles/administrativos/hora-legal-colombia" },
      { label: "Reforma UD", href: "/perfiles/administrativos/reforma-ud" },
      { label: "Sistema de gestión ambiental", href: "/perfiles/administrativos/gestion-ambiental" },
      { label: "Sistema Agora", href: "/perfiles/administrativos/sistema-agora" },
      { label: "Aulas vrituales - Planestic UD", href: "/perfiles/administrativos/aulas-virtuales-planestic-ud" },
      { label: "Subsistema de gestion de la seguridad y salud en el trabajo", href: "/perfiles/administrativos/sub-sistema-seguridadysalud" },
      { label: "Asamblea universitaria", href: "/perfiles/administrativos/asamblea-universitaria" },
      { label: "Subsisteam de responsabilidad social", href: "/perfiles/administrativos/subsistema-responsabilidad-social" },
    ],
  },
  {
    label: "Egresados",
    href: "/perfiles/egresados",
    image: "/image/soy egresado.jpeg",
    overviewLabel: "Servicios para egresados",
    icon: "egresados",
    layout: "rows",
    children: [
      { label: "Sistema de gestion academica (SGA) - Egresados", href: "/perfiles/egresados/sga" },
      { label: "Inteligencia institucional", href: "/perfiles/egresados/inteligencia-institucional" },
      { label: "Acciones judiciales", href: "/perfiles/egresados/acciones-judiciales" },
    ],
  },
    {
    label: "Visitantes",
    href: "/perfiles/visitantes",
    image: "/image/soy visitante.jpg",
    overviewLabel: "Proceso para visitantes",
    icon: "visitantes",
    layout: "rows",
    children: [
      { label: "Cursos de extension", href: "/perfiles/egresados/cursos-extension" },
      { label: "Cursos de idiomas", href: "/perfiles/egresados/cursos-idiomas" },
      { label: "Editorial UD", href: "/perfiles/egresados/editorial-ud" },
      { label: "Sistema de notificaciones", href: "/perfiles/egresados/sistema-de-notificaciones" },
      { label: "Tramites y procedimientos", href: "/perfiles/egresados/tramites-procedimientos" },
      { label: "Transparencia e informacion publica", href: "/perfiles/egresados/transparencia-publica" },
      { label: "La UD FM", href: "/perfiles/egresados/emisora" },
      { label: "Videos institucionales", href: "/perfiles/egresados/videos-institucionales" },
      { label: "Propcesos contractuales", href: "/perfiles/egresados/procesos-contractuales" },
      { label: "Tienda UD", href: "/perfiles/egresados/tienda-ud" },
      { label: "Bogota te escucha", href: "/perfiles/egresados/bogota-te-escucha" },
      { label: "Sistema de informacion de la secretaria general", href: "/perfiles/egresados/sisgral" },
      { label: "Notificaciones Judiciales", href: "/perfiles/egresados/notificaciones-judiciales" },
      { label: "Participacion Ciudadana", href: "/perfiles/egresados/participacion-ciudadana" },
    ],
  }
]

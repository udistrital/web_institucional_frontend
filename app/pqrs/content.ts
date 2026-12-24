import { ANONYMOUS_RESPONSES, type AnonymousResponse } from "./respuestas-anonimos";

export type SectionId =
  | "inicio"
  | "sobre-nosotros"
  | "atencion-ciudadano-pqrs"
  | "tramites-servicios"
  | "procesos-sigud";

export type SectionLink = {
  id: SectionId;
  label: string;
};

export const SECTIONS: SectionLink[] = [
  { id: "inicio", label: "Inicio" },
  { id: "sobre-nosotros", label: "Sobre nosotros" },
  { id: "atencion-ciudadano-pqrs", label: "Atención al ciudadano - PQRS" },
  { id: "tramites-servicios", label: "Trámites y servicios" },
  { id: "procesos-sigud", label: "Procesos SIGUD" },
];

export const TRAMITES_SERVICIOS = {
  procedures: [
    "Aplazamiento del semestre",
    "Carnetización",
    "Certificado de notas",
    "Certificados y constancias de estudios",
    "Inscripción de aspirantes a programas de pregrados",
    "Matrícula de aspirantes admitidos a programas de pregrado",
    "Préstamo bibliotecario",
    "Reingreso a un programa académico",
    "Renovación de matrícula de estudiantes",
    "Transferencia de estudiantes de pregrado",
    "Cancelación de la matrícula académica",
    "Matrícula cursos de idiomas",
    "Registro de asignaturas",
    "Certificado de paz y salvo",
    "Fraccionamiento de matrícula",
    "Movilidad Académica",
    "Matrícula aspirantes admitidos a programas de posgrado",
    "Inscripción aspirantes a programas de posgrados",
    "Devolución y/o compensación de pagos en exceso y pagos de lo no debido por conceptos tributarios",
    "Cursos intersemestrales",
    "Grado de pregrado y posgrado",
  ],
  directoryLinks: [
    {
      label: "Trámites y servicios ofrecidos por la Universidad Distrital",
      url: "https://bogota.gov.co/servicios/entidad/universidad-distrital-francisco-jose-de-caldas",
    },
    {
      label: "Sistema Único de Información de Trámites (SUIT)",
      url: "https://www.funcionpublica.gov.co/web/suit/buscadortramites?_com_liferay_iframe_web_portlet_IFramePortlet_INSTANCE_MLkB2d7OVwPr_iframe_query=universidad+distrital&x=0&y=0&p_p_id=com_liferay_iframe_web_portlet_IFramePortlet_INSTANCE_MLkB2d7OVwPr&_com_liferay_iframe_web_portlet_IFramePortlet_INSTANCE_MLkB2d7OVwPr_iframe_find=FindNext",
    },
  ],
} as const;

export type Principle = {
  name: string;
  description: string;
  icon:
    | "citizenship"
    | "respect"
    | "transparency"
    | "participation"
    | "equity"
    | "diversity"
    | "identity"
    | "solidarity"
    | "rights"
    | "perdurability"
    | "co-responsibility"
    | "territoriality"
    | "preferential-attention"
    | "universality"
    | "coordination"
    | "coverage"
    | "accessibility"
    | "inclusion"
    | "innovation"
    | "opportunity"
    | "celerity"
    | "economy"
    | "efficacy"
    | "impartiality"
    | "morality"
    | "publicity"
    | "contradiction"
    | "good-faith"
    | "responsibility";
};

export type TeamMember = {
  name: string;
  role: string;
  salaryGroup?: string;
  location?: string;
  email: string;
  phone: string;
};

export type ProseParagraph =
  | string
  | {
      before: string;
      link: { label: string; url: string };
      after: string;
    };

export type SubsectionContent =
  | {
      type: "participation";
    }
  | {
      type: "prose";
      paragraphs: ProseParagraph[];
      image?: { src: string; alt: string };
      links?: { label: string; url: string }[];
    }
  | {
      type: "functions";
      intro: string;
      items: { text: string; details?: string[] }[];
    }
  | {
      type: "principles";
      intro: string;
      items: Principle[];
    }
  | {
      type: "documents";
      documents: { label: string; url: string; updatedAt: string }[];
    }
  | {
      type: "document-library";
      title: string;
      image: { src: string; alt: string };
      documents: { label: string; url: string }[];
    }
  | {
      type: "service-points";
    }
  | {
      type: "telephone-service-points";
    }
  | {
      type: "suggestion-boxes";
      image: { src: string; alt: string };
      locations: {
        id: string;
        name: string;
        address: string;
        location: string;
      }[];
    }
  | {
      type: "petition-guide";
      description: string;
      filing: { description: string; url: string };
      responseTerms: { category: string; days: number }[];
      followUp: { description: string; url: string };
    }
  | {
      type: "step-guide";
      steps: {
        title: string;
        description: string;
        link?: { label: string; url: string };
      }[];
    }
  | {
      type: "petition-typology";
      items: { name: string; description: string }[];
    }
  | {
      type: "other-petition-channels";
      virtual: {
        systemUrl: string;
        email: string;
      };
      telephone: {
        pbx: string;
        extensions: string[];
      };
      inPerson: { location: string; address: string }[];
      suggestionNote: string;
    }
  | {
      type: "documentation";
      introduction: string;
      documents: {
        label: string;
        url: string;
        kind: "pdf" | "enlace";
      }[];
    }
  | {
      type: "faqs";
    }
  | {
      type: "anonymous-responses";
      records: readonly AnonymousResponse[];
    }
  | {
      type: "report-library";
    }
  | {
      type: "fair-events";
    }
  | {
      type: "team";
      members: TeamMember[];
    };

export type Subsection = {
  id: string;
  label: string;
  content: SubsectionContent;
};

export const SOBRE_NOSOTROS: Subsection[] = [
  {
    id: "quienes-somos",
    label: "Quiénes somos",
    content: {
      type: "prose",
      image: {
        src: "https://reclamos.udistrital.edu.co/sites/reclamos/files/2023-06/Programa%20Quejas%20y%20Reclamos.jpg",
        alt: "Imagen decorativa: ¿Quiénes somos?",
      },
      paragraphs: [
        "La Universidad Distrital, mediante Acuerdo 011 de 1995 del Consejo Superior Universitario, creó la Oficina de Quejas y Reclamos.",
        {
          before:
            "Dado el desarrollo del tema y la emisión de la directiva 008 de 2001 de la Alcaldía Mayor, en donde se especifican objetivos y políticas a nivel Distrital sobre atención ciudadana, el Consejo Superior decidió emitir el ",
          link: {
            label: "Acuerdo 05 de julio 19 de 2002",
            url: "https://sgral.udistrital.edu.co/xdata/sisgral.php?qry=on&id_doc=1072",
          },
          after:
            ", mediante el cual se modifica el nombre de la dependencia que, en adelante, se denominará Oficina de Quejas, Reclamos y Atención al Ciudadano, se aclaran funciones y se le designa como oficina coordinadora del convenio interinstitucional 134 de 2002, celebrado con la Alcaldía Mayor de Bogotá, en el que la Universidad se compromete a mantener actualizada la información relativa a servicios ofrecidos, en Red Capital, ahora denominada Guía de Trámites y Servicios del Distrito y atender las directrices que sean impartidas respecto al tema de Servicio al Ciudadano.",
        },
        "Mediante Resolución Reglamentaria 016 del 9 de febrero de 2004, la Rectoría decidió designar a la jefatura de la Oficina de Quejas, Reclamos y Atención al Ciudadano, representante de la entidad, en el acuerdo interinstitucional 403 del 30 de diciembre de 2003, mediante el cual la Universidad Distrital Francisco José de Caldas se compromete a dotar un puesto de atención ciudadana.",
        "Mediante la Resolución No. 204 del 30 de agosto de 2021, la Rectoría adopta el Reglamento Interno de Atención al Ciudadano ante la Universidad Distrital Francisco José de Caldas y deroga la Resolución No. 551 de 2012 y se dictan otras disposiciones.",
        "Por lo anterior, la oficina debe sujetar su actuación a lo contemplado en la Ley 190 de 1995, el Código de Procedimiento Administrativo y de lo Contencioso Administrativo, Ley 1474 de 2011, Acuerdos 011 de 1995 y 05 de 2002, del Consejo Superior y resoluciones 309 de 2010 y 016 de 2004, emitidas por la Rectoría.",
      ],
      links: [
        {
          label: "Acuerdo 05 de julio 19 de 2002",
          url: "https://sgral.udistrital.edu.co/xdata/sisgral.php?qry=on&id_doc=1072",
        },
      ],
    },
  },
  {
    id: "mision",
    label: "Misión",
    content: {
      type: "prose",
      image: {
        src: "https://reclamos.udistrital.edu.co/sites/reclamos/files/2022-04/convocatoria.jpg",
        alt: "Imagen decorativa: Misión",
      },
      paragraphs: [
        "Garantizar a la ciudadanía en términos de amabilidad, confiabilidad, dignidad, efectividad y oportunidad, la respuesta de las acciones ciudadanas que sean puestas en conocimiento de esta oficina y de esta forma lograr el mejoramiento de la gestión de la Universidad de cara a la ciudadanía, así como también brindar un servicio de calidad a la comunidad.",
      ],
    },
  },
  {
    id: "funciones",
    label: "Funciones",
    content: {
      type: "functions",
      intro:
        "Son funciones de la Unidad de Quejas, Reclamos y Atención al Ciudadano, conforme en el artículo 36 de la Resolución de Rectoría número 204 del 30 de agosto del 2021, las siguientes:",
      items: [
        {
          text: "Recibir, radicar, recepcionar y dar trámite a las acciones ciudadanas que sean puestas a su consideración, adoptando las medidas necesarias para brindar una respuesta clara, oportuna y de fondo al ciudadano.",
        },
        {
          text: "Centralizar la información y trámite de las acciones ciudadanas dirigidas a la institución.",
        },
        {
          text: "En el caso de que se estime necesario, adelantar las averiguaciones necesarias para determinar la veracidad de las acciones ciudadanas puestas en consideración de la entidad.",
        },
        {
          text: "Ser centro de información de los ciudadanos sobre los siguientes temas de la entidad:",
          details: [
            "Organización de la entidad.",
            "Funciones misionales de la institución.",
            "Funciones, procesos y procedimientos, según los correspondientes manuales.",
            "Normatividad de la entidad.",
            "Mecanismos de participación ciudadana.",
          ],
        },
        {
          text: "Responder los requerimientos de los ciudadanos relacionados con la prestación del servicio que sean presentados a través de cualquier medio dispuesto para el efecto.",
        },
        {
          text: "Presentar informes trimestrales a la Rectoría sobre las acciones ciudadanas tramitadas durante el periodo, los servicios sobre los cuales se presentó el mayor número de reclamos, así como las recomendaciones especialmente sugeridas, con el objeto de mejorar el servicio prestado por la entidad, la adecuada utilización de los recursos disponibles y hacer más participativa la gestión pública.",
        },
        {
          text: "Remitir el asunto a las autoridades competentes para adoptar la decisión o adelantar la correspondiente averiguación administrativa o penal, cuando de las indagaciones se desprenda la comisión de una falta o un delito.",
        },
      ],
    },
  },
  {
    id: "principios",
    label: "Principios",
    content: {
      type: "principles",
      intro:
        "Teniendo en cuenta los principios establecidos en la Constitución Política, el Código de Procedimiento Administrativo y de lo Contencioso Administrativo, el Decreto Distrital 197 de 2014 y los citados en la Resolución No. 204 de 2021 de la Rectoría, la Unidad de Quejas, Reclamos y Atención al Ciudadano se enmarca dentro de estos principios para el desarrollo de sus funciones y las actividades de sus servidores públicos.",
      items: [
        {
          name: "La ciudadanía como razón de ser de la Administración Pública",
          icon: "citizenship",
          description:
            "Es el reconocimiento explícito de los ciudadanos y las ciudadanas, como eje y razón de ser de la Administración Pública en el desarrollo de su gestión. Como principio rector de la Política Pública, no habrá función pública ni hechos, operaciones y actuaciones administrativas, que no estén justificados y/o encaminados, a un adecuado servicio o producto, dirigido a satisfacer las necesidades y expectativas de la ciudadanía, de una manera ágil, eficiente y efectiva.",
        },
        {
          name: "Respeto",
          icon: "respect",
          description:
            "Considera el valor de las personas por sí mismas, teniendo en cuenta sus intereses, necesidades, cualidades y reconociendo este trato tanto de los servidores a la ciudadanía, como de la ciudadanía a los servidores, garantizando la sana convivencia dentro de la sociedad.",
        },
        {
          name: "Transparencia",
          icon: "transparency",
          description:
            "Es la práctica de la gestión pública que orienta el manejo transparente y adecuado de los recursos públicos, la incorruptibilidad de los servidores públicos, el acceso a la información, los servicios y la participación consciente en la toma de decisiones, por parte de los ciudadanos, que se hace mediante la interacción de los componentes, rendición de cuentas, visibilización de la información, la integralidad y la lucha contra la corrupción.",
        },
        {
          name: "Participación",
          icon: "participation",
          description:
            "Es el reconocimiento de los derechos de la ciudadanía, que propicia su intervención en los diferentes escenarios sociales, culturales, políticos, económicos y ecológicos, de manera activa y vinculante, para la toma de decisiones que la afecten.",
        },
        {
          name: "Equidad",
          icon: "equity",
          description:
            "Está directamente relacionada con la justicia social y, a su luz, los seres humanos son iguales en dignidad y, por tanto, deben tener las mismas oportunidades para su pleno desarrollo. La equidad está vinculada con la diversidad, de suerte que también debe expresarse en reconocimiento, inclusión y ausencia de discriminación, por cualquier condición o situación.",
        },
        {
          name: "Diversidad",
          icon: "diversity",
          description:
            "Impone el respeto a las diferencias y el reconocimiento de lo heterogéneo de la ciudadanía, garantizando el ejercicio de diversos mecanismos de protección de los derechos de las minorías étnicas y ancestrales.",
        },
        {
          name: "Identidad",
          icon: "identity",
          description:
            "Reconoce y respeta el derecho al libre desarrollo de la personalidad del individuo, con respecto a su cuerpo, orientación sexual, género, cultura y edad.",
        },
        {
          name: "Solidaridad",
          icon: "solidarity",
          description:
            "Es el accionar que promueve la cooperación, el respeto, el compañerismo, la familiaridad, la caridad, la generosidad y la sensibilidad, articulada entre la ciudadanía y los actores del servicio, en causas que aporten al desarrollo individual y colectivo, privilegiando a quienes se encuentren en estado de indefensión y/o desventaja manifiesta, frente al ejercicio, garantía y protección de sus derechos.",
        },
        {
          name: "Titularidad y efectividad de los derechos",
          icon: "rights",
          description:
            "Es la responsabilidad que los actores del servicio adquieren para adoptar las medidas necesarias con el fin de garantizar, facilitar y promover el ejercicio de los derechos de la ciudadanía, quienes son titulares y sujetos plenos de éstos, incluyendo mecanismos de protección, afirmación y restitución, cuando hayan sido vulnerados.",
        },
        {
          name: "Perdurabilidad",
          icon: "perdurability",
          description:
            "Es la garantía de permanencia de la Política Pública Distrital de Servicio a la Ciudadanía en el tiempo, correspondiendo a la Universidad Distrital Francisco José de Caldas asegurarlo, a través de la institucionalidad, el cumplimiento, la evaluación, el mejoramiento y el seguimiento de las acciones planeadas en asocio con la ciudadanía.",
        },
        {
          name: "Corresponsabilidad",
          icon: "co-responsibility",
          description:
            "Es la responsabilidad solidaria entre el Gobierno Nacional, las Administraciones Distrital y Locales, la Universidad Distrital Francisco José de Caldas, los particulares y la ciudadanía, que compromete el desarrollo de acciones para la solución de problemas socialmente relevantes.",
        },
        {
          name: "Territorialidad",
          icon: "territoriality",
          description:
            "Las acciones y decisiones públicas de servicio a la ciudadanía que se adopten, como elemento sustantivo de la Política Pública Distrital de Servicio a la Ciudadanía, deberán tener en cuenta el territorio como determinante; por tal razón, se identificarán aspectos particulares como las formas de habitar diferenciales, las condiciones geográficas, los lazos y las construcciones culturales.",
        },
        {
          name: "Atención diferencial preferencial",
          icon: "preferential-attention",
          description:
            "En todos los puntos de atención a la ciudadanía de la Universidad Distrital Francisco José de Caldas, así como respecto de particulares que cumplan funciones administrativas, para efectos de sus actividades de atención al público, se garantizará el derecho de acceso y se establecerán mecanismos de atención preferencial a los grupos poblacionales previstos en ley.",
        },
        {
          name: "Universalidad",
          icon: "universality",
          description:
            "La Universidad Distrital Francisco José de Caldas reconoce la dignidad de los ciudadanos sin distinción de nacionalidad, credo, edad, sexo, preferencias o cualquier otra, dado que los derechos en general se consideran prerrogativas que le corresponden a toda persona por el simple hecho de serlo.",
        },
        {
          name: "Coordinación, cooperación y articulación",
          icon: "coordination",
          description:
            "La comunicación e interacción entre los actores del servicio, será un requisito indispensable para cumplir de forma integral los objetivos de esta política, de modo que concentrarán esfuerzos orientados a la satisfacción de la ciudadanía en un empleo adecuado de los recursos, así como en la búsqueda de una sociedad más justa y equitativa.",
        },
        {
          name: "Cobertura",
          icon: "coverage",
          description:
            "La Universidad Distrital Francisco José de Caldas es garante de la prestación del servicio de atención a la ciudadanía en todas las sedes y dependencias, que conforman su estructura funcional y de servicios.",
        },
        {
          name: "Accesibilidad",
          icon: "accessibility",
          description:
            "La Universidad Distrital Francisco José de Caldas propende por un servicio cercano a la ciudadanía, permitiendo el acceso a los diferentes canales de atención, sin barreras técnicas, físicas, económicas o cognitivas.",
        },
        {
          name: "Inclusión",
          icon: "inclusion",
          description:
            "Es el conocimiento y reconocimiento de la ciudadanía como sujeto de derechos y deberes ante la institución, sin distinciones geográficas, étnicas, culturales, de edad, género, económicas, sociales, políticas, religiosas y ecológicas.",
        },
        {
          name: "Innovación",
          icon: "innovation",
          description:
            "A partir de la investigación y la generación del conocimiento se propende por el mejoramiento continuo del servicio, aprovechando, al efecto, los desarrollos tecnológicos.",
        },
        {
          name: "Oportunidad",
          icon: "opportunity",
          description:
            "Es la condición de responder a tiempo a las necesidades y requerimientos de la ciudadanía.",
        },
        {
          name: "Celeridad",
          icon: "celerity",
          description:
            "Busca el impulso oficioso de los procedimientos administrativos y la eliminación de trámites innecesarios.",
        },
        {
          name: "Economía",
          icon: "economy",
          description:
            "Implica que todos los procedimientos deben adelantarse en el menor tiempo posible y con la menor cantidad de gasto por parte de la Administración. En este orden, no se deben exigir documentos adicionales o que reposen en los archivos de la Universidad Distrital Francisco José de Caldas, ni copias innecesarias, ni autenticaciones, ni notas de presentación personal, salvo que alguna norma vigente y aplicable lo ordene en forma expresa.",
        },
        {
          name: "Eficacia",
          icon: "efficacy",
          description:
            "Tiende a que todas las actuaciones de la Universidad Distrital Francisco José de Caldas logren su finalidad, removiendo de oficio los obstáculos puramente formales y evitando decisiones inhibitorias.",
        },
        {
          name: "Imparcialidad",
          icon: "impartiality",
          description:
            "Todas las personas merecen el mismo trato y respeto por parte de las personas vinculadas al servicio ciudadano en la institución.",
        },
        {
          name: "Moralidad",
          icon: "morality",
          description:
            "El personal administrativo y docente, las personas vinculadas a la institución a través de contratos de prestación de servicios profesionales y de apoyo a la gestión administrativa, así como los particulares que ejercen funciones públicas en la Universidad Distrital Francisco José de Caldas, deben obrar en sus relaciones con los administrados dentro de los principios de buena fe, honradez, honestidad, lealtad y respeto, entre otros.",
        },
        {
          name: "Publicidad",
          icon: "publicity",
          description:
            "La Universidad Distrital Francisco José de Caldas dará a conocer sus decisiones a los interesados mediante las comunicaciones, notificaciones o publicaciones, que ordenan las normas vigentes y aplicables.",
        },
        {
          name: "Contradicción",
          icon: "contradiction",
          description:
            "En ejercicio del derecho de contradicción, las personas interesadas tendrán la oportunidad de controvertir las decisiones tomadas por la Universidad Distrital Francisco José de Caldas, a través de los mecanismos normativamente establecidos.",
        },
        {
          name: "Buena fe",
          icon: "good-faith",
          description:
            "Las autoridades y los particulares presumirán un comportamiento leal y fiel, de unos hacia otros, en el ejercicio de sus competencias, derechos y deberes.",
        },
        {
          name: "Responsabilidad",
          icon: "responsibility",
          description:
            "El personal administrativo y docente, las personas vinculadas a la institución a través de contratos de prestación de servicios profesionales y de apoyo a la gestión administrativa, así como los particulares que ejercen funciones públicas en la Universidad Distrital Francisco José de Caldas asumirán las consecuencias por sus decisiones, omisiones o extralimitación de funciones, de acuerdo con la Constitución, las leyes y los reglamentos.",
        },
      ],
    },
  },
  {
    id: "planeacion-estrategica",
    label: "Planeación estratégica",
    content: {
      type: "documents",
      documents: [
        {
          label: "Monitoreo Mapa de Riesgos Cuat I 2022",
          url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2022/Monitoreo%20Mapa%20de%20Riesgos%20Cuat%20I%202022%20-%20Servicio%20al%20Ciudadano%20%283%29.xlsx",
          updatedAt: "16 de mayo del 2022",
        },
        {
          label: "Monitoreo Plan de Mejoramiento MIPG 2022",
          url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2022/1%C2%B0%20Monitoreo%20Plan%20de%20Mejoramiento%20MIPG%202022%20-%20OQRAC%20%283%29%20diligenciado%20%281%29.xlsx",
          updatedAt: "16 de mayo del 2022",
        },
        {
          label: "Seguimiento Plan de Acción 2022 Trimestre I",
          url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2022/11.%20Seguimiento%20Plan%20de%20Accion%20%202022%20Trim%201%20diligenciado.xlsx",
          updatedAt: "16 de mayo del 2022",
        },
        {
          label: "Componente 03 Monitoreo I Plan Anticorrupción",
          url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2022/Componente%2003%20Monitoreo%20I-Plan%20Anticorrupcion.xlsx",
          updatedAt: "16 de mayo del 2022",
        },
        {
          label: "Componente 04 Monitoreo I 2022 Plan Anticorrupción",
          url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2022/Componente%2004%20Monitoreo%20I-2022%20Plan%20Anticorrupcion.xlsx",
          updatedAt: "16 de mayo del 2022",
        },
        {
          label: "Componente 05 Monitoreo I 2022 Plan Anticorrupción",
          url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2022/Componente%2005%20Monitoreo%20I-2022%20Plan%20Anticorrupcion.xlsx",
          updatedAt: "16 de mayo del 2022",
        },
        {
          label: "Componente 03 Monitoreo I 2023 Plan Anticorrupción",
          url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2023/Componente%2003%20Monitoreo%20I%202023%20Plan%20Anticorrupci%C3%B3n.xlsx",
          updatedAt: "02 de octubre del 2023",
        },
        {
          label: "Componente 04 Monitoreo I 2023 Plan Anticorrupción",
          url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2023/Componente%2004%20Monitoreo%20I%202023%20Plan%20Anticorrupci%C3%B3n.xlsx",
          updatedAt: "02 de octubre del 2023",
        },
        {
          label: "Componente 05 Monitoreo I 2023 Plan Anticorrupción",
          url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2023/Componente%2005%20Monitoreo%20I%202023%20Plan%20Anticorrupci%C3%B3n.xlsx",
          updatedAt: "02 de octubre del 2023",
        },
        {
          label: "Componente 04 Monitoreo II 2023 Plan Anticorrupción",
          url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2023/Componente%2004%20Monitoreo%20II%202023%20Plan%20Anticorrupci%C3%B3n.xlsx",
          updatedAt: "02 de octubre del 2023",
        },
        {
          label: "Componente 05 Monitoreo II 2023 Plan Anticorrupción",
          url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2023/Componente%2005%20Monitoreo%20II%202023%20Plan%20Anticorrupci%C3%B3n.xlsx",
          updatedAt: "02 de octubre del 2023",
        },
      ],
    },
  },
  {
    id: "equipo-trabajo",
    label: "Equipo de trabajo",
    content: {
      type: "team",
      members: [
        {
          name: "Guillermo Eduardo Alfonso Gutierrez",
          role: "Líder del Programa (E)",
          salaryGroup: "Ejecutivo",
          location: "No especificada",
          email: "reclamos@udistrital.edu.co",
          phone: "601 3238340",
        },
        {
          name: "Kevin Benavides",
          role: "Profesional Contratista",
          location: "Sede Aduanilla de Paiba",
          email: "reclamos@udistrital.edu.co",
          phone: "601 3238340",
        },
        {
          name: "Yury Carolina Moreno Romero",
          role: "Profesional Contratista",
          location: "Sede Aduanilla de Paiba",
          email: "reclamos@udistrital.edu.co",
          phone: "601 3238340",
        },
        {
          name: "Camilo Andres Salinas Ortiz",
          role: "Profesional Contratista",
          salaryGroup: "Profesional",
          location: "Sede Aduanilla de Paiba",
          email: "atencion@udistrital.edu.co",
          phone: "601 3238340",
        },
        {
          name: "Raúl Plaza Salcedo",
          role: "Técnico Contratista",
          location: "Sede Aduanilla de Paiba",
          email: "reclamos@udistrital.edu.co",
          phone: "PBX (601) 3239300 EXT 1421",
        },
        {
          name: "Masiel Lorena Cabiativa Venegas",
          role: "Técnico Contratista",
          location: "Facultad de Ingeniería",
          email: "reclamos@udistrital.edu.co",
          phone: "PBX (601) 3239300 EXT 1458",
        },
        {
          name: "Luisa Henao Franco",
          role: "Técnico Contratista",
          location: "Facultad de Ciencias y Educación",
          email: "reclamos@udistrital.edu.co",
          phone: "PBX (601) 3239300 EXT 1421",
        },
      ],
    },
  },
];

export const ATENCION_CIUDADANO: Subsection[] = [
  {
    id: "presenciales",
    label: "Presenciales",
    content: {
      type: "service-points",
    },
  },
  {
    id: "virtuales",
    label: "Virtuales",
    content: {
      type: "prose",
      paragraphs: [
        {
          before: "Correo electrónico: ",
          link: {
            label: "reclamos@udistrital.edu.co",
            url: "mailto:reclamos@udistrital.edu.co",
          },
          after: "",
        },
        "Chat para la Atención a la Ciudadanía: lunes a viernes de 8:00 a.m. a 5:00 p.m. Está ubicado en la esquina inferior derecha de la página principal del sitio web institucional.",
      ],
      links: [
        {
          label: "Encuesta de Percepción y Atención al Ciudadano",
          url: "https://www.udistrital.edu.co/plataforma-de-encuestas/index.php/19856?lang=es",
        },
        {
          label: "Chat para la Atención a la Ciudadanía",
          url: "https://www.udistrital.edu.co/inicio",
        },
        {
          label: "Sistema Distrital de Quejas y Soluciones (SDQS)",
          url: "https://sdqs.bogota.gov.co/sdqs/login",
        },
      ],
    },
  },
  {
    id: "telefonico",
    label: "Telefónico",
    content: {
      type: "telephone-service-points",
    },
  },
  {
    id: "buzones-sugerencias",
    label: "Buzones de sugerencias",
    content: {
      type: "suggestion-boxes",
      image: {
        src: "https://reclamos.udistrital.edu.co/sites/reclamos/files/2022-06/BUZON-SUGERENCIAS-2_0.jpg",
        alt: "Buzón de sugerencias de la Universidad Distrital",
      },
      locations: [
        {
          id: "sede-central",
          name: "Sede Central",
          address: "Carrera 7 No. 40B-53",
          location: "Piso 1, recepción",
        },
        {
          id: "facultad-ingenieria",
          name: "Facultad de Ingeniería",
          address: "Carrera 7 No. 40B-53",
          location: "Edificio Sabio Caldas, piso sexto",
        },
        {
          id: "facultad-artes-asab",
          name: "Facultad de Artes ASAB",
          address: "Carrera 13 No. 14-69",
          location: "Primer piso, subiendo la escalera",
        },
        {
          id: "facultad-medio-ambiente",
          name: "Facultad del Medio Ambiente",
          address: "Carrera 5 Este No. 15-82",
          location: "Edificio Natura, a mano izquierda subiendo la escalera",
        },
        {
          id: "facultad-tecnologica",
          name: "Facultad Tecnológica",
          address: "Calle 68D Bis A Sur No. 49F-70",
          location: "Bloque 2, primer piso",
        },
        {
          id: "facultad-ciencias-educacion-macarena-b",
          name: "Facultad de Ciencias y Educación (Sede Macarena B)",
          address: "Sede Macarena B, Calle 26D No. 4-26",
          location: "Piso 1, subiendo la escalera",
        },
        {
          id: "facultad-ciencias-educacion-macarena-a",
          name: "Facultad de Ciencias y Educación (Sede Macarena A)",
          address: "Sede Macarena A, Carrera 3 No. 26A-40",
          location: "Cerca al Auditorio Mayor Hermanos San Juan",
        },
        {
          id: "aduanilla-paiba",
          name: "Aduanilla de Paiba",
          address:
            "Sede Biblioteca Central Aduanilla de Paiba, Carrera 32 No. 12-70",
          location: "Cafetería",
        },
      ],
    },
  },
];

export const PQRS_ADDITIONAL_SECTIONS: Subsection[] = [
  {
    id: "participacion-ciudadana",
    label: "Participación Ciudadana",
    content: { type: "participation" },
  },
  {
    id: "preguntas-frecuentes",
    label: "Preguntas frecuentes",
    content: { type: "faqs" },
  },
  {
    id: "respuestas-anonimos",
    label: "Respuestas a Anónimos",
    content: {
      type: "anonymous-responses",
      records: ANONYMOUS_RESPONSES,
    },
  },
  {
    id: "informes-gestion-pqrs",
    label: "Informes de Gestión PQRS",
    content: { type: "report-library" },
  },
  {
    id: "ferias-universitarias",
    label: "Ferias Universitarias",
    content: { type: "fair-events" },
  },
  {
    id: "boletines",
    label: "Boletines",
    content: {
      type: "document-library",
      title: "Boletines mensuales 2026",
      image: {
        src: "https://www.udistrital.edu.co/themes/custom/versh/images/tema/ICONO_40.jpeg",
        alt: "Imagen decorativa de los boletines de atención al ciudadano",
      },
      documents: [
        {
          label: "Boletín mes de noviembre",
          url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2026/Bolet%C3%ADn%2009%20-%20Unidad%20de%20Quejas%2C%20Reclamos%20y%20Atenci%C3%B3n%20al%20Ciudadano.pdf",
        },
        {
          label: "Boletín mes de octubre",
          url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2026/Bolet%C3%ADn%2008%20Unidad%20de%20Quejas%2C%20Reclamos%20y%20Atenci%C3%B3n%20al%20Ciudadano%20%281%29.pdf",
        },
        {
          label: "Boletín mes de septiembre",
          url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2026/Bolet%C3%ADn%20No.%207%20-%20Unidad%20de%20Quejas%2C%20Reclamos%20y%20Atenci%C3%B3n%20al%20Ciudadano%20%281%29.pdf",
        },
        {
          label: "Boletín mes de julio",
          url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2026/Boletin%20No.%206%20-%20JULIO%20Unidad%20de%20Quejas%2C%20Reclamos%20y%20Atenci%C3%B3n%20al%20Ciudadano%20%281%29.pdf",
        },
        {
          label: "Boletín mes de junio",
          url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2026/BOLET%C3%8DN%20N%C2%B0%2006%20-%20JUNIO%20-%20UNIDAD%20DE%20QUEJAS%20RECLAMOS%20Y%20ATENCI%C3%93N%20AL%20CIUDADANO.pdf",
        },
        {
          label: "Boletín mes de mayo",
          url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2026/BOLET%C3%8DN%20MAYO%20UQRAC%20%282%29.pdf",
        },
        {
          label: "Boletín mes de abril",
          url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2026/Boletin%20No.%203%20-%20ABRIL%20Unidad%20de%20Quejas%2C%20Reclamos%20y%20Atenci%C3%B3n%20al%20Ciudadano%20%281%29.pdf",
        },
        {
          label: "Boletín mes de marzo",
          url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2026/DERECHOS%20Y%20DEBERES%20ANTE%20LA%20CIUDADANIA.pdf",
        },
        {
          label: "Boletín mes de febrero",
          url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2026/Principales%20Tipolog%C3%ADas_0.pdf",
        },
      ],
    },
  },
];

export const PQRS_BOGOTA_TE_ESCUCHA: Subsection = {
  id: "que-es-bogota-te-escucha",
  label:
    'Qué es el Sistema Distrital para la Gestión de Peticiones Ciudadanas "Bogotá Te Escucha"',
  content: {
    type: "petition-guide",
    description:
      "El Sistema Distrital para la Gestión de Peticiones Ciudadanas (SDQS), Bogotá Te Escucha, es una herramienta virtual para que la ciudadanía presente ante la Universidad Distrital Francisco José de Caldas o cualquier entidad distrital derechos de petición, quejas, reclamos, sugerencias, consultas, denuncias por actos de corrupción, solicitudes de acceso a la información, felicitaciones y solicitudes de copia.",
    filing: {
      description:
        "Registra aquí tu petición ciudadana para que sea atendida por la Universidad Distrital Francisco José de Caldas.",
      url: "https://bogota.gov.co/sdqs/crear-peticion",
    },
    responseTerms: [
      {
        category:
          "Derecho de petición, denuncia por presuntos actos de corrupción, queja, reclamo, felicitación o sugerencia",
        days: 15,
      },
      {
        category: "Solicitud de información o solicitud de copias",
        days: 10,
      },
      { category: "Consulta", days: 30 },
    ],
    followUp: {
      description:
        "Después de registrar tu petición, consulta su estado y haz seguimiento en el sistema.",
      url: "https://bogota.gov.co/sdqs/consultar-peticion",
    },
  },
};

export const PQRS_REGISTRATION_GUIDE: Subsection = {
  id: "como-me-registro-en-el-sistema",
  label: "Cómo me registro en el sistema",
  content: {
    type: "step-guide",
    steps: [
      {
        title: "Ingresa a Bogotá Te Escucha",
        description: "Accede al sistema para iniciar el registro.",
        link: {
          label: "Ir a Bogotá Te Escucha",
          url: "https://sdqs.bogota.gov.co/sdqs/login",
        },
      },
      {
        title: "Selecciona la opción de registro",
        description:
          "En el menú Servicios, selecciona la opción «Regístrese».",
      },
      {
        title: "Elige el tipo de persona",
        description:
          "En la nueva pantalla, selecciona una opción: persona natural, persona jurídica, establecimiento de comercio, niño, niña o adolescente.",
      },
      {
        title: "Diligencia tus datos",
        description:
          "Completa la información básica, adicional y geográfica. Los campos marcados con asterisco (*) son obligatorios.",
      },
      {
        title: "Acepta los términos y condiciones",
        description:
          "Revisa y acepta los términos y condiciones para continuar.",
      },
      {
        title: "Registra tus datos",
        description:
          "Cuando hayas diligenciado el formulario, haz clic en «Registrar peticionario».",
      },
      {
        title: "Finaliza tu registro",
        description:
          "¡Felicitaciones! Ya haces parte de Bogotá Te Escucha.",
      },
    ],
  },
};

export const PQRS_SUBMISSION_GUIDE: Subsection = {
  id: "como-interponer-pqrs-en-el-sistema",
  label: "Cómo interponer una PQRS en el sistema",
  content: {
    type: "step-guide",
    steps: [
      {
        title: "Ingresa a Bogotá Te Escucha",
        description: "Accede al sistema para iniciar el trámite.",
        link: {
          label: "Ir a Bogotá Te Escucha",
          url: "https://sdqs.bogota.gov.co/sdqs/login",
        },
      },
      {
        title: "Inicia sesión",
        description: "Registra tu usuario y contraseña.",
      },
      {
        title: "Ubica la opción para crear una petición",
        description:
          "En la nueva pantalla, busca en la parte superior derecha el botón «Crea su petición».",
      },
      {
        title: "Haz clic en «Crea su petición»",
        description: "Selecciona el botón para comenzar una nueva solicitud.",
      },
      {
        title: "Abre el registro de petición",
        description:
          "Se abrirá una nueva pantalla con un formulario llamado «Registro de petición».",
      },
      {
        title: "Diligencia el formulario",
        description: "Completa toda la información solicitada.",
      },
      {
        title: "Registra la petición",
        description:
          "Al finalizar, haz clic en «Registrar petición».",
      },
      {
        title: "Guarda el número de petición",
        description:
          "El sistema te asignará un número de petición. Consérvalo para consultar y hacer seguimiento a tu solicitud en la aplicación.",
      },
    ],
  },
};

export const PQRS_FOLLOW_UP_GUIDE: Subsection = {
  id: "como-hacer-seguimiento-a-tu-peticion",
  label: "Cómo hacer seguimiento a tu petición en el sistema",
  content: {
    type: "step-guide",
    steps: [
      {
        title: "Ingresa a Bogotá Te Escucha",
        description: "Accede al sistema para consultar tu petición.",
        link: {
          label: "Ir a Bogotá Te Escucha",
          url: "https://sdqs.bogota.gov.co/sdqs/login",
        },
      },
      {
        title: "Inicia sesión con tus credenciales",
        description:
          "Escribe el usuario y la contraseña que fueron enviados a tu correo electrónico cuando te inscribiste en el sistema.",
      },
      {
        title: "Consulta tus datos personales",
        description:
          "Al iniciar, el sistema mostrará una ventana con tus datos personales.",
      },
      {
        title: "Busca tu petición en la bandeja de entrada",
        description:
          "En la bandeja de entrada de peticiones, ingresa el número que el sistema generó cuando interpusiste tu petición para verificar el estado del proceso.",
      },
      {
        title: "Consulta el histórico de tus peticiones",
        description:
          "También puedes verificar tus peticiones en la pestaña «Histórico de mis peticiones».",
      },
    ],
  },
};

export const PQRS_TIPOLOGIA: Subsection = {
  id: "tipologia-de-peticiones",
  label: "Tipología de Peticiones",
  content: {
    type: "petition-typology",
    items: [
      {
        name: "Derecho de petición",
        description:
          "Es la facultad que tiene toda persona para presentar solicitudes respetuosas ante las autoridades o entidades, ya sea por motivos de interés general o particular.",
      },
      {
        name: "Consulta",
        description:
          "Solicitud ante una entidad para que exprese una opinión, un parecer o un criterio sobre determinada materia, relacionada con sus funciones o situaciones de su competencia.",
      },
      {
        name: "Queja",
        description:
          "Manifestación presentada por inconformidad frente a un servidor público por maltrato, mala actitud, irrespeto, abuso de poder, ineficiencia, entre otros.",
      },
      {
        name: "Reclamo",
        description:
          "El ciudadano presenta inconformidad frente a una entidad por inadecuada prestación de sus servicios, o la negación en el cumplimiento de los mismos.",
      },
      {
        name: "Sugerencia",
        description:
          "Manifestación de una idea o propuesta para mejorar la prestación de un servicio o la gestión institucional.",
      },
      {
        name: "Solicitud de copias",
        description:
          "Solicitud ante una entidad para que exprese una opinión, un parecer o un criterio sobre determinada materia, relacionada con sus funciones o situaciones de su competencia.",
      },
      {
        name: "Felicitación y/o agradecimiento",
        description:
          "El ciudadano manifiesta su satisfacción por el servicio recibido por parte de la entidad competente.",
      },
      {
        name: "Solicitud de información",
        description:
          "Cuando el ciudadano demanda información acerca de los proyectos, trámites y/o servicios que ofrecen las entidades.",
      },
      {
        name: "Denuncias por actos de corrupción",
        description:
          "Es una acción que puede ejercer cualquier persona, mediante la cual se da aviso, se declaran o se ponen en conocimiento conductas presuntamente constitutivas de faltas disciplinarias por incumplimiento de deberes, extralimitación de funciones, violación del régimen de inhabilidades, incompatibilidades, impedimentos, conflicto de intereses, irregularidad o ilegalidad de cualquier acto cometido por el personal administrativo y docente, con el fin de activar mecanismos de investigación y sanción en contra del denunciado.",
      },
    ],
  },
};

export const PQRS_OTROS_MEDIOS: Subsection = {
  id: "otros-medios-para-interponer-peticiones",
  label: "Otros medios para interponer Peticiones",
  content: {
    type: "other-petition-channels",
    virtual: {
      systemUrl: "https://sdqs.bogota.gov.co/sdqs/login",
      email: "reclamos@udistrital.edu.co",
    },
    telephone: {
      pbx: "323 9300",
      extensions: ["1420", "1458", "1422", "5026", "4212"],
    },
    inPerson: [
      {
        location: "Sede Aduanilla de Paiba",
        address: "Calle 13 # 31-75",
      },
      {
        location: "Sede Macarena",
        address: "Carrera 3A # 26A-40",
      },
      {
        location: "Sede Bosa Porvenir",
        address: "Calle 52 Sur # 93D-97",
      },
      {
        location: "Sede FAMARENA",
        address: "Carrera 5 Este # 15-82",
      },
      {
        location: "Sede Tecnológica",
        address: "Calle 68D Bis A Sur # 49F-70",
      },
    ],
    suggestionNote:
      "También puedes dejar tus peticiones en los buzones de sugerencias de la Universidad.",
  },
};

export const PQRS_DOCUMENTACION: Subsection = {
  id: "documentacion",
  label: "Documentación",
  content: {
    type: "documentation",
    introduction:
      "La Resolución No. 204 del 30 de agosto de 2021, emitida por la Rectoría, adopta el reglamento interno de atención al ciudadano de la Universidad Distrital Francisco José de Caldas, deroga la Resolución de Rectoría No. 551 de 2012 y establece otras disposiciones para mejorar la prestación del servicio.",
    documents: [
      {
        label: "Resolución No. 204 del 30 de agosto de 2021",
        url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2022/RESOLUCION%20204%20RECTORIA.pdf",
        kind: "pdf",
      },
      {
        label: "Resolución — página informativa",
        url: "https://reclamos.udistrital.edu.co/atencion-al-ciudadano/resolucion",
        kind: "enlace",
      },
      {
        label: "Carta de trato digno",
        url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/archivo-atencion/2023-09/Carta%20de%20trato%20digno%20%281%29.pdf",
        kind: "pdf",
      },
      {
        label: "Guía de Participación Ciudadana",
        url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2022/GUIA%20DE%20PARTICIPACI%C3%93N%20CIUDADANA%20aprobado.pdf",
        kind: "pdf",
      },
      {
        label: "Protocolo de Atención al Ciudadano",
        url: "https://sigud.udistrital.edu.co/vision/filesSIGUD/SIGUD%202018/Servicio%20al%20Ciudadano/SC-PT-001.pdf",
        kind: "pdf",
      },
      {
        label: "Presentación Programa y Admisiones UD",
        url: "https://udistritaleduco-my.sharepoint.com/:b:/g/personal/cafinov_udistrital_edu_co/EQf3o_W_mpBNgOBzRQIxQj4Bal0AFxzJmw2ID2z14BaciA?e=zsOlGx",
        kind: "pdf",
      },
    ],
  },
};

export const ATENCION_CIUDADANO_MENU = [
  {
    id: "atencion-ciudadana",
    label: "Atención ciudadana",
    items: [
      ...ATENCION_CIUDADANO.map(({ id, label }) => ({ id, label })),
      { id: "preguntas-frecuentes", label: "Preguntas frecuentes" },
    ],
  },
  {
    id: "pqrs",
    label: "PQRS",
    items: [
      {
        id: PQRS_BOGOTA_TE_ESCUCHA.id,
        label: PQRS_BOGOTA_TE_ESCUCHA.label,
      },
      {
        id: PQRS_REGISTRATION_GUIDE.id,
        label: PQRS_REGISTRATION_GUIDE.label,
      },
      {
        id: PQRS_SUBMISSION_GUIDE.id,
        label: PQRS_SUBMISSION_GUIDE.label,
      },
      {
        id: PQRS_FOLLOW_UP_GUIDE.id,
        label: PQRS_FOLLOW_UP_GUIDE.label,
      },
      { id: PQRS_TIPOLOGIA.id, label: PQRS_TIPOLOGIA.label },
      {
        id: PQRS_OTROS_MEDIOS.id,
        label: PQRS_OTROS_MEDIOS.label,
      },
      {
        id: "respuestas-anonimos",
        label: "Respuestas a Anónimos",
      },
    ],
  },
  {
    id: "participacion-ciudadana",
    label: "Participación Ciudadana",
    items: [],
  },
  {
    id: "gestion-divulgacion",
    label: "Gestión y divulgación",
    items: [
      {
        id: "informes-gestion-pqrs",
        label: "Informes de Gestión PQRS",
      },
      {
        id: "ferias-universitarias",
        label: "Ferias Universitarias",
      },
      {
        id: "boletines",
        label: "Boletines",
      },
    ],
  },
  {
    id: "documentacion",
    label: "Documentación",
    items: [],
  },
  {
    id: "defensor-ciudadano",
    label: "Defensor ciudadano",
    items: [],
  },
];

export const DEFENSOR_CIUDADANO: Subsection = {
  id: "defensor-ciudadano",
  label: "Defensor ciudadano",
  content: {
    type: "document-library",
    title: "Documentos y normatividad",
    image: {
      src: "https://fciencias.udistrital.edu.co/maestriaeducacion/sites/maestriaeducacion/files/2023-10/ICONOS_Mesa%20de%20trabajo%201%20copia%2048.png",
      alt: "Imagen decorativa de la sección Defensor al Ciudadano",
    },
    documents: [
      {
        label: "Defensor al ciudadano",
        url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2024/42-U-DISTRITAL-1-SEM-2024.pdf",
      },
      {
        label: "Oficio 05 de Abril de 2022",
        url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2022/Oficio%2005%20de%20Abril%202022.pdf",
      },
      {
        label: "Oficio 5 de abril de 2011",
        url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2022/Designacion%20Defensor%20al%20Ciudadano%20-%2005%20de%20abril%202011.pdf",
      },
      {
        label: "Circular 1857 de 2011",
        url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2022/Circular%20001857%20de%20Rector%C3%ADa.pdf",
      },
      {
        label: "Artículo 76 Ley 1474 de 2011",
        url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2022/ART%C3%8DCULO%2076.pdf",
      },
      {
        label: "Resolución 204 de 2021",
        url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2022/Resolucion%20204%20de%202021.pdf",
      },
      {
        label: "Acuerdo 11 de 1995",
        url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2022/Acuerdo%20011%20de%201995.pdf",
      },
      {
        label: "Acuerdo 005 de 2002",
        url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2022/Acuerdo%20005%20de%202002%20%282%29.pdf",
      },
    ],
  },
};

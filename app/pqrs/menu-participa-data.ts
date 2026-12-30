export type MenuParticipaLink = {
  label: string;
  url: string;
};

export type MenuParticipaTopicId =
  | "participa-identificacion-problemas"
  | "participa-planeacion-presupuesto"
  | "participa-consulta-ciudadana"
  | "participa-colaboracion-innovacion"
  | "participa-rendicion-cuentas"
  | "participa-control-ciudadano";

export type MenuParticipaToolbox = {
  title: string;
  links: MenuParticipaLink[];
};

export type MenuParticipaTopic = {
  id: MenuParticipaTopicId;
  number: number;
  label: string;
  description: string;
  paragraphs: (string | MenuParticipaLink)[][];
  toolboxes: MenuParticipaToolbox[];
  responseTerms?: {
    description: string;
    days: number;
  }[];
};

const INTERACTION_TOOLS: MenuParticipaLink[] = [
  {
    label: "Guía Ciudadana para Gestión de las PQRS",
    url: "https://reclamos.udistrital.edu.co/sites/reclamos/files/documentos/2022/GUIA%20DE%20PARTICIPACI%C3%93N%20CIUDADANA%20aprobado.pdf",
  },
  {
    label: "Cómo interponer una PQRS",
    url: "#atencion-ciudadano-pqrs/como-interponer-pqrs-en-el-sistema",
  },
  {
    label: "Consulta de PQRS",
    url: "https://bogota.gov.co/servicios/bogota-te-escucha/",
  },
  {
    label: "Mecanismos para presentar Quejas y Reclamos",
    url: "#atencion-ciudadano-pqrs/presenciales",
  },
  {
    label:
      "Informes de solicitudes, peticiones, quejas, reclamos y denuncias",
    url: "#atencion-ciudadano-pqrs/informes-gestion-pqrs",
  },
  {
    label: "Trámites y servicios",
    url: "#tramites-servicios",
  },
  {
    label: "Preguntas y respuestas frecuentes",
    url: "https://transparencia.udistrital.edu.co/preguntas-frecuentes",
  },
  {
    label: "Carta trato digno",
    url: "https://reclamos.udistrital.edu.co/atencion-al-ciudadano/carta-trato-digno",
  },
  {
    label: "Caracterización de ciudadanos",
    url: "https://sigud.udistrital.edu.co/vision/filesSIGUD/SIGUD%202018/Gestion%20Integrada/Caracterizacion_Grupos_de_Valor_UD.pdf",
  },
];

const TRANSPARENCY_TOOLS: MenuParticipaLink[] = [
  {
    label: "Transparencia y acceso a la información pública",
    url: "https://transparencia.udistrital.edu.co/",
  },
];

const ACCOUNTABILITY_TOOLS: MenuParticipaLink[] = [
  {
    label: "Informes de Gestión",
    url: "https://comunidad.udistrital.edu.co/rendicioncuentas/informe-rendicion-de-cuentas-2/",
  },
  {
    label: "Actas administrativas relacionadas con rendición de cuentas",
    url: "https://comunidad.udistrital.edu.co/rendicioncuentas/documentos/",
  },
  {
    label: "Estrategia Rendición de cuentas",
    url: "https://comunidad.udistrital.edu.co/rendicioncuentas/",
  },
  {
    label: "Informes de gestión rendición de cuentas",
    url: "https://comunidad.udistrital.edu.co/rendicioncuentas/",
  },
];

const PARTICIPATION_TOOLS: MenuParticipaLink[] = [
  {
    label: "Mecanismos de Participación Ciudadana",
    url: "https://reclamos.udistrital.edu.co/participacion-ciudadana",
  },
  {
    label: "Guía de Participación Ciudadana",
    url: "https://drive.google.com/file/d/1oOVRmPkr6TQlBFVtIxhgpS1sOVCkL4xF/view",
  },
];

export const MENU_PARTICIPA_TOPICS: MenuParticipaTopic[] = [
  {
    id: "participa-identificacion-problemas",
    number: 1,
    label:
      "Participación para la identificación de problemas y diagnóstico de necesidades",
    description:
      "Canales y escenarios institucionales para identificar necesidades, aportar diagnósticos e intervenir en las decisiones de la Universidad.",
    paragraphs: [
      [
        "La Universidad Distrital Francisco José de Caldas busca promover la cultura de la información, la transparencia y el control social mediante la participación ciudadana en la planeación, gestión y evaluación de sus procesos internos.",
      ],
      [
        "La Universidad dispone de canales presenciales, virtuales y telefónicos para que la comunidad acceda a información y servicios institucionales.",
      ],
      [
        "También cuenta con escenarios como el Consejo de Participación Universitaria, la Asamblea Universitaria, la rendición de cuentas y la participación en la formulación y planeación de planes estratégicos, indicativos, operativos y de acción. Estos espacios garantizan el derecho de la ciudadanía a intervenir en las decisiones institucionales.",
      ],
    ],
    toolboxes: [
      {
        title: "Caja de herramientas: interacción ciudadana",
        links: INTERACTION_TOOLS,
      },
    ],
  },
  {
    id: "participa-planeacion-presupuesto",
    number: 2,
    label: "Planeación y presupuesto participativo",
    description:
      "Mecanismos de participación en la planeación institucional, asignación presupuestal, planes estratégicos y proyectos de inversión.",
    paragraphs: [
      [
        "La planeación participativa es el mecanismo mediante el cual los grupos de valor y la ciudadanía deciden el rumbo de las políticas, planes, programas, proyectos o trámites de acuerdo con sus necesidades.",
      ],
      [
        "El presupuesto participativo es obligatorio para territorios, alcaldías y gobernaciones, y no para entidades nacionales (artículos 90, 91, 92 y 93 de la Ley 1557 de 2015). No obstante, la Ley 30 de 1992, en su artículo 57, dispone que los entes universitarios autónomos cuentan con autonomía administrativa y financiera, patrimonio independiente y pueden elaborar y manejar su presupuesto conforme a sus funciones.",
      ],
      [
        "En la Universidad Distrital, el Consejo Superior Universitario, como máximo órgano de gobierno, determina la asignación de los recursos para funcionamiento, autoriza traslados presupuestales y aprueba la incorporación de recursos, recortes y adiciones al presupuesto, entre otras funciones.",
      ],
      [
        "En sesión de la Comisión Tercera del Consejo Superior Universitario del 27 de abril de 2022, y en sesión plenaria No. 05 del 3 de mayo de 2022, se aprobó adicionar al presupuesto de Rentas e Ingresos, Gastos e Inversiones para la vigencia 2022 la suma de $35.998.244.239 M/CTE (",
        {
          label: "Resolución No. 009 del 3 de mayo de 2022",
          url: "https://sgral.udistrital.edu.co/xdata/csu/res_2022-009.pdf",
        },
        ").",
      ],
    ],
    toolboxes: [
      {
        title: "Caja de herramientas: planes, programas y proyectos",
        links: [
          {
            label: "Plan Anticorrupción y de Atención al Ciudadano",
            url: "http://planeacion.udistrital.edu.co:8080/plan-anticorrupcion-y-de-atencion-al-ciudadano",
          },
          {
            label: "Plan de Adquisiciones",
            url: "https://viceadmin.udistrital.edu.co/plan%20de%20adquisiciones/informes",
          },
          {
            label: "Plan de Acción Institucional",
            url: "http://planeacion.udistrital.edu.co:8080/planes-de-accion",
          },
          {
            label: "Plan Estratégico Institucional",
            url: "http://planeacion.udistrital.edu.co:8080/plan-estrategico-de-desarrollo#:~:text=En%20el%20Plan%20Estrat%C3%A9gico%20de,el%20devenir%20de%20la%20Universidad.&text=%C2%BFQu%C3%A9%20es%20la%20Planeaci%C3%B3n%20Estrat%C3%A9gica%3F",
          },
          {
            label: "Plan Institucional de Acción",
            url: "http://planeacion.udistrital.edu.co:8080/planes-de-accion",
          },
          {
            label: "Plan Institucional de Capacitaciones",
            url: "http://www1.udistrital.edu.co:8080/web/division-de-recursos-humanos/plan-de-capacitacion-2021",
          },
          {
            label: "Evaluación de la Gestión",
            url: "http://planeacion.udistrital.edu.co:8080/control-a-la-gestion",
          },
          {
            label: "Programación Presupuestal",
            url: "http://planeacion.udistrital.edu.co:8080/programacion-presupuestal",
          },
          {
            label: "Plan Institucional de Archivos – PINAR",
            url: "https://sigud.udistrital.edu.co/vision/filesSIGUD/SIGUD%202018/Gestion%20Documental/GD-PG-002.pdf",
          },
          {
            label:
              "Subsistema de Gestión de la Seguridad y Salud en el Trabajo",
            url: "https://sgsst.udistrital.edu.co/",
          },
          {
            label: "Programa de Gestión Documental",
            url: "https://sigud.udistrital.edu.co/vision/filesSIGUD/SIGUD%202018/Gestion%20Documental/GD-PG-001.pdf",
          },
          {
            label: "Sistema de Gestión Ambiental",
            url: "https://sga.udistrital.edu.co/",
          },
          {
            label: "Banco de Proyectos – Ejecución de Proyectos",
            url: "http://planeacion.udistrital.edu.co:8080/banco-de-proyectos",
          },
        ],
      },
    ],
  },
  {
    id: "participa-consulta-ciudadana",
    number: 3,
    label: "Consulta ciudadana",
    description:
      "Espacios para consultar y opinar sobre normas, políticas, programas, proyectos y trámites institucionales, junto con sus tiempos de respuesta.",
    paragraphs: [
      [
        "La consulta a la ciudadanía es un mecanismo de participación que permite conocer sus opiniones sobre normas, políticas, programas, proyectos, trámites e información pública de la Universidad Distrital Francisco José de Caldas.",
      ],
      [
        "La ciudadanía puede realizar sus consultas a través del Sistema Distrital para la Gestión de Peticiones Ciudadanas (",
        {
          label: "Bogotá Te Escucha",
          url: "https://bogota.gov.co/sdqs/",
        },
        "). Estas se atenderán en los términos establecidos en la Ley 1755 de 2015.",
      ],
    ],
    responseTerms: [
      {
        description:
          "Derecho de petición, denuncias por presuntos actos de corrupción, queja, reclamo o sugerencia",
        days: 15,
      },
      {
        description: "Solicitud de información y solicitudes de copias",
        days: 10,
      },
      { description: "Consulta", days: 30 },
    ],
    toolboxes: [
      {
        title: "Caja de herramientas: interacción ciudadana",
        links: [
          ...INTERACTION_TOOLS,
          {
            label: "Ferias Universitarias",
            url: "https://reclamos.udistrital.edu.co/ferias-universitarias",
          },
        ],
      },
    ],
  },
  {
    id: "participa-colaboracion-innovacion",
    number: 4,
    label: "Colaboración e innovación abierta",
    description:
      "Redes de cooperación y escenarios abiertos para proponer ideas, construir soluciones colectivas y consultar el cronograma de participación.",
    paragraphs: [
      [
        "La colaboración e innovación abierta es la acción recíproca entre la institución y la ciudadanía para buscar soluciones a problemáticas de la Universidad y abrir canales para recibir ideas y propuestas.",
      ],
      [
        "La Universidad cuenta con escenarios de participación como el Consejo de Participación Universitaria, la Asamblea Universitaria, la rendición de cuentas y la formulación y planeación de planes estratégicos, indicativos, operativos y de acción.",
      ],
      [
        "Estos escenarios buscan garantizar el derecho de la ciudadanía a participar e intervenir en las decisiones institucionales que afectan a la comunidad.",
      ],
      [
        "El cronograma de participación ciudadana comunica a la comunidad universitaria y a la ciudadanía los lineamientos para participar: ",
        {
          label: "Cronograma de Participación",
          url: "https://docs.google.com/spreadsheets/d/1DkFGJIo9jRrMG0Hu_EzAtB4Y0Qm8_nJ0/edit#gid=31086196",
        },
        ".",
      ],
    ],
    toolboxes: [
      {
        title: "Caja de herramientas: participación ciudadana",
        links: PARTICIPATION_TOOLS,
      },
    ],
  },
  {
    id: "participa-rendicion-cuentas",
    number: 5,
    label: "Rendición de cuentas",
    description:
      "Estrategia anual, informes de gestión y espacios de diálogo público sobre los resultados y avances de la gestión universitaria.",
    paragraphs: [
      [
        "Como parte de su compromiso con la integridad, la transparencia, la participación ciudadana y la no tolerancia con la corrupción, la Universidad presenta anualmente su Estrategia de Rendición de Cuentas. Esta busca informar y dialogar con los grupos de interés y la ciudadanía sobre los resultados de la gestión institucional.",
      ],
      [
        "De acuerdo con la Resolución de Rectoría No. 124 del 10 de marzo de 2020, la Oficina Asesora de Planeación y Control lidera el diseño de la estrategia con el apoyo del Equipo Técnico de Rendición de Cuentas. Posteriormente, la aprueba el Comité Institucional de Gestión y Desempeño (CIGD), conforme a la Resolución de Rectoría No. 297 del 16 de julio de 2020.",
      ],
    ],
    toolboxes: [
      {
        title: "Caja de herramientas: transparencia y acceso a la información",
        links: TRANSPARENCY_TOOLS,
      },
      {
        title: "Caja de herramientas: rendición de cuentas",
        links: ACCOUNTABILITY_TOOLS,
      },
    ],
  },
  {
    id: "participa-control-ciudadano",
    number: 6,
    label: "Control Ciudadano",
    description:
      "Herramientas de vigilancia social sobre la gestión pública, uso de recursos institucionales y canales de denuncia anticorrupción.",
    paragraphs: [
      [
        "El control social es el derecho y el deber de la ciudadanía a participar, individualmente o a través de organizaciones, redes sociales e instituciones, en la vigilancia de la gestión pública, sus resultados y la correcta utilización de los recursos y bienes públicos, de acuerdo con los artículos 60, 61 y 63 de la Ley 1757 de 2015.",
      ],
      [
        "La Universidad dispone del ",
        {
          label: "Botón Anticorrupción",
          url: "https://bogota.gov.co/sdqs/crear-peticion",
        },
        " para facilitar la denuncia de posibles casos de corrupción al interior de la institución.",
      ],
    ],
    toolboxes: [
      {
        title: "Caja de herramientas: transparencia y acceso a la información",
        links: [
          ...TRANSPARENCY_TOOLS,
          {
            label: "Botón Anticorrupción",
            url: "https://bogota.gov.co/sdqs/crear-peticion",
          },
        ],
      },
      {
        title: "Caja de herramientas: rendición de cuentas",
        links: ACCOUNTABILITY_TOOLS,
      },
      {
        title: "Caja de herramientas: participación ciudadana",
        links: PARTICIPATION_TOOLS,
      },
    ],
  },
];

export const MENU_PARTICIPA_INTRODUCTION = {
  kicker: "Participación y control social",
  description:
    "La Universidad Distrital Francisco José de Caldas busca promover la cultura de la información, la transparencia y el control social mediante la participación ciudadana en la planeación, gestión y evaluación de los procesos internos institucionales.",
  guidance:
    "Este espacio reúne información sobre los mecanismos de participación, colaboración y control social ciudadano en la gestión pública de la Universidad. Selecciona una categoría para consultar sus detalles y su caja de herramientas.",
};

export const FAIR_IMAGE_BASE_URL =
  "https://reclamos.udistrital.edu.co/sites/reclamos/files";

export function getFairImageUrl(path: string): string {
  return `${FAIR_IMAGE_BASE_URL}${path}`;
}

export type FairImage = {
  path: string;
  alt: string;
};

export type FairEvent = {
  id: string;
  title: string;
  description: string;
  year: string;
  images: readonly FairImage[];
};

export const FAIR_EVENTS = [
  {
    "id": "feria-01",
    "title": "FERIA DE SERVICIOS LOCALIDAD DE CIUDAD BOLIVAR",
    "description": "Se orientó a la ciudadanía del barrio El Porvenir de la Localidad de Ciudad Bolívar sobre la oferta académica y procesos de inscripción de la Universidad.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-08/POR.jpg",
        "alt": "FERIA DE SERVICIOS LOCALIDAD DE CIUDAD BOLIVAR"
      }
    ]
  },
  {
    "id": "feria-02",
    "title": "CHARLA COLEGIO CAFAM SANTA LUCIA I.E.D.",
    "description": "Se ofrece información sobre la oferta académica, el proceso de admisión por facultades, así como los costos y requisitos para el semestre 2025-1. Se responden preguntas de los asistentes y se resuelven sus inquietudes. Además, se utiliza apoyo audiovisual para explicar cómo acceder al sitio web de la Universidad y seguir el paso a paso del proceso de admisión.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-08/WhatsApp%20Image%202024-08-23%20at%2011.37.33%20AM.jpeg",
        "alt": "CHARLA COLEGIO CAFAM SANTA LUCIA I.E.D."
      },
      {
        "path": "/ferias-universitarias/2024-08/WhatsApp%20Image%202024-08-23%20at%2011.37.32%20AM.jpeg",
        "alt": "CHARLA COLEGIO CAFAM SANTA LUCIA I.E.D."
      }
    ]
  },
  {
    "id": "feria-03",
    "title": "CHARLA COLEGIO TÉCNICO MENORAH",
    "description": "En las charlas programadas en los colegios, se proporciona información sobre los procesos de inscripción, la oferta académica y otros aspectos relevantes de la Universidad, en esta ocasión visitamos el Colegio Técnico Menorah donde brindamos la charla a 101 estudiantes de esta institución educativa.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-08/MENOR%201.jpg",
        "alt": "CHARLA COLEGIO TÉCNICO MENORAH"
      }
    ]
  },
  {
    "id": "feria-04",
    "title": "CHARLA VIRTUAL COLEGIO BUENAVISTA BOYACA",
    "description": "Ofrecimos una charla de manera virtual al Colegio Buenavista del Municipio de Boyacá donde brindamos la información mas relevante sobre la Universidad Distrital para los estudiantes y profesores de esta institución.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-08/WhatsApp%20Image%202024-08-14%20at%202.59.07%20PM.jpeg",
        "alt": "CHARLA VIRTUAL COLEGIO BUENAVISTA BOYACA"
      }
    ]
  },
  {
    "id": "feria-05",
    "title": "VISITA FACULTAD DE CIENCIAS Y EDUCACIÓN I.E.D. CUNDINAMARCA GRADO 11°",
    "description": "Se les ofreció un recorrido por la sede, con la participación de los proyectos curriculares de las licenciaturas en Matemáticas y Biología. También se les brindó una charla sobre admisiones e información relevante de la Universidad.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-08/CUNDI%202.jpg",
        "alt": "VISITA FACULTAD DE CIENCIAS Y EDUCACIÓN I.E.D. CUNDINAMARCA GRADO 11°"
      }
    ]
  },
  {
    "id": "feria-06",
    "title": "CHARLA COLEGIO LA FELICIDAD IED",
    "description": "Se les proporcionó información sobre la Universidad, las carreras profesionales, el proceso de admisión y otros detalles relevantes, de la Universidad Distrital a los estudiantes de grado 10° y 11° de esta institución.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-08/WhatsApp%20Image%202024-08-14%20at%2010.41.19%20AM.jpeg",
        "alt": "CHARLA COLEGIO LA FELICIDAD IED"
      }
    ]
  },
  {
    "id": "feria-07",
    "title": "CHARLA COLEGIO JAIME HERNANDO GARZÓN",
    "description": "Se les proporcionó información sobre la Universidad, las carreras profesionales, el proceso de admisión y otros detalles relevantes, de la Universidad.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-08/JAIME.jpg",
        "alt": "CHARLA COLEGIO JAIME HERNANDO GARZÓN"
      }
    ]
  },
  {
    "id": "feria-08",
    "title": "VISITA FACULTAD DE CIENCIAS Y EDUCACIÓN I.E.D. CUNDINAMARCA GRADO 10°",
    "description": "Se les ofreció un recorrido por la sede, con la participación de los proyectos curriculares de las licenciaturas en Química, Física, Matemáticas y Biología. También se les brindó una charla sobre admisiones y otra información relevante de la Universidad.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-08/CUNDI.jpg",
        "alt": "VISITA FACULTAD DE CIENCIAS Y EDUCACIÓN I.E.D. CUNDINAMARCA GRADO 10°"
      }
    ]
  },
  {
    "id": "feria-09",
    "title": "FERIA DE LAS JUVENTUDES MUNICIPIO DE SOACHA",
    "description": "Se asistió a la Feria del Juventudes del Municipio de Soacha en donde se brindó información de la oferta académica procesos de admisión e información relevante de la Universidad Distrital.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-08/WhatsApp%20Image%202024-08-10%20at%203.25.35%20PM.jpeg",
        "alt": "FERIA DE LAS JUVENTUDES MUNICIPIO DE SOACHA"
      },
      {
        "path": "/ferias-universitarias/2024-08/WhatsApp%20Image%202024-08-10%20at%203.25.35%20PM%20%281%29.jpeg",
        "alt": "FERIA DE LAS JUVENTUDES MUNICIPIO DE SOACHA"
      }
    ]
  },
  {
    "id": "feria-10",
    "title": "FERIA COLEGIO PEDAGÓGICO DULCE MARÍA",
    "description": "Se asistió a la Feria del Colegio Pedagógico Dulce María el día 6 de Agosto en donde se brindó información de la oferta académica procesos de admisión e información relevante de la Universidad Distrital.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-08/WhatsApp%20Image%202024-08-08%20at%205.44.01%20PM%20%281%29.jpeg",
        "alt": "FERIA COLEGIO PEDAGÓGICO DULCE MARÍA"
      }
    ]
  },
  {
    "id": "feria-11",
    "title": "FERIA UNIVERSITARIA DE PUENTE ARANDA 2024",
    "description": "Se participó en la feria de la INSTITUCIÓN EDUCATIVA LICEO MAYOR DE SOACHA donde se brindó información a los estudiantes de esta institución donde se brindó información de la oferta académica procesos de admisión e información relevante de la Universidad Distrital.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-08/puente%20a.jpg",
        "alt": "FERIA UNIVERSITARIA DE PUENTE ARANDA 2024"
      }
    ]
  },
  {
    "id": "feria-12",
    "title": "FERIA COLEGIO SANTA TERESITA DE LIXEUS",
    "description": "Se asistió al Colegio Santa Tesresita de Lixeus donde se desarrolló la Feria de Alianza Educativa el día 2 de agosto en donde se brindó información de la oferta académica procesos de admisión e información relevante de la Universidad Distrital.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-08/santa%20te.jpg",
        "alt": "FERIA COLEGIO SANTA TERESITA DE LIXEUS"
      }
    ]
  },
  {
    "id": "feria-13",
    "title": "DÍA DEL GOBIERNO SERVIDOR - LOCALIDAD DE CHAPINERO",
    "description": "Se asistió a la feria DÍA DEL GOBIERNO SERVIDOR - LOCALIDAD DE CHAPINERO donde se brindó información a los ciudadanos que se acercaron a nuestro stand donde se brindó información de la oferta académica procesos de admisión e información relevante de la Universidad Distrital.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-08/GOB%201.jpg",
        "alt": "DÍA DEL GOBIERNO SERVIDOR - LOCALIDAD DE CHAPINERO"
      }
    ]
  },
  {
    "id": "feria-14",
    "title": "INSTITUCIÓN EDUCATIVA LICEO MAYOR DE SOACHA",
    "description": "Se asistió a la feria de la INSTITUCIÓN EDUCATIVA LICEO MAYOR DE SOACHA donde se brindó información a los estudiantes de esta institución donde se brindó información de la oferta académica procesos de admisión e información relevante de la Universidad Distrital.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-08/SOACHA%202.jpg",
        "alt": "INSTITUCIÓN EDUCATIVA LICEO MAYOR DE SOACHA"
      }
    ]
  },
  {
    "id": "feria-15",
    "title": "CHARLA COLEGIO AGUSTÍN FERNANDEZ",
    "description": "Se asistió al Colegio Agustín Fernández, en la localidad de Usaquén, donde se llevó a cabo una charla para los estudiantes de la jornada nocturna el 31 de julio, en la cual se brindó información sobre la oferta académica, los procesos de admisión y otros datos relevantes de la Universidad Distrital.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-08/AGUSTIN%201.jpg",
        "alt": "CHARLA COLEGIO AGUSTÍN FERNANDEZ"
      }
    ]
  },
  {
    "id": "feria-16",
    "title": "FERIA ALIANZA EDUCATIVA GENERACIÓN E",
    "description": "Se participó en la Feria de Alianza Educativa Generación E, organizada en el Colegio Jaime Garzón de la localidad de Bosa el 27 de julio, donde se ofreció información sobre la oferta académica, los procesos de admisión y otros datos relevantes de la Universidad Distrital.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-08/GENERACIONE%201.jpg",
        "alt": "FERIA ALIANZA EDUCATIVA GENERACIÓN E"
      },
      {
        "path": "/ferias-universitarias/2024-08/GENERACI%C3%93N%20E2.jpg",
        "alt": "FERIA ALIANZA EDUCATIVA GENERACIÓN E"
      }
    ]
  },
  {
    "id": "feria-17",
    "title": "FERIA COLEGIO SANTA ISABEL DE HUNGRÍA",
    "description": "Se participó en la Feria del Colegio Santa Isabel de Hungría el 26 de julio, donde se ofreció información sobre la oferta académica, los procesos de admisión y otros datos relevantes de la Universidad Distrital.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-08/SANTA%20ISABEL.jpg",
        "alt": "FERIA COLEGIO SANTA ISABEL DE HUNGRÍA"
      }
    ]
  },
  {
    "id": "feria-18",
    "title": "FERIA UNIVERSITARIA FACULTAD TECNOLÓGICA",
    "description": "Durante la Feria de la Facultad Tecnológica, que se llevó a cabo los días 23, 24, 25 y 26 de julio, se proporcionó información sobre la oferta académica, los procesos de admisión y otros datos relevantes tanto de la Facultad Tecnológica como de la Universidad Distrital, a las instituciones que visitaron las instalaciones de la Facultad Tecnológica.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-08/tecno%201.jpg",
        "alt": "FERIA UNIVERSITARIA FACULTAD TECNOLÓGICA"
      },
      {
        "path": "/ferias-universitarias/2024-08/tecno%202.jpg",
        "alt": "FERIA UNIVERSITARIA FACULTAD TECNOLÓGICA"
      }
    ]
  },
  {
    "id": "feria-19",
    "title": "COLEGIO SAN JOSÉ",
    "description": "Se les brindó información a los estudiantes de esta institución sobre la universidad, las carreras profesionales y el proceso de admisiones.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-07/WhatsApp%20Image%202024-07-18%20at%209.57.39%20AM.jpeg",
        "alt": "COLEGIO SAN JOSÉ"
      }
    ]
  },
  {
    "id": "feria-20",
    "title": "COLEGIO UNIDAD EDUCATIVA JEAN PIAGET",
    "description": "Se llevó a cabo una charla de orientación sobre la oferta académica de la institución, incluyendo las fechas de los procesos y el puntaje requerido en las Pruebas Saber 11. Además, se atendieron solicitudes de información acerca del proceso de admisiones y los trámites correspondientes. Los estudiantes, quienes se mostraron muy atentos y participativos, hicieron numerosas preguntas que fueron resueltas durante la sesión.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-07/WhatsApp%20Image%202024-07-17%20at%202.31.59%20PM.jpeg",
        "alt": "COLEGIO UNIDAD EDUCATIVA JEAN PIAGET"
      },
      {
        "path": "/ferias-universitarias/2024-07/WhatsApp%20Image%202024-07-17%20at%202.31.58%20PM.jpeg",
        "alt": "COLEGIO UNIDAD EDUCATIVA JEAN PIAGET"
      }
    ]
  },
  {
    "id": "feria-21",
    "title": "CHARLA COLEGIO CHENGDÚ",
    "description": "Se llevó a cabo una charla sobre los aspectos más relevantes de la Universidad Distrital para los estudiantes de grado 11 de esta institución",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-07/1.jpg",
        "alt": "CHARLA COLEGIO CHENGDÚ"
      },
      {
        "path": "/ferias-universitarias/2024-07/2.jpg",
        "alt": "CHARLA COLEGIO CHENGDÚ"
      }
    ]
  },
  {
    "id": "feria-22",
    "title": "VISITA FACULTAD DE INGENIERÍA COLEGIO SAN JUAN BAUTISTA",
    "description": "48 estudiantes del Colegio San Juan Bautista fueron recibidos en la Facultad de Ingeniería, donde se llevaron a cabo un recorrido guiado y una presentación sobre los aspectos más destacados de nuestra universidad. *(Nota: el HTML origen contenía un párrafo residual con el texto \"ChatGPT\" encima de la descripción).*",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-06/WhatsApp%20Image%202024-06-20%20at%2018.04.38.jpeg",
        "alt": "VISITA FACULTAD DE INGENIERÍA COLEGIO SAN JUAN BAUTISTA"
      },
      {
        "path": "/ferias-universitarias/2024-06/WhatsApp%20Image%202024-06-20%20at%2023.01.46.jpeg",
        "alt": "VISITA FACULTAD DE INGENIERÍA COLEGIO SAN JUAN BAUTISTA"
      }
    ]
  },
  {
    "id": "feria-23",
    "title": "FERIA COLEGIO JOSÉ ORTEGA Y GASSET",
    "description": "Se brindó una charla a 80 estudiantes del Colegio José Ortega y Gasset acerca de los procedimientos de admisión, las opciones académicas disponibles y demás aspectos relacionados con nuestra Universidad.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-06/WhatsApp%20Image%202024-06-13%20at%2010.27.04%20%281%29.jpeg",
        "alt": "FERIA COLEGIO JOSÉ ORTEGA Y GASSET"
      },
      {
        "path": "/ferias-universitarias/2024-06/WhatsApp%20Image%202024-06-13%20at%2010.27.04.jpeg",
        "alt": "FERIA COLEGIO JOSÉ ORTEGA Y GASSET"
      }
    ]
  },
  {
    "id": "feria-24",
    "title": "FERIA COLEGIO NICOLAS ESGUERRA",
    "description": "Se proporcionó información general a 43 estudiantes de la Institución Nicolas Esguerra, quienes consultaron sobre los procesos de admisión, la oferta académica y otros aspectos relacionados con nuestra Universidad.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-06/WhatsApp%20Image%202024-06-07%20at%2009.57.44%20%281%29.jpeg",
        "alt": "FERIA COLEGIO NICOLAS ESGUERRA"
      },
      {
        "path": "/ferias-universitarias/2024-06/WhatsApp%20Image%202024-06-07%20at%2009.57.44.jpeg",
        "alt": "FERIA COLEGIO NICOLAS ESGUERRA"
      }
    ]
  },
  {
    "id": "feria-25",
    "title": "FERIA COLEGIO AGUSTINIANO SALITRE",
    "description": "Se brindo información general a 39 estudiantes de la institución donde preguntaron por procesos de admisión, oferta académica y todo lo relacionado con nuestra institución.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-06/WhatsApp%20Image%202024-06-07%20at%2010.56.37.jpeg",
        "alt": "FERIA COLEGIO AGUSTINIANO SALITRE"
      },
      {
        "path": "/ferias-universitarias/2024-06/WhatsApp%20Image%202024-06-07%20at%2010.56.54.jpeg",
        "alt": "FERIA COLEGIO AGUSTINIANO SALITRE"
      }
    ]
  },
  {
    "id": "feria-26",
    "title": "FERIA UNIVERSITARIA COLEGIO LA AMISTAD",
    "description": "Se asistió a la Feria Universitaria del Colegio la Amistad donde se brindo información de los procesos de inscripción, oferta académica e información general a 90 estudiantes de esta institución",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-06/WhatsApp%20Image%202024-05-31%20at%2016.50.55.jpeg",
        "alt": "FERIA UNIVERSITARIA COLEGIO LA AMISTAD"
      },
      {
        "path": "/ferias-universitarias/2024-06/WhatsApp%20Image%202024-05-31%20at%2016.50.54.jpeg",
        "alt": "FERIA UNIVERSITARIA COLEGIO LA AMISTAD"
      }
    ]
  },
  {
    "id": "feria-27",
    "title": "FERIA UNIVERSITARIA COLEGIO CLARETEANO BOSA",
    "description": "Se brindo información a estudiantes de esta institución sobre procesos de admisión, oferta académica, cursos de idiomas que ofrece la Universidad distrital a 43 estudiantes.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-05/WhatsApp%20Image%202024-05-24%20at%2011.08.04.jpeg",
        "alt": "FERIA UNIVERSITARIA COLEGIO CLARETEANO BOSA"
      }
    ]
  },
  {
    "id": "feria-28",
    "title": "FERIA UNIVERSITARIA COLEGIO NUESTRA SEÑORA DE LA SABIDURÍA",
    "description": "La Universidad Distrital realizo la visita al Colegio Nuestra Señora de la Sabiduría donde se le brindo la Información de las carreras que se ofertan en nuestra institución, procesos de admisión e información mas relevante como cursos de idiomas y libres a 30 estudiantes de esta institución.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-05/WhatsApp%20Image%202024-05-10%20at%2010.28.41.jpeg",
        "alt": "FERIA UNIVERSITARIA COLEGIO NUESTRA SEÑORA DE LA SABIDURÍA"
      }
    ]
  },
  {
    "id": "feria-29",
    "title": "FERIA UNIVERSITARIA COLEGIO JUAN LUIS LONDOÑO DE LA SALLE USME",
    "description": "La Universidad Distrital estuvo presente en la Feria realizada por el colegio Juan Luis Londoño de la Salle en la Localidad de USME donde se brindo la información de la oferta académica proceso de admisiones a 51 estudiantes participantes en este espacio de información.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-05/WhatsApp%20Image%202024-05-02%20at%2008.06.28%20%282%29.jpeg",
        "alt": "FERIA UNIVERSITARIA COLEGIO JUAN LUIS LONDOÑO DE LA SALLE USME"
      }
    ]
  },
  {
    "id": "feria-30",
    "title": "FERIA SUPERCADE MOVIL LOCALIDAD DE ENGATIVA",
    "description": "Se brindo información de la Universidad Distrital a 53 ciudadanos de la Localidad de Engativa, donde se explico los proceso de admisión e información de la Universidad.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-05/WhatsApp%20Image%202024-05-02%20at%2014.26.57.jpeg",
        "alt": "FERIA SUPERCADE MOVIL LOCALIDAD DE ENGATIVA"
      },
      {
        "path": "/ferias-universitarias/2024-05/WhatsApp%20Image%202024-05-02%20at%2016.20.49.jpeg",
        "alt": "FERIA SUPERCADE MOVIL LOCALIDAD DE ENGATIVA"
      }
    ]
  },
  {
    "id": "feria-31",
    "title": "FERIA SUPERCADE MOVIL LOCALIDAD DE USME",
    "description": "La Universidad Distrital Francisco José de Caldas participó en la Feria de Servicios de la Localidad de Usme los días 4 y 5 de abril donde se brindo información de los procesos de admisión e información general a 50 ciudadanos interesados en los servicios de nuestra alma mater.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-04/WhatsApp%20Image%202024-04-05%20at%2008.55.25%20%281%29.jpeg",
        "alt": "FERIA SUPERCADE MOVIL LOCALIDAD DE USME"
      },
      {
        "path": "/ferias-universitarias/2024-04/WhatsApp%20Image%202024-04-08%20at%2012.58.02.jpeg",
        "alt": "FERIA SUPERCADE MOVIL LOCALIDAD DE USME"
      }
    ]
  },
  {
    "id": "feria-32",
    "title": "VISITA FACULTAD DE INGENIERÍA",
    "description": "Recibimos la visita del IED Campo Alegre con una asistencia de 40 estudiantes a los cuales se les brindo un recorrido por la sede y una charla del proceso de inscripción y admisión.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-03/WhatsApp%20Image%202024-03-21%20at%2009.22.08.jpeg",
        "alt": "VISITA FACULTAD DE INGENIERÍA"
      },
      {
        "path": "/ferias-universitarias/2024-03/WhatsApp%20Image%202024-03-21%20at%2009.21.30.jpeg",
        "alt": "VISITA FACULTAD DE INGENIERÍA"
      }
    ]
  },
  {
    "id": "feria-33",
    "title": "FERIA SUPERCADE MOVIL LOCALIDAD DE SUBA",
    "description": "El día 8 de marzo se realizó el apoyo en la Feria de Servicios en la Localidad de Suba suministrando información a 30 ciudadanos interesados en la Universidad Distrital Francisco José de Caldas.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-03/WhatsApp%20Image%202024-03-10%20at%2010.04.02%20PM.jpeg",
        "alt": "FERIA SUPERCADE MOVIL LOCALIDAD DE SUBA"
      },
      {
        "path": "/ferias-universitarias/2024-03/WhatsApp%20Image%202024-03-10%20at%209.58.20%20PM.jpeg",
        "alt": "FERIA SUPERCADE MOVIL LOCALIDAD DE SUBA"
      }
    ]
  },
  {
    "id": "feria-34",
    "title": "FERIA SUPERCADE MOVIL LOCALIDAD DE BOSA",
    "description": "La Universidad participo en la feria de servicios de la localidad de bosa el día 29 de Febrero y 1 de Marzo en donde se brindo información de la oferta académica, procesos de admisión e información general de la Universidad.",
    "year": "2024",
    "images": [
      {
        "path": "/ferias-universitarias/2024-03/WhatsApp%20Image%202024-03-08%20at%2009.23.05.jpeg",
        "alt": "FERIA SUPERCADE MOVIL LOCALIDAD DE BOSA"
      },
      {
        "path": "/ferias-universitarias/2024-03/WhatsApp%20Image%202024-03-04%20at%207.43.53%20AM%20%281%29.jpeg",
        "alt": "FERIA SUPERCADE MOVIL LOCALIDAD DE BOSA"
      }
    ]
  },
  {
    "id": "feria-35",
    "title": "Feria Educativa Asociación Cristiana de Jóvenes",
    "description": "Participación en la Feria Educativa de la Asociación Cristiana de Jóvenes ACJ-YMCA, realizada el día viernes 24 de noviembre en las instalaciones de la asociación en la localidad de Teusaquillo.",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-11/FERIA%20AC%20YMC4.jpg",
        "alt": "Feria ACJ"
      },
      {
        "path": "/ferias-universitarias/2023-11/FERIA%20AC%20YMC3.jpg",
        "alt": "Feria ACJ YMC"
      },
      {
        "path": "/ferias-universitarias/2023-11/FERIA%20AC%20YMC.jpg",
        "alt": "Feria educativa YMC"
      },
      {
        "path": "/ferias-universitarias/2023-11/FERIA%20AC%20YMC2.jpg",
        "alt": "Localidad Teusaquillo"
      }
    ]
  },
  {
    "id": "feria-36",
    "title": "Charla de Orientación Colegio Alfonso Reyes Echandía",
    "description": "Visita a las instalaciones del Colegio Alfonso Reyes Echandía de la localidad de Bosa, el día martes 14 de noviembre para charla de orientación proceso admisiones a los estudiantes de la institución.",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-11/Colegio%20Alfonso%20Reyes4.jpg",
        "alt": "Visita al Colegio Alfonso Reyes"
      },
      {
        "path": "/ferias-universitarias/2023-11/Colegio%20Alfonso%20Reyes1.jpg",
        "alt": "Charla de Orientación"
      },
      {
        "path": "/ferias-universitarias/2023-11/Colegio%20Alfonso%20Reyes3.jpg",
        "alt": "Charla proceso admisones"
      },
      {
        "path": "/ferias-universitarias/2023-11/Colegio%20Alfonso%20Reyes6.jpg",
        "alt": "Estudiantes Colegio Alfonso Reyes Echandia"
      },
      {
        "path": "/ferias-universitarias/2023-11/Colegio%20Alfonso%20Reyes2.jpg",
        "alt": "Visita charla orientacion"
      }
    ]
  },
  {
    "id": "feria-37",
    "title": "Visita Del Colegio Pedro de Heredia",
    "description": "Visita de los estudiantes del Colegio Pedro de Heredia el día martes 14 de noviembre a las instalaciones de la Facultad de Ciencias y Educación Sede Macarena",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-11/Visita%20Sede%20Macarena3.jpg",
        "alt": "Visita Colegio Pedro de Heredia"
      },
      {
        "path": "/ferias-universitarias/2023-11/Visita%20sede%20Macarena2.jpg",
        "alt": "Charla de Orientacion oderta academica"
      },
      {
        "path": "/ferias-universitarias/2023-11/Visita%20sede%20Macarena1.jpg",
        "alt": "Visita sede Macarena"
      }
    ]
  },
  {
    "id": "feria-38",
    "title": "Feria de Servicios localidad Tunjuelito",
    "description": "Feria de Servicios Supercade Móvil en la localidad de Tunjuelito, realizada el día viernes 10 de noviembre en la plazoleta del centro comercial Ciudad Tunal",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-11/Feria%20Supercade.jpg",
        "alt": "Feria Servicios Localidad Tunjuelito"
      }
    ]
  },
  {
    "id": "feria-39",
    "title": "Feria Virtual Universitaria Secretaria de Educación Boyaca",
    "description": "El día jueves 9 de noviembre la Universidad Distrital participó en la Feria Virtual Universitaria organizada por la Secretaria de Educación Boyacá.",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-11/Feria%20Virtual%20Boyaca2.jpg",
        "alt": "Feria Universitaria Virtual Boyaca"
      },
      {
        "path": "/ferias-universitarias/2023-11/Feria%20Virtual%20Boyaca1.jpg",
        "alt": "Feria virtual Secretaria educación Boyaca"
      }
    ]
  },
  {
    "id": "feria-40",
    "title": "Feria Secretaria Educación Municipio de Zipaquirá",
    "description": "El viernes 03 de noviembre la Universidad Distrital Participó en la Feria de la Secretaria Educación del Municipio de Zipaquirá la cual se llevo acabo en el Coliseo Arena de la Sal.",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-11/Zipaquira1.jpg",
        "alt": "Participacion equipo AQRAC"
      },
      {
        "path": "/ferias-universitarias/2023-11/Zipaquira3.jpg",
        "alt": "Estudiantes municipio de zipaquira"
      },
      {
        "path": "/ferias-universitarias/2023-11/Zipaquira4.jpg",
        "alt": "Coliseo de Arena"
      },
      {
        "path": "/ferias-universitarias/2023-11/Zipaquira2.jpg",
        "alt": "Feria Municipio zipaquira"
      }
    ]
  },
  {
    "id": "feria-41",
    "title": "Feria Estudiantil Jóvenes con Energia 2023",
    "description": "Participación en la Feria Estudiantil Jóvenes Con Energía 2023 el día viernes 03 de noviembre realizada en la instalaciones de la cámara de comercio sede kennedy.",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-11/Kennedy1.jpg",
        "alt": "Feria Jovenes con Energia"
      },
      {
        "path": "/ferias-universitarias/2023-11/Kennedy3.jpg",
        "alt": "Feria Sede Camara de Comercio Kennedy"
      },
      {
        "path": "/ferias-universitarias/2023-11/Kennedy4.jpg",
        "alt": "Localidad de Kennedy"
      },
      {
        "path": "/ferias-universitarias/2023-11/Kennedy5.jpg",
        "alt": "Feria Universitaria"
      }
    ]
  },
  {
    "id": "feria-42",
    "title": "Feria Colegio José Acevedo y Gómez",
    "description": "Participación en Feria Universitaria del Colegio José Acevedo y Gómez - IED Localidad San Cristobal, el día miércoles 01 de noviembre",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-11/Colegio%20Jose%20Acevedo4.jpg",
        "alt": "Feria universitaria"
      },
      {
        "path": "/ferias-universitarias/2023-11/Colegio%20Jose%20Acevedo3.jpg",
        "alt": "Colegio Jose Acevedo"
      },
      {
        "path": "/ferias-universitarias/2023-11/Colegio%20Jose%20Acevedo2.jpg",
        "alt": "Localidad San Cristobal"
      },
      {
        "path": "/ferias-universitarias/2023-11/Colegio%20Jose%20Acevedo1.jpg",
        "alt": "Atencion UD en feria"
      }
    ]
  },
  {
    "id": "feria-43",
    "title": "Charla de Orientación Instituto Técnico Republica de Guatemala",
    "description": "Visita a las instalaciones del Colegio Instituto Técnico Republica de Guatemala de la localidad de Engativá, el día lunes 30 de octubre para charla de orientación a los estudiantes de grado once de la institución.",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-10/Rep%20Guatemala3.jpg",
        "alt": "Charla de orientacion"
      },
      {
        "path": "/ferias-universitarias/2023-10/Rep%20Guatemala4.jpg",
        "alt": "Visita Colegio Republica de Guatemala"
      },
      {
        "path": "/ferias-universitarias/2023-10/Rep%20Guatemala2.jpg",
        "alt": "orientacion equipo AQRAC"
      },
      {
        "path": "/ferias-universitarias/2023-10/Rep%20Guatemala1.jpg",
        "alt": "Colegio localidad Engativa"
      }
    ]
  },
  {
    "id": "feria-44",
    "title": "Semana de la Juventud Usme 2023",
    "description": "Participación en la Feria Universitaria realizada en la Institución Educativa Diego Montaña Cuellar, el día lunes 30 de octubre, dentro del marco de la celebración de la semana de la juventud Usme 2023.",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-10/Feria%20Usme2.jpg",
        "alt": "Semana de la Juventud Usme"
      },
      {
        "path": "/ferias-universitarias/2023-10/Feria%20Usme1.jpg",
        "alt": "Feria Colegio Diego Montaña"
      }
    ]
  },
  {
    "id": "feria-45",
    "title": "Feria Universitaria Instituto Técnico Juan del Corral",
    "description": "Participación en la Feria Universitaria del Instituto Técnico Juan del Corral de la localidad de Engativá, el día miércoles 25 de octubre.",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-10/Juan%20del%20Corral1.jpg",
        "alt": "Feria Colegio Juan del Corral"
      },
      {
        "path": "/ferias-universitarias/2023-10/Juan%20del%20Corral2.jpg",
        "alt": "Localidad Engativa"
      },
      {
        "path": "/ferias-universitarias/2023-10/Juan%20del%20Corral3.jpg",
        "alt": "Atencion Feria"
      }
    ]
  },
  {
    "id": "feria-46",
    "title": "Charla de Orientación Colegio Ciudad Chengdú",
    "description": "Visita a las instalaciones del Colegio Ciudad Chengdú de la localidad de Usme, el día Lunes 23 de octubre para Charla de Orientación a los estudiantes de la institución.",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-10/Colegio%20Chengdu1.jpg",
        "alt": "Visita al Colegio Chengdu"
      },
      {
        "path": "/ferias-universitarias/2023-10/Colegio%20chengdu2.jpg",
        "alt": "Charla de Orientación"
      },
      {
        "path": "/ferias-universitarias/2023-10/Colegio%20chengdu3.jpg",
        "alt": "Localidad Usme"
      }
    ]
  },
  {
    "id": "feria-47",
    "title": "Visita del Colegio El Paraiso de Manuela Beltrán",
    "description": "Visita estudiantes de grado 11 del Colegio El Paraiso de Manuela Beltrán a las instalaciones de la Sede Bosa Porvenir el día viernes 20 de octubre",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-10/Colegio%20Manuela%20Beltran1.jpg",
        "alt": "Charla de Orientacion"
      },
      {
        "path": "/ferias-universitarias/2023-10/Manuela%20Beltran4.jpg",
        "alt": "Visita Sede Bosa Porvenir"
      },
      {
        "path": "/ferias-universitarias/2023-10/Manuela%20Beltran2.jpg",
        "alt": "Recorrido por la sede"
      },
      {
        "path": "/ferias-universitarias/2023-10/Manuela%20Beltran7.jpg",
        "alt": "Visita Colegio el Paraiso Manuela Beltran"
      },
      {
        "path": "/ferias-universitarias/2023-10/Manuela%20Beltran5.jpg",
        "alt": "Visita Colegio"
      },
      {
        "path": "/ferias-universitarias/2023-10/Manuela%20Beltran6.jpg",
        "alt": "Recorridos"
      }
    ]
  },
  {
    "id": "feria-48",
    "title": "Charla de Orientación Centro de integración del Norte CIEN",
    "description": "Visita a las instalaciones del Centro de Integración Educativa del Norte -CIEN de la localidad de Suba, el día viernes 20 de octubre para charla de orientación a los estudiantes de la institución.",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-10/Colegio%20cien4.jpg",
        "alt": "Charla de Orientacion"
      },
      {
        "path": "/ferias-universitarias/2023-10/Colegio%20Cien1.jpg",
        "alt": "Visita al colegio CIen"
      },
      {
        "path": "/ferias-universitarias/2023-10/Colegio%20Cien3.jpg",
        "alt": "Colegio Localidad Suba"
      }
    ]
  },
  {
    "id": "feria-49",
    "title": "Charla de Orientación Colegio Jaime Hernando Garzón Forero",
    "description": "Visita a las instalaciones del Colegio Jaime Hernando Garzón Forero el día jueves 19 de octubre para charla de orientación a los estudiantes de la institución.",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-10/Colegio%20jaime%20Garzon2.jpg",
        "alt": "Charla orientación"
      },
      {
        "path": "/ferias-universitarias/2023-10/Colegio%20Jaime%20Garzon1.jpg",
        "alt": "Colegio Jaime Hernando Garzon"
      },
      {
        "path": "/ferias-universitarias/2023-10/Colegio%20jaime%20Garzon3.jpg",
        "alt": "Visita 19 octubre"
      }
    ]
  },
  {
    "id": "feria-50",
    "title": "Charla de Orientación Colegio Santiago de las Atalayas",
    "description": "Visita a las instalaciones del Colegio Santiago de las Atalayas de la localidad de Bosa, el día miércoles 18 de octubre para charla de orientación a los estudiantes de grado 11 de la institución.",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-10/Atalaya2.jpg",
        "alt": "Charla de orientación"
      },
      {
        "path": "/ferias-universitarias/2023-10/Atalaya4.jpg",
        "alt": "Colegio Santiago de las Atalayas"
      },
      {
        "path": "/ferias-universitarias/2023-10/Atalaya3.jpg",
        "alt": "Localidad Bosa"
      },
      {
        "path": "/ferias-universitarias/2023-10/Atalaya5.jpg",
        "alt": "Visita 18 octubre"
      }
    ]
  },
  {
    "id": "feria-51",
    "title": "Visita a Sede Bosa Porvenir",
    "description": "Visita de los estudiantes de los Colegios Leonardo Posada Pedraza y El Nogal IED Ciudad Bolívar, el día sábado 07 de octubre a las instalaciones de la sede Bosa Porvenir, donde recibieron información de la oferta académica de la Universidad y realizaron recorrido por la sede.",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-10/Visita%20Bosa%20Porvenir.jpg",
        "alt": "Visita sede bosa porvenir"
      },
      {
        "path": "/ferias-universitarias/2023-10/Bosa%20Porvenir4.jpg",
        "alt": "Estudiantes Colegio Leonardo Posada"
      },
      {
        "path": "/ferias-universitarias/2023-10/Visita%20Bosa%20Porvenir2.jpg",
        "alt": "Estudiantes Colegio el Nogal"
      },
      {
        "path": "/ferias-universitarias/2023-10/Visita%20Bosa%20Porvenir3.jpg",
        "alt": "Recorrido por la sede"
      }
    ]
  },
  {
    "id": "feria-52",
    "title": "Visita al Colegio La Giralda IED",
    "description": "Visita a las instalaciones del Colegio la Giralda IED de la localidad de Santa Fé, el día viernes 06 de octubre para brindar charla de orientación y oferta académica de la Universidad a los estudiantes de la institución.",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-10/Giralda1.jpg",
        "alt": "charla oferta academica"
      },
      {
        "path": "/ferias-universitarias/2023-10/Giralda2.jpg",
        "alt": "Visita Colegio la Giralda"
      }
    ]
  },
  {
    "id": "feria-53",
    "title": "Feria de Servicios Localidad Chapinero",
    "description": "Participación en la Feria de Servicios Supercade Localidad de Chapinero los días jueves 05 y viernes 06 de octubre realizada en la Plaza de Lourdes",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-10/Feria%20chapinero3.jpg",
        "alt": "stand ud"
      },
      {
        "path": "/ferias-universitarias/2023-10/Feria%20Chapinero1.jpg",
        "alt": "Feria Servicios Supercade"
      },
      {
        "path": "/ferias-universitarias/2023-10/Feria%20Chapinero2.jpg",
        "alt": "Feria Localidad Chapinero"
      },
      {
        "path": "/ferias-universitarias/2023-10/chapinero2.jpg",
        "alt": "Feria plaza de Lourdes"
      },
      {
        "path": "/ferias-universitarias/2023-10/Chapinero1.jpg",
        "alt": "Stand de atención AQRAC"
      }
    ]
  },
  {
    "id": "feria-54",
    "title": "Visita Colegio El Nogal",
    "description": "Visita de los estudiantes del Colegio El Nogal I.E.D de Ciudad Bolívar el día jueves 05 de octubre a las instalaciones de la Sede Facultad Tecnológica, donde realizaron recorrido por las instalaciones y recibieron charla de orientación oferta académica.",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-10/Visita%20colegio%20el%20nogal1.jpg",
        "alt": "Visita colegio el nogal"
      },
      {
        "path": "/ferias-universitarias/2023-10/Visita%20Colegio%20el%20Nogal2.jpg",
        "alt": "Visita a la Facultad Tecnologica"
      },
      {
        "path": "/ferias-universitarias/2023-10/Visita%20colegio%20el%20nogal3.jpg",
        "alt": "Estudiantes Colegio el Nogal"
      },
      {
        "path": "/ferias-universitarias/2023-10/Visita%20colegio%20el%20nogal5.jpg",
        "alt": "Recorrido por la sede"
      }
    ]
  },
  {
    "id": "feria-55",
    "title": "Visita al Colegio Santísimo Rosario",
    "description": "Visita a las instalaciones del Colegio Santisimo Rosario, donde se brindo a los estudiantes charla de orientación oferta académica Universidad Distrital el día jueves 05 de octubre",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-10/Colegio%20Santisimo1.jpg",
        "alt": "Colegio Santisimo Rosario"
      },
      {
        "path": "/ferias-universitarias/2023-10/Colegio%20Santisimo2.jpg",
        "alt": "Charla de orientacion"
      },
      {
        "path": "/ferias-universitarias/2023-10/Colegio%20Santisimo3.jpg",
        "alt": "Visita Instalaciones colegio"
      }
    ]
  },
  {
    "id": "feria-56",
    "title": "Visita Colegio de Zipacon",
    "description": "Visita de los estudiantes del Colegio de Zipacon a las instalaciones de la Sede Macarena Facultad de Ciencias y Educación el día miércoles 04 de octubre",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-10/Visita%20Colegio%20Zipacon1.jpg",
        "alt": "Colegio Zipacon"
      },
      {
        "path": "/ferias-universitarias/2023-10/Visita%20colegio%20zipacon3.jpg",
        "alt": "Charla orientación"
      }
    ]
  },
  {
    "id": "feria-57",
    "title": "Feria Colegio Arborizadora Baja IED",
    "description": "Feria universitaria en las instalaciones del Colegio Arborizadora Baja IED de la localidad de Ciudad Bolívar, el día martes 03 de octubre",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-10/Feria%20arborizadora1.jpg",
        "alt": "Feria Colegio Arborizadora Baja"
      },
      {
        "path": "/ferias-universitarias/2023-10/Feria%20arborizadora2.jpg",
        "alt": "Feria universitaria"
      },
      {
        "path": "/ferias-universitarias/2023-10/Feria%20arborizadora3.jpg",
        "alt": "Localidad Ciudad Bolivar"
      }
    ]
  },
  {
    "id": "feria-58",
    "title": "Feria Colegio Hernando Duran Dussan",
    "description": "Feria en el Colegio Hernando Durán Dussan I.E.D de la localidad de Kennedy realizada el día jueves 28 de septiembre, dentro del marco del evento \"Encuentros de entidades de educación Superior 2023\"",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-09/Dussan2.jpg",
        "alt": "Colegio Hernando Duran Dussan"
      },
      {
        "path": "/ferias-universitarias/2023-09/Dussan1.jpg",
        "alt": "Colegio Localidad Kennedy"
      },
      {
        "path": "/ferias-universitarias/2023-10/Olga1.jpg",
        "alt": "Feria Universitaria"
      },
      {
        "path": "/ferias-universitarias/2023-10/Olga2.jpg",
        "alt": "Estudiantes colegio Hernando Dussan"
      }
    ]
  },
  {
    "id": "feria-59",
    "title": "Feria Universitaria Alcaldia de Usme",
    "description": "Participación en la feria universitaria realizada el día 28 de septiembre, en el auditorio de la alcaldía local de Usme",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-10/USME1.jpg",
        "alt": "Feria Usme"
      },
      {
        "path": "/ferias-universitarias/2023-10/USME2.jpg",
        "alt": "Feria Alcaldia de Usme"
      }
    ]
  },
  {
    "id": "feria-60",
    "title": "Feria Colegio Heladía Mejía",
    "description": "Feria Universitaria en las instalaciones del Colegio Heladía Mejía el día miércoles 27 de septiembre.Evento realizado dentro del marco \"la U en Barrios Unidos 2023\"",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-09/Colegio%20Heladia2.jpg",
        "alt": "Colegio Heladia Mejia"
      },
      {
        "path": "/ferias-universitarias/2023-09/Colegio%20Heladia1.jpg",
        "alt": "Feria \"la U en Barrios Unidos 2023\""
      }
    ]
  },
  {
    "id": "feria-61",
    "title": "Feria Colegio Inem Santiago Pérez",
    "description": "Participación de la Universidad Distrital en el evento \"Encuentros de entidades de Educación Superior 2023\" realizada en el Colegio Inem Santiago Pérez de la localidad de Tunjuelito",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-09/Colegio%20Inem1.jpg",
        "alt": "Feria Colegio Inem"
      },
      {
        "path": "/ferias-universitarias/2023-09/Colegio%20Inem2.jpg",
        "alt": "Localidad de Tunjuelito"
      },
      {
        "path": "/ferias-universitarias/2023-09/Colegio%20Inem4.jpg",
        "alt": "Colegio Inem"
      },
      {
        "path": "/ferias-universitarias/2023-09/Colegio%20Inem3.jpg",
        "alt": "Feria educacion superior 2023"
      }
    ]
  },
  {
    "id": "feria-62",
    "title": "Visita Colegio Roberto Velandia",
    "description": "Visita de los estudiantes de grado Once del Colegio Roberto Velandia del Municipio de Mosquera a las instalaciones de la Facultad de Ciencias y Educación Sede Macarena los días 25 y 26 de septiembre",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-09/Visita%20Macarena4.jpg",
        "alt": "Visita Colegio Roberto Velandia"
      },
      {
        "path": "/ferias-universitarias/2023-09/Visita%20Macarena2.jpg",
        "alt": "Visita Sede Macarena"
      },
      {
        "path": "/ferias-universitarias/2023-09/Visita%20Macarena3.jpg",
        "alt": "Visita Colegio Municipio de Mosquera"
      },
      {
        "path": "/ferias-universitarias/2023-09/Macarena1.jpg",
        "alt": "Segundo dia de visita"
      },
      {
        "path": "/ferias-universitarias/2023-09/Macarena2.jpg",
        "alt": "Segundo grupo Colegio Roberto velandia"
      }
    ]
  },
  {
    "id": "feria-63",
    "title": "Visita del Colegio Fanny Mikey",
    "description": "El lunes 25 de septiembre se atendió la visita de los estudiantes del Colegio Fanny Mikey en las instalaciones de la Facultad Tecnológica, donde recibieron charla de oferta académica y se les realizo recorrido por la sede.",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-09/Fanny%20Mikey1.jpg",
        "alt": "Charla Oferta academica"
      },
      {
        "path": "/ferias-universitarias/2023-09/Fanny%20Mikey6.jpg",
        "alt": "Reunion Auditorio"
      },
      {
        "path": "/ferias-universitarias/2023-09/Fanny%20Mikey2.jpg",
        "alt": "Visita Sede Fac Tecnologica"
      },
      {
        "path": "/ferias-universitarias/2023-09/Fanny%20Mikey3.jpg",
        "alt": "Visita Colegio Fanny Mikey"
      },
      {
        "path": "/ferias-universitarias/2023-09/Fanny%20Mikey7.jpg",
        "alt": "Recorrido por la sede"
      },
      {
        "path": "/ferias-universitarias/2023-09/Fanny%20Mikey5.jpg",
        "alt": "Visita Colegio Fanny Mikey"
      }
    ]
  },
  {
    "id": "feria-64",
    "title": "Feria Colegio Técnico Aldermar Rojas Plazas",
    "description": "El pasado viernes 22 de septiembre se realizó la feria educativa \"La educación en primer Lugar San Cristobal por una educación sin limites\", realizada en el Colegio Técnico Aldemar Rojas Plazas CED",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-09/Colegio%20Aldemar1.jpg",
        "alt": "Colegio Tecnico Aldemar Rojas"
      },
      {
        "path": "/ferias-universitarias/2023-09/Colegio%20Aldemar2.jpg",
        "alt": "Localidad San Cristobal"
      }
    ]
  },
  {
    "id": "feria-65",
    "title": "Feria Colegio Lazarillo de Tormes",
    "description": "Participación de la Universidad en el evento \"Encuentros de Entidades de Educación Superior 2023\" realizada en las instalaciones del Colegio Lazarillo de Tormes de la localidad de Kennedy el día jueves 21 de septiembre.",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-09/Lazarillo3.jpg",
        "alt": "Colegio Lazarillo de Tormes"
      },
      {
        "path": "/ferias-universitarias/2023-09/Lazarillo1.jpg",
        "alt": "Encuentros de educacion superior"
      },
      {
        "path": "/ferias-universitarias/2023-09/Lazarillo2.jpg",
        "alt": "Localidad de Kennedy"
      }
    ]
  },
  {
    "id": "feria-66",
    "title": "Feria Colegio Rafael Bernal",
    "description": "El miércoles 20 de septiembre se llevo acabo la feria universitaria en el Colegio Rafael Bernal, dentro del marco del evento \"La U en Barrios Unidos 2023\", en la cual la Universidad Distrital ha participado de estas ferias.",
    "year": "2023",
    "images": [
      {
        "path": "/ferias-universitarias/2023-09/Rafael%20bernal4.jpg",
        "alt": "Stand UD en feria"
      },
      {
        "path": "/ferias-universitarias/2023-09/Rafael%20bernal1.jpg",
        "alt": "Colegio Rafael Bernal"
      },
      {
        "path": "/ferias-universitarias/2023-09/Rafael%20bernal2.jpg",
        "alt": "Feria Barrios Unidos"
      }
    ]
  }
] as const satisfies readonly FairEvent[];

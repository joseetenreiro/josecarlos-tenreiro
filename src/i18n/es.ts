import type { Dictionary } from "./en";

export const es: Dictionary = {
  meta: {
    siteTitle: "José Carlos Tenreiro · Ingeniero de Telecomunicación y ML",
    description:
      "Ingeniero de Telecomunicación que trabaja en radar, sensado y sistemas de comunicación, y usa el machine learning para que decidan mejor.",
  },
  nav: {
    label: "Principal",
    work: "Proyectos",
    about: "Sobre mí",
    contact: "Contacto",
    language: "Idioma",
  },
  home: {
    eyebrow: "De la antena a la decisión · Madrid",
    titleLine1: "Ingeniería de Telecomunicación.",
    titleLine2: "Radar y machine learning.",
    lede:
      "Soy José Carlos Tenreiro. Me interesan los sistemas de radar, sensado y comunicaciones, y uso el machine learning para que tomen mejores decisiones. Estudio el Máster MUIT (intensificación en Machine Learning) en la ETSIT‑UPM, tras cursar la intensificación en Sistemas de Telecomunicación en el grado.",
    ctaWork: "Ver proyectos",
    ctaCv: "Descargar CV",
    readouts: [
      { label: "Nota del TFG", value: "10", suffix: "/10" },
      { label: "GPA · ETSIT-UPM", value: "3,1", suffix: "/4" },
      { label: "Erasmus+", text: "Łódź · 2025–26" },
      { label: "Busco", text: "Prácticas en ML" },
    ],
    workEyebrow: "Proyectos",
    workTitle: "Lo que he construido",
    contactTitle: "Hablemos.",
    contactText:
      "Busco prácticas en machine learning o IA generativa. Si crees que puedo encajar en tu equipo, escríbeme.",
    contactCta: "Contactar",
  },
  work: {
    title: "Proyectos",
    lede:
      "Proyectos de radar, procesado de señal y machine learning. Cada uno tiene un vídeo corto de introducción y, cuando la hay, una demo para probar.",
    inProgress: "En curso",
    liveDemo: "Demo en vivo",
    caseStudy: "Ver proyecto",
  },
  project: {
    back: "← Todos los proyectos",
    year: "Año",
    role: "Contexto",
    status: "Estado",
    statusDone: "Terminado",
    statusWip: "En curso",
    supervisors: "Tutores",
    team: "Equipo",
    github: "Ver el código en GitHub",
    demo: "Probar la demo en vivo",
    intro: "Vídeo de introducción",
    videoSoon: "Vídeo de introducción próximamente",
    videoSoonText: "Estoy preparando un vídeo corto que explica este proyecto.",
    highlights: "Cifras clave",
    gallery: "Más del proyecto",
    galleryHint: "Pulsa una imagen para ampliarla.",
    enlarge: "Ampliar imagen",
    close: "Cerrar",
    next: "Siguiente proyecto",
  },
  about: {
    title: "Sobre mí",
    photoAlt: "Retrato de José Carlos Tenreiro",
    lede:
      "Me gusta entender los sistemas de principio a fin: de la antena a la decisión.",
    body: [
      "Lo que más me atrae es la ingeniería de sistemas: cómo se construye un radar, una red de sensado o un enlace de radio, y cómo cada bloque —la forma de onda, las antenas, la detección, el seguimiento— condiciona el resultado. Mi TFG fue justo eso: usar una señal 5G como radar para detectar y seguir vehículos en calles reales.",
      "Veo el machine learning como un medio, no como un fin. Es lo que permite que estos sistemas decidan mejor a partir de datos con ruido: reconocer qué señal hay en el aire, separar los objetivos reales del clutter o seguirlos mientras se mueven. Por eso elegí la intensificación en Machine Learning del máster.",
      "Pasé un curso completo de Erasmus+ en la Universidad Tecnológica de Łódź, en Polonia, donde hice el TFG en inglés. Me gusta convertir los modelos en herramientas que otros puedan usar, como la demo de mi clasificador de señales de radio.",
    ],
    chainTitle: "De la antena a la decisión",
    chain: [
      { title: "Antena", text: "llega la onda" },
      { title: "Señal", text: "muestras I/Q" },
      { title: "Procesado", text: "detección, clustering, seguimiento" },
      { title: "Machine learning", text: "variables → modelo" },
      { title: "Decisión", text: "qué hay ahí fuera" },
    ],
    interestsTitle: "Lo que me interesa",
    interests: [
      { icon: "radar", title: "Radar e ISAC", text: "Sensado y comunicación integrados: redes que además perciben su entorno." },
      { icon: "constellation", title: "Sistemas de comunicación", text: "5G NR, OFDM, MIMO y arrays de antenas." },
      { icon: "spectrum", title: "Procesado de señal", text: "Detección CFAR, clustering DBSCAN y seguimiento multiobjetivo con filtros de Kalman." },
      { icon: "network", title: "Machine learning", text: "Como la herramienta que convierte señales en decisiones: de modelos clásicos a agentes con LLM." },
    ],
    educationTitle: "Formación",
    education: [
      { period: "2026 – 2028", title: "Máster en Ingeniería de Telecomunicación (MUIT)", place: "ETSIT-UPM, Madrid", note: "Intensificación en Machine Learning. En curso." },
      { period: "2025 – 2026", title: "Erasmus+", place: "Universidad Tecnológica de Łódź, Polonia", note: "Curso completo y TFG en inglés." },
      { period: "2021 – 2026", title: "Grado en Ingeniería de Tecnologías y Servicios de Telecomunicación", place: "ETSIT-UPM, Madrid", note: "Itinerario de Sistemas de Telecomunicación. TFG calificado con 10." },
    ],
    certsTitle: "Certificaciones",
    certs: [
      { title: "Machine Learning with Python", place: "IBM · Coursera", year: "2026" },
      { title: "State Estimation and Localization for Self-Driving Cars", place: "University of Toronto · Coursera", year: "2026" },
    ],
    skillsTitle: "Herramientas",
    skills: ["Python", "scikit-learn", "MATLAB", "Streamlit", "Git", "LaTeX", "C / C++ / Java"],
    languagesTitle: "Idiomas",
    languages: [
      { name: "Español", level: "Nativo" },
      { name: "Inglés", level: "B2 (TOEIC) · preparando el C1 Advanced" },
      { name: "Francés", level: "Básico" },
    ],
  },
  contact: {
    title: "Contacto",
    lede:
      "Busco prácticas en machine learning o IA generativa. El email es la forma más rápida de contactar conmigo.",
    email: "Email",
    phone: "Teléfono",
    linkedin: "LinkedIn",
    github: "GitHub",
    location: "Ubicación",
    locationValue: "Madrid, España",
    copy: "Copiar",
    copied: "Copiado",
  },
  footer: {
    rights: "Todos los derechos reservados.",
  },
  notFound: {
    title: "Señal perdida.",
    text: "Esta página no existe o ha cambiado de sitio.",
    back: "Volver al inicio",
  },
};

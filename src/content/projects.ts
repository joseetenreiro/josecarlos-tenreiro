import type { Locale } from "@/i18n/config";

type Localized<T> = Record<Locale, T>;

// Imagen del proyecto en public/projects/<slug>/. Se amplía al pulsarla.
export type Figure = {
  src: string;
  width: number;
  height: number;
  alt: Localized<string>;
  caption: Localized<string>;
};

export type Project = {
  slug: string;
  status: "published" | "in-progress";
  year: string;
  kind: Localized<string>;
  title: Localized<string>;
  summary: Localized<string>;
  role: Localized<string>;
  tags: string[];
  cover?: { src: string; alt: Localized<string> };
  badge?: Localized<string>;
  // Vídeo en public/videos/. Sin vídeo, la página muestra «Vídeo próximamente».
  video?: { src: string; poster: string; duration: string; subtitles: Localized<string>; previewStart?: number };
  // Enlaces pequeños de la cabecera del proyecto. Sin demo, no sale el enlace.
  links: { repo?: string; demo?: string };
  highlights: { value: Localized<string>; label: Localized<string> }[];
  // Apartados del proyecto; cada uno puede llevar una imagen al lado.
  sections: { title: Localized<string>; body: Localized<string>; figure?: Figure }[];
  // Resto de imágenes, en la galería del final.
  gallery: Figure[];
  // Tutores (por defecto) o equipo, en la cabecera del proyecto.
  credits?: { name: string; role: Localized<string> }[];
  creditsLabel?: "supervisors" | "team";
};

const isac = "/projects/isac-5g-radar";
const amc = "/projects/radio-signal-classification";
const veld = "/projects/airbus-compliance-agents";

// Orden = orden en la portada y en /work.
export const projects: Project[] = [
  {
    slug: "isac-5g-radar",
    status: "published",
    year: "2026",
    kind: { en: "MATLAB · Bachelor's thesis · 10/10", es: "MATLAB · TFG · 10/10" },
    title: {
      en: "Development of a Simulation Framework for Comparison of Integrated Sensing and Communication System Topologies",
      es: "Desarrollo de un framework de simulación para la comparación de topologías de sistemas de sensado y comunicación integrados",
    },
    summary: {
      en: "An ISAC simulator on real OpenStreetMap streets that compares monostatic and bistatic sensing: CFAR detection, DBSCAN clustering and multi-target tracking.",
      es: "Simulador ISAC sobre calles reales de OpenStreetMap que compara el sensado monoestático y biestático: detección CFAR, clustering DBSCAN y seguimiento multiobjetivo.",
    },
    role: {
      en: "Bachelor's thesis · Łódź University of Technology / ETSIT-UPM",
      es: "TFG · Universidad Tecnológica de Łódź / ETSIT-UPM",
    },
    tags: ["MATLAB", "5G NR", "CFAR", "DBSCAN", "JIPDA", "OpenStreetMap"],
    cover: {
      src: "/videos/isac-5g-radar-cover.jpg",
      alt: {
        en: "The ISAC simulation framework: scenarios and processing chain",
        es: "El framework de simulación ISAC: escenarios y cadena de procesado",
      },
    },
    badge: { en: "Video · 1:40", es: "Vídeo · 1:40" },
    video: {
      src: "/videos/isac-5g-radar.mp4",
      poster: "/videos/isac-5g-radar-cover.jpg",
      duration: "1:40",
      previewStart: 70,
      subtitles: { en: "English subtitles", es: "Subtítulos en inglés" },
    },
    links: { repo: "https://github.com/joseetenreiro/ISAC-Simulation-Framework-5G" },
    credits: [
      { name: "dr inż. Piotr Korbel, prof. ucz.", role: { en: "Łódź University of Technology", es: "Universidad Tecnológica de Łódź" } },
      { name: "Prof. José Manuel Riera Salís", role: { en: "ETSIT-UPM", es: "ETSIT-UPM" } },
    ],
    highlights: [
      { value: { en: "10/10", es: "10/10" }, label: { en: "Thesis grade", es: "Nota del TFG" } },
      { value: { en: "30 GHz", es: "30 GHz" }, label: { en: "5G NR downlink · 50 MHz · 8-element arrays", es: "5G NR de bajada · 50 MHz · arrays de 8 antenas" } },
      { value: { en: "100 %", es: "100 %" }, label: { en: "Targets detected in the baseline validation, both topologies", es: "Objetivos detectados en la validación base, con ambas topologías" } },
      { value: { en: "0.93 m", es: "0,93 m" }, label: { en: "Mean tracking error for the hard target, once isolated", es: "Error medio de seguimiento del objetivo difícil, aislado" } },
    ],
    sections: [
      {
        title: { en: "The idea", es: "La idea" },
        body: {
          en: "Communication and radar grew up as separate technologies, but they rely on the same physics. Integrated Sensing and Communication (ISAC) lets a 5G network reuse its own signals to detect, locate and track passive objects. But performance does not depend only on the waveform or the algorithms: it also depends on the geometry between transmitter, receiver, targets and the surroundings. Where should the receiver go — next to the transmitter (monostatic) or apart from it (bistatic)?",
          es: "Las comunicaciones y el radar crecieron como tecnologías separadas, pero se apoyan en la misma física. El sensado y comunicación integrados (ISAC) permite que una red 5G reutilice sus propias señales para detectar, localizar y seguir objetos pasivos. Pero el rendimiento no depende solo de la forma de onda o de los algoritmos: también de la geometría entre transmisor, receptor, objetivos y entorno. ¿Dónde se pone el receptor: junto al transmisor (monoestático) o separado de él (biestático)?",
        },
        figure: {
          src: `${isac}/video-topologies.jpg`, width: 1600, height: 767,
          alt: { en: "The four ISAC sensing topologies", es: "Las cuatro topologías de sensado ISAC" },
          caption: { en: "The four ISAC sensing topologies. The thesis compares monostatic and bistatic.", es: "Las cuatro topologías de sensado ISAC. El TFG compara la monoestática y la biestática." },
        },
      },
      {
        title: { en: "What I built", es: "Qué construí" },
        body: {
          en: "Starting from a MathWorks reference example, I built a configurable MATLAB framework with a graphical app. A 5G NR downlink waveform at 30 GHz goes through a scattering MIMO channel with moving targets and static scatterers; the response then runs through static-component suppression, Range–AoA maps, 2D CFAR, DBSCAN and multi-target tracking. Every frame stores detections, clusters, tracks and ground truth, so detection and tracking can be judged separately — with the same chain for both topologies.",
          es: "Partiendo de un ejemplo de referencia de MathWorks, construí un framework configurable en MATLAB con aplicación gráfica. Una señal 5G NR de bajada a 30 GHz atraviesa un canal MIMO con objetivos móviles y reflectores estáticos; la respuesta pasa por la supresión de componentes estáticas, los mapas distancia-ángulo, CFAR 2D, DBSCAN y el seguimiento multiobjetivo. Cada fotograma guarda detecciones, clusters, trayectorias y la verdad de referencia, así que la detección y el seguimiento se pueden juzgar por separado, con la misma cadena para ambas topologías.",
        },
        figure: {
          src: `${isac}/tfg-architecture.png`, width: 1084, height: 513,
          alt: { en: "Architecture of the ISAC simulation framework", es: "Arquitectura del framework de simulación ISAC" },
          caption: { en: "Framework architecture: configuration, waveform, channel, processing, tracking and stored outputs.", es: "Arquitectura del framework: configuración, forma de onda, canal, procesado, seguimiento y resultados guardados." },
        },
      },
      {
        title: { en: "Real streets as scenarios", es: "Calles reales como escenario" },
        body: {
          en: "Scenarios are built from OpenStreetMap building footprints, sampled every 2 m: walls become static scatterers that clutter the radar picture, and targets move along realistic paths. The evaluation goes from a controlled synthetic baseline to an open area on the Łódź University of Technology campus and Piotrkowska Street, a narrow urban street canyon.",
          es: "Los escenarios se construyen con los edificios de OpenStreetMap, muestreados cada 2 m: las fachadas se convierten en reflectores estáticos que ensucian la imagen del radar, y los objetivos se mueven por trayectorias realistas. La evaluación va de un caso base sintético controlado a un área abierta del campus de la Universidad Tecnológica de Łódź y a la calle Piotrkowska, una calle urbana estrecha.",
        },
        figure: {
          src: `${isac}/osm-scenario-construction.png`, width: 1882, height: 1303,
          alt: { en: "Building an ISAC scenario from OpenStreetMap", es: "Construcción de un escenario ISAC desde OpenStreetMap" },
          caption: { en: "From OpenStreetMap footprints to a scenario: buildings, region of interest, static scatterers and final layout.", es: "De los edificios de OpenStreetMap al escenario: huellas, zona de interés, reflectores estáticos y montaje final." },
        },
      },
      {
        title: { en: "Seeing is not tracking", es: "Ver no es seguir" },
        body: {
          en: "The baseline validates the whole chain: both topologies detect the targets in 100 % of the frames. The open area brings the first surprise. The monostatic setup sees the targets more often (80 % of frames against 45 %), yet the bistatic one keeps a far more accurate track of the second target: 1.05 m of mean error against 16.32 m. More visibility in the Range–AoA map does not guarantee a better track in the real world.",
          es: "El caso base valida toda la cadena: ambas topologías detectan los objetivos en el 100 % de los fotogramas. El área abierta trae la primera sorpresa. La configuración monoestática ve los objetivos más a menudo (80 % de los fotogramas frente a 45 %), pero la biestática sigue al segundo objetivo con mucha más precisión: 1,05 m de error medio frente a 16,32 m. Ver más en el mapa distancia-ángulo no garantiza seguir mejor en el mundo real.",
        },
        figure: {
          src: `${isac}/tfg-open-area-error.png`, width: 1381, height: 523,
          alt: { en: "Open-area tracking error per frame, monostatic and bistatic", es: "Error de seguimiento por fotograma en el área abierta, monoestático y biestático" },
          caption: { en: "Open area: tracking error per frame. The dashed line is the 8 m tolerance.", es: "Área abierta: error de seguimiento por fotograma. La línea discontinua es la tolerancia de 8 m." },
        },
      },
      {
        title: { en: "The hard case", es: "El caso difícil" },
        body: {
          en: "On Piotrkowska Street one target stays hard to separate and follow. Is it simply invisible? Simulated alone, slower and over a longer sequence, it is detected in 95 % of the frames with 0.93 m of mean error — so no. Sensitivity tests on the trajectory, the receiver position and the bandwidth (35 to 65 MHz) show that no single change fixes it: target coexistence, separability, urban clutter and tracker dynamics act together. No topology wins everywhere; the contribution is a reproducible method to compare them.",
          es: "En la calle Piotrkowska uno de los objetivos sigue siendo difícil de separar y seguir. ¿Es simplemente invisible? Simulado solo, más lento y durante más tiempo, se detecta en el 95 % de los fotogramas con 0,93 m de error medio: no lo es. Las pruebas de sensibilidad sobre la trayectoria, la posición del receptor y el ancho de banda (de 35 a 65 MHz) muestran que ningún cambio aislado lo resuelve: influyen a la vez la coexistencia de objetivos, su separabilidad, los reflectores urbanos y la dinámica del seguidor. Ninguna topología gana siempre; la aportación es un método reproducible para compararlas.",
        },
        figure: {
          src: `${isac}/tfg-single-target-error.png`, width: 1384, height: 529,
          alt: { en: "Tracking error for the single-target diagnostic cases", es: "Error de seguimiento en los casos de diagnóstico con un solo objetivo" },
          caption: { en: "Piotrkowska, one target at a time: the hard target (right) is tracked with sub-metre error once isolated.", es: "Piotrkowska, un objetivo cada vez: el objetivo difícil (derecha) se sigue con error inferior al metro una vez aislado." },
        },
      },
    ],
    gallery: [
      {
        src: `${isac}/piotrkowskaStreetCanyon-bistatic-playback.gif`, width: 1000, height: 563,
        alt: { en: "Animated bistatic playback on Piotrkowska Street", es: "Reproducción animada biestática en la calle Piotrkowska" },
        caption: { en: "Bistatic playback on Piotrkowska Street: scene and Range–AoA map, frame by frame.", es: "Reproducción biestática en la calle Piotrkowska: escena y mapa distancia-ángulo, fotograma a fotograma." },
      },
      {
        src: `${isac}/tfg-frames.png`, width: 1314, height: 475,
        alt: { en: "Range–AoA maps at frames 1, 5 and 10", es: "Mapas distancia-ángulo en los fotogramas 1, 5 y 10" },
        caption: { en: "Range–AoA response at frames 1, 5 and 10, with ground truth and clustered detections.", es: "Respuesta distancia-ángulo en los fotogramas 1, 5 y 10, con la verdad de referencia y las detecciones agrupadas." },
      },
      {
        src: `${isac}/processing-stages.png`, width: 1125, height: 850,
        alt: { en: "Range–AoA map, CFAR detections, DBSCAN clusters and tracks", es: "Mapa distancia-ángulo, detecciones CFAR, clusters DBSCAN y trayectorias" },
        caption: { en: "One frame through the chain: Range–AoA map, CFAR detections, DBSCAN clusters and tracks.", es: "Un fotograma por la cadena: mapa distancia-ángulo, detecciones CFAR, clusters DBSCAN y trayectorias." },
      },
      {
        src: `${isac}/app-overview.png`, width: 1502, height: 881,
        alt: { en: "The MATLAB simulation app", es: "La aplicación de simulación en MATLAB" },
        caption: { en: "The MATLAB app: set the scenario, topology and targets, run it and replay it.", es: "La aplicación en MATLAB: eliges escenario, topología y objetivos, la ejecutas y la reproduces." },
      },
      {
        src: `${isac}/tfg-piotrkowska-geometry.png`, width: 1382, height: 597,
        alt: { en: "Piotrkowska monostatic and bistatic geometries", es: "Geometrías monoestática y biestática en Piotrkowska" },
        caption: { en: "Piotrkowska street canyon: monostatic and bistatic deployments over the OSM scatterers.", es: "Calle Piotrkowska: despliegues monoestático y biestático sobre los reflectores de OSM." },
      },
      {
        src: `${isac}/tfg-open-area-geometry.png`, width: 1381, height: 598,
        alt: { en: "Open-area monostatic and bistatic geometries", es: "Geometrías monoestática y biestática en el área abierta" },
        caption: { en: "Open area on the Łódź campus: same targets, different receiver position.", es: "Área abierta en el campus de Łódź: mismos objetivos, distinta posición del receptor." },
      },
      {
        src: `${isac}/tfg-baseline-geometry.png`, width: 1381, height: 599,
        alt: { en: "Baseline monostatic and bistatic geometries", es: "Geometrías monoestática y biestática del caso base" },
        caption: { en: "Baseline validation: Tx and Rx together (left) or apart (right).", es: "Validación base: Tx y Rx juntos (izquierda) o separados (derecha)." },
      },
      {
        src: `${isac}/tfg-bandwidth-error.png`, width: 1380, height: 592,
        alt: { en: "Tracking error with 35 and 65 MHz bandwidth", es: "Error de seguimiento con 35 y 65 MHz de ancho de banda" },
        caption: { en: "Bandwidth sensitivity: neither 35 nor 65 MHz fixes the hard case on its own.", es: "Sensibilidad al ancho de banda: ni 35 ni 65 MHz resuelven por sí solos el caso difícil." },
      },
      {
        src: `${isac}/framework-pipeline.png`, width: 2175, height: 275,
        alt: { en: "Framework pipeline diagram", es: "Diagrama de la cadena del framework" },
        caption: { en: "From the 5G NR resource grid to detection, clustering and tracking.", es: "De la rejilla de recursos 5G NR a la detección, el clustering y el seguimiento." },
      },
      {
        src: `${isac}/pdsch-dmrs-grid.png`, width: 2066, height: 824,
        alt: { en: "PDSCH DM-RS resource elements", es: "Elementos de recurso PDSCH DM-RS" },
        caption: { en: "PDSCH DM-RS resource elements, used as the sensing reference.", es: "Elementos de recurso PDSCH DM-RS, usados como referencia para el sensado." },
      },
      {
        src: `${isac}/video-isac-born.jpg`, width: 1600, height: 767,
        alt: { en: "Why ISAC arrives with 5G and 6G", es: "Por qué ISAC llega con 5G y 6G" },
        caption: { en: "Why now: more bandwidth, more antennas and higher frequencies in 5G and 6G.", es: "Por qué ahora: más ancho de banda, más antenas y frecuencias más altas en 5G y 6G." },
      },
    ],
  },
  {
    slug: "radio-signal-classification",
    status: "published",
    year: "2026",
    kind: { en: "Python · Machine learning", es: "Python · Machine learning" },
    title: {
      en: "SNR-aware radio signal classification",
      es: "Clasificación de señales de radio",
    },
    summary: {
      en: "Automatic modulation classification of radio signals with handcrafted physical features and a Random Forest, studied across 20 noise levels.",
      es: "Clasificación automática de modulaciones de radio con variables físicas diseñadas a mano y un Random Forest, estudiada en 20 niveles de ruido.",
    },
    role: { en: "Personal project", es: "Proyecto personal" },
    tags: ["Python", "scikit-learn", "Random Forest", "Feature engineering", "Streamlit"],
    cover: {
      src: "/videos/radio-signal-classification-cover.jpg",
      alt: {
        en: "A receiver trying to recognise which modulation is arriving",
        es: "Un receptor que intenta reconocer qué modulación le llega",
      },
    },
    badge: { en: "Video · Live demo", es: "Vídeo · Demo en vivo" },
    video: {
      src: "/videos/radio-signal-classification.mp4",
      poster: "/videos/radio-signal-classification-cover.jpg",
      duration: "1:01",
      subtitles: { en: "English subtitles", es: "Subtítulos en inglés" },
    },
    links: {
      repo: "https://github.com/joseetenreiro/snr-aware-modulation-classification",
      demo: "https://snr-aware-modulation-classification-5edwynqwb64ftphsgp3gxt.streamlit.app/",
    },
    highlights: [
      { value: { en: "90.3 %", es: "90,3 %" }, label: { en: "Accuracy at 18 dB SNR", es: "Acierto a 18 dB de SNR" } },
      { value: { en: "85.4 %", es: "85,4 %" }, label: { en: "Mean accuracy from 0 dB SNR", es: "Acierto medio desde 0 dB de SNR" } },
      { value: { en: "220,000", es: "220.000" }, label: { en: "I/Q signals · 11 modulations · 20 noise levels", es: "Señales I/Q · 11 modulaciones · 20 niveles de ruido" } },
    ],
    sections: [
      {
        title: { en: "The problem", es: "El problema" },
        body: {
          en: "A receiver needs to know which modulation it is getting before it can decode it. With a clean signal the constellation is easy to read; with noise it turns into a cloud and similar modulations blur together — and some stay hard even at high SNR.",
          es: "Un receptor tiene que saber qué modulación le llega antes de poder decodificarla. Con una señal limpia la constelación se lee fácilmente; con ruido se convierte en una nube y las modulaciones parecidas se confunden, y algunas siguen siendo difíciles incluso con buena SNR.",
        },
        figure: {
          src: `${amc}/confusion_matrix_18db.png`, width: 1807, height: 1577,
          alt: { en: "Confusion matrix at 18 dB", es: "Matriz de confusión a 18 dB" },
          caption: { en: "Confusion matrix at 18 dB on the held-out test: QAM16/QAM64 and WBFM/AM-DSB still get mixed up.", es: "Matriz de confusión a 18 dB en el test final: QAM16/QAM64 y WBFM/AM-DSB se siguen confundiendo." },
        },
      },
      {
        title: { en: "My approach", es: "Cómo lo abordé" },
        body: {
          en: "Using the RadioML 2016.10A dataset, I extracted 29 physically motivated features from each I/Q signal — power, PAPR, phase statistics, autocorrelation, spectral entropy and more — and trained a Random Forest without telling it the noise level.",
          es: "Con el dataset RadioML 2016.10A extraje 29 variables con sentido físico de cada señal I/Q —potencia, PAPR, estadísticos de fase, autocorrelación, entropía espectral y más— y entrené un Random Forest sin darle el nivel de ruido.",
        },
        figure: {
          src: `${amc}/video-pipeline.jpg`, width: 1600, height: 767,
          alt: { en: "From I/Q signal to class probabilities", es: "De la señal I/Q a las probabilidades por clase" },
          caption: { en: "I/Q signal → 29 features → Random Forest → 11 class probabilities. SNR is not an input.", es: "Señal I/Q → 29 variables → Random Forest → 11 probabilidades. La SNR no es una entrada." },
        },
      },
      {
        title: { en: "The key feature", es: "La variable clave" },
        body: {
          en: "Error analysis showed a persistent confusion between QPSK and 8PSK. Raising the normalised signal to the fourth power collapses QPSK's four phases into one but not 8PSK's eight, so a single new feature — the fourth-order circular moment — pulls them apart.",
          es: "El análisis de errores mostró una confusión persistente entre QPSK y 8PSK. Al elevar la señal normalizada a la cuarta potencia, las cuatro fases de QPSK se juntan en una, pero las ocho de 8PSK no; así, una sola variable nueva —el momento circular de cuarto orden— las separa.",
        },
        figure: {
          src: `${amc}/circular_moment_qpsk_vs_8psk_18db.png`, width: 1779, height: 1078,
          alt: { en: "Histogram of the fourth-order circular moment for QPSK and 8PSK", es: "Histograma del momento circular de cuarto orden para QPSK y 8PSK" },
          caption: { en: "Fourth-order circular moment at 18 dB: QPSK and 8PSK fall into clearly different ranges.", es: "Momento circular de cuarto orden a 18 dB: QPSK y 8PSK caen en rangos claramente distintos." },
        },
      },
      {
        title: { en: "Results", es: "Resultados" },
        body: {
          en: "On a held-out test set the model never saw, it reaches 85 % on average from 0 dB and over 90 % at 18 dB; at −20 dB it is at chance level, as expected. Accuracy is not a single number: it is a curve against noise. I also tried a more complex model and documented why I discarded it — it did not improve the results.",
          es: "Sobre un test que el modelo nunca vio, alcanza un 85 % de media desde 0 dB y más del 90 % a 18 dB; a −20 dB queda al nivel del azar, como era de esperar. El acierto no es un número: es una curva frente al ruido. También probé un modelo más complejo y documenté por qué lo descarté: no mejoraba los resultados.",
        },
        figure: {
          src: `${amc}/accuracy_vs_snr_validation_test.png`, width: 1981, height: 1178,
          alt: { en: "Accuracy versus SNR, validation and test", es: "Acierto frente a SNR, validación y test" },
          caption: { en: "Accuracy against SNR on validation and on the held-out test.", es: "Acierto frente a la SNR en validación y en el test final." },
        },
      },
    ],
    gallery: [
      {
        src: `${amc}/video-live-demo.jpg`, width: 1600, height: 767,
        alt: { en: "The Streamlit demo", es: "La demo en Streamlit" },
        caption: { en: "The Streamlit demo: pick a modulation and an SNR, and inspect the prediction.", es: "La demo en Streamlit: eliges modulación y SNR, y ves la predicción." },
      },
      {
        src: `${amc}/feature_engineering_improvement.png`, width: 1581, height: 979,
        alt: { en: "Validation scores before and after the new feature", es: "Resultados de validación antes y después de la nueva variable" },
        caption: { en: "Adding circular_moment_4 raises validation accuracy and macro-F1.", es: "Añadir circular_moment_4 mejora el acierto y el macro-F1 en validación." },
      },
      {
        src: `${amc}/video-key-feature.jpg`, width: 1600, height: 767,
        alt: { en: "From error analysis to one physical feature", es: "Del análisis de errores a una variable física" },
        caption: { en: "From error analysis to one physical feature.", es: "Del análisis de errores a una variable física." },
      },
      {
        src: `${amc}/video-dataset.jpg`, width: 1600, height: 767,
        alt: { en: "RadioML 2016.10A dataset in numbers", es: "El dataset RadioML 2016.10A en cifras" },
        caption: { en: "RadioML 2016.10A: 220,000 I/Q signals, 11 modulations and 20 SNR levels.", es: "RadioML 2016.10A: 220.000 señales I/Q, 11 modulaciones y 20 niveles de SNR." },
      },
    ],
  },
  {
    slug: "airbus-compliance-agents",
    status: "published",
    year: "2026",
    kind: {
      en: "Python · LLM agents · Team of 5 · IndesIAhack 2026",
      es: "Python · Agentes LLM · Equipo de 5 · IndesIAhack 2026",
    },
    title: {
      en: "Veld · Compliance auditing with AI agents · Airbus challenge",
      es: "Veld · Auditoría normativa con agentes · Reto Airbus",
    },
    summary: {
      en: "Regulatory verification with the evidence in every warning: an agent graph audits aerospace security documents against Part-IS, and a person makes the final call.",
      es: "Verificación normativa con la prueba en cada aviso: un grafo de agentes audita la documentación de seguridad aeronáutica frente a Part-IS y una persona toma la decisión final.",
    },
    role: { en: "Team project · Airbus / Altia challenge, IndesIAhack 2026", es: "Proyecto en equipo · Reto Airbus / Altia, IndesIAhack 2026" },
    tags: ["LangGraph", "Pydantic", "Azure OpenAI", "OCR", "Vision", "Streamlit", "Human-in-the-loop"],
    cover: {
      src: "/videos/airbus-compliance-agents-cover.jpg",
      alt: {
        en: "Veld: AI auditing of aerospace cybersecurity documentation",
        es: "Veld: auditoría con IA de la documentación de ciberseguridad aeronáutica",
      },
    },
    badge: { en: "Video · 1:45", es: "Vídeo · 1:45" },
    video: {
      src: "/videos/airbus-compliance-agents.mp4",
      poster: "/videos/airbus-compliance-agents-cover.jpg",
      duration: "1:45",
      subtitles: { en: "In Spanish", es: "En español" },
      previewStart: 18,
    },
    links: { repo: "https://github.com/nicoheernandez/Veld-Reto-Airbus" },
    creditsLabel: "team",
    credits: [
      { name: "Hugo Valea", role: { en: "PDF reading, tables, OCR and supplier declarations", es: "Lectura de PDF, tablas, OCR y declaraciones de proveedores" } },
      { name: "Nicolás Hernández Martín", role: { en: "Regulation, LLM auditor and Veld's AI assistant", es: "Normativa, auditor LLM y asistente de IA de Veld" } },
      { name: "Gonzalo Leis Varela", role: { en: "Code rules, registers and the first version of Veld", es: "Reglas en código, registros y primera versión de Veld" } },
      { name: "José Carlos Tenreiro", role: { en: "Evaluation with the official kit, figure vision and the report", es: "Evaluación con el kit oficial, visión de figuras y la memoria" } },
      { name: "Francisco Martínez Ortiz", role: { en: "Graph, traceability, critic, human review and Veld's interface", es: "Grafo, trazabilidad, crítico, revisión humana e interfaz de Veld" } },
    ],
    highlights: [
      { value: { en: "0.843", es: "0,843" }, label: { en: "F1 on the organisers' hidden corpus, with documents Veld had never seen", es: "F1 en el corpus oculto de la organización, con documentos que Veld no había visto" } },
      { value: { en: "95.9 %", es: "95,9 %" }, label: { en: "Precision: 96 of every 100 warnings are real · 94 % with the correct clause", es: "Precisión: 96 de cada 100 avisos son reales · 94 % con la cláusula correcta" } },
      { value: { en: "5 min", es: "5 min" }, label: { en: "To audit the 75 PDFs from scratch in the real hidden-corpus run", es: "Para auditar los 75 PDF en frío en la ejecución real del corpus oculto" } },
      { value: { en: "9 / 9", es: "9 / 9" }, label: { en: "Prompt-injection techniques hidden in the PDF detected, with no false alarms", es: "Técnicas de inyección de órdenes en el PDF detectadas, sin falsas alarmas" } },
    ],
    sections: [
      {
        title: { en: "Mandatory, and checked by hand", es: "Obligatorio, y revisado a mano" },
        body: {
          en: "Part-IS, the EU information-security rule for aviation, has been mandatory for design and production organisations since October 2025, and for the rest of the sector since February 2026. Every inspection requires proving compliance, and today that means reading and cross-checking documents by hand: in the Airbus / Altia challenge at IndesIAhack 2026, 75 PDFs and 570 pages of a fictional company, with planted defects of five types hidden in prose, tables, scans and diagrams. At an organisation like Airbus, according to the mentors, it is around 5,000 documents.",
          es: "Part-IS, la norma europea de seguridad de la información en aviación, es obligatoria para las organizaciones de diseño y producción desde octubre de 2025, y para el resto del sector desde febrero de 2026. Cada inspección exige demostrar que se cumple, y hoy eso se hace leyendo y cruzando documentos a mano: en el reto de Airbus / Altia del IndesIAhack 2026, 75 PDF y 570 páginas de una empresa ficticia, con defectos plantados de cinco tipos escondidos en prosa, tablas, escaneados y diagramas. En una organización como Airbus, según los mentores, son del orden de 5.000 documentos.",
        },
      },
      {
        title: { en: "Read, check, flag, decide", es: "Lee, comprueba, señala, decide" },
        body: {
          en: "Veld reads the whole folder of PDFs — text, tables, figures and scanned pages. It checks with code whatever can be calculated (deadlines, dates, versions) and uses AI for what has to be interpreted. It flags every possible defect with its exact location, the literal quote and the clause it breaks, and no quote counts unless it is found in the original. When it is unsure it says so: a traffic light per document (74 green, 1 amber and 0 red on the hidden corpus) sends doubtful cases to a person instead of asserting them. What can be calculated, code calculates; what has to be read, the AI reads; what has to be decided, a person decides.",
          es: "Veld lee toda la carpeta de PDF: texto, tablas, figuras y páginas escaneadas. Comprueba con código lo que se puede calcular (plazos, fechas, versiones) y usa la IA para lo que hay que interpretar. Señala cada posible defecto con su ubicación exacta, la cita literal y la cláusula que incumple, y ninguna cita vale si no aparece en el original. Cuando duda, lo dice: un semáforo por documento (74 verdes, 1 ámbar y 0 rojos en el corpus oculto) manda lo dudoso a una persona en lugar de afirmarlo. Lo que se puede calcular lo calcula el código; lo que hay que leer lo lee la IA; lo que hay que decidir lo decide una persona.",
        },
        figure: {
          src: `${veld}/veld-exact-sentence.jpg`, width: 1600, height: 900,
          alt: { en: "Veld highlighting the exact failing sentence in the original document", es: "Veld resaltando la frase exacta que falla en el documento original" },
          caption: { en: "From the clause to the exact sentence: filter by clause, open a warning and the failing sentence appears highlighted.", es: "De la cláusula a la frase exacta: filtras por cláusula, abres el aviso y la frase que falla aparece resaltada." },
        },
      },
      {
        title: { en: "A person has the last word", es: "La última palabra es de una persona" },
        body: {
          en: "Veld flags; the person decides. Each warning is approved, corrected or rejected from the keyboard, the delivery comes out of that review, and no warning is ever approved on its own — not even in batch mode. The review log records who decided, when and with which evidence, so any inspector can repeat the reasoning. The rules run locally, and Azure does not use the documents to train models. Responsibility stays with people; Veld makes it provable.",
          es: "Veld señala; la persona decide. Cada aviso se aprueba, se corrige o se rechaza con el teclado, de esa revisión sale la entrega, y ningún aviso se aprueba solo, ni siquiera en el modo por lotes. El registro de revisión guarda quién decidió, cuándo y con qué prueba, así que cualquier inspector puede repetir el razonamiento. Las reglas se ejecutan en local y Azure no usa los documentos para entrenar modelos. La responsabilidad sigue siendo de las personas; Veld hace que se pueda demostrar.",
        },
        figure: {
          src: `${veld}/veld-decide.jpg`, width: 1600, height: 900,
          alt: { en: "Reviewing a warning in Veld: approve, reject or correct", es: "Revisión de un aviso en Veld: aprobar, rechazar o corregir" },
          caption: { en: "You have the last word: A approves, R rejects, C corrects. Every decision is signed with your name and the time.", es: "Tú tienes la última palabra: A aprueba, R rechaza, C corrige. Cada decisión queda con tu nombre y la hora." },
        },
      },
      {
        title: { en: "Not the weak link", es: "Que no sea el eslabón débil" },
        body: {
          en: "A tool that audits cybersecurity cannot be the weak link. Veld detects all 9 prompt-injection techniques we tested inside the PDFs — white on white, invisible text, sub-2 pt fonts, off-page text, text hidden under shapes, invisible Unicode, visible orders, metadata and PDF notes — with no false alarms. CSV cells are sanitised before writing (0 bytes of formula injection), each decision is chained to the previous one with SHA-256, and the review web app withstood 24 of 24 attacks by only serving its own page. These are design measures; production would still need an independent penetration test. It also scales by design: document by document, code before AI, caching so only what changes is paid for, and 8 AI calls in parallel — about 5 hours and under €500 for 5,000 documents (estimates).",
          es: "Una herramienta que audita ciberseguridad no puede ser el eslabón débil. Veld detecta las 9 técnicas de inyección de órdenes en el PDF que probamos —blanco sobre blanco, texto invisible, letra de menos de 2 pt, fuera de la página, tapado por una forma, Unicode invisible, orden a la vista, en los metadatos y en las notas del PDF— sin falsas alarmas. Las celdas del CSV se sanean antes de escribir (0 bytes de inyección de fórmulas), cada decisión queda encadenada a la anterior con SHA-256 y la web de revisión resistió 24 de 24 ataques porque solo atiende a su propia página. Son medidas de diseño; antes de producción haría falta una prueba de intrusión independiente. Además escala por diseño: documento a documento, código antes que IA, caché para pagar solo lo que cambia y 8 llamadas a la IA en paralelo, unas 5 horas y menos de 500 € para 5.000 documentos (estimaciones).",
        },
        figure: {
          src: `${veld}/veld-tricky-documents.jpg`, width: 1600, height: 900,
          alt: { en: "Hidden instructions for the AI detected, and a tamper-evident review history", es: "Órdenes escondidas para la IA detectadas e historial de revisión a prueba de retoques" },
          caption: { en: "Ready for tricky documents: hidden instructions for the AI are detected, and the SHA-256 chain shows if anyone edits the history.", es: "Preparado para documentos con trampa: se detectan órdenes escondidas para la IA y la cadena SHA-256 delata si alguien retoca el historial." },
        },
      },
      {
        title: { en: "My part: measuring whether we were on track", es: "Mi parte: medir si íbamos bien" },
        body: {
          en: "My role in the team was evaluation. I set up the organisers' official kit and measured every change against the scorer: a change only went in if the F1 did not drop. I built the script that measures how much of the answer key the extraction reaches, by document family and channel; measured Azure latency and quotas to size how many calls could run at once; and gave each teammate the list of their misses and false positives. I also built the vision step that reads figures and diagrams so the auditor can catch figures that contradict the text, ran the timed cold rehearsal and wrote the report. On the organisers' hidden corpus — documents it had never seen — Veld reached an F1 of 0.843 with 95.9 % precision (40 of 40 defects in risk assessments, 72 of 77 in supplier declarations, 177 of 195 in specifications), and the organisers congratulated us as one of the most precise solutions in the challenge, one that generalises well.",
          es: "Mi papel en el equipo fue la evaluación. Puse en marcha el kit oficial de la organización y medí cada cambio con su puntuador: un cambio solo entraba si no bajaba el F1. Hice el script que mide qué parte de la clave alcanza la extracción, por familia de documento y por canal; medí la latencia y las cuotas de Azure para decidir cuántas llamadas lanzar a la vez, y le pasé a cada compañero la lista de sus fallos y falsos positivos. También construí la visión que lee figuras y diagramas, para que el auditor detecte figuras que contradicen el texto, hice el ensayo cronometrado en frío y escribí la memoria. En el corpus oculto de la organización, con documentos que nunca había visto, Veld llegó a un F1 de 0,843 con un 95,9 % de precisión (40 de 40 defectos en evaluaciones de riesgos, 72 de 77 en proveedores y 177 de 195 en especificaciones), y la organización nos felicitó como una de las soluciones más precisas del reto y que mejor generaliza.",
        },
      },
    ],
    gallery: [
      {
        src: `${veld}/veld-summary.jpg`, width: 1600, height: 909,
        alt: { en: "Veld summary: 554 warnings to review, grouped by defect type", es: "Resumen de Veld: 554 avisos por revisar, agrupados por tipo de defecto" },
        caption: { en: "After reading the 75 documents: warnings grouped by defect type and by document family, ready to review.", es: "Tras leer los 75 documentos: avisos agrupados por tipo de defecto y por familia de documento, listos para revisar." },
      },
      {
        src: `${veld}/veld-traffic-light.jpg`, width: 1600, height: 900,
        alt: { en: "Per-document traffic light summary in Veld", es: "Resumen con semáforo por documento en Veld" },
        caption: { en: "A traffic light for every document: green, read fine; amber, worth checking; red, problems reading it.", es: "Un semáforo para cada documento: verde, se ha leído bien; ámbar, conviene revisarlo; rojo, hubo problemas al leerlo." },
      },
      {
        src: `${veld}/veld-assistant.jpg`, width: 1600, height: 900,
        alt: { en: "Veld's AI assistant explaining a warning", es: "El asistente de IA de Veld explicando un aviso" },
        caption: { en: "Questions? The assistant explains each warning and proposes how to fix it, using only the evidence it has.", es: "¿Dudas? El asistente explica cada aviso y propone cómo corregirlo, usando solo la prueba que tiene." },
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

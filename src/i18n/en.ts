// Textos de la interfaz en inglés. Es la referencia: es.ts tiene que tener
// exactamente las mismas claves (TypeScript lo comprueba).
export const en = {
  meta: {
    siteTitle: "José Carlos Tenreiro · Telecom engineer & ML",
    description:
      "Telecommunications engineer working on radar, sensing and communication systems, using machine learning to make them decide better.",
  },
  nav: {
    label: "Main",
    work: "Work",
    about: "About",
    contact: "Contact",
    language: "Language",
  },
  home: {
    eyebrow: "From the antenna to the decision · Madrid",
    titleLine1: "Telecom engineer.",
    titleLine2: "Radar & machine learning.",
    lede:
      "I'm José Carlos Tenreiro. I'm interested in radar, sensing and communication systems, and I use machine learning to help them make better decisions. MUIT master's student (machine learning track) at ETSIT‑UPM, after following the telecommunication systems track in my bachelor's.",
    ctaWork: "See projects",
    ctaCv: "Download CV",
    readouts: [
      { label: "Thesis grade", value: "10", suffix: "/10" },
      { label: "GPA · ETSIT-UPM", value: "3.1", suffix: "/4" },
      { label: "Erasmus+", text: "Łódź · 2025–26" },
      { label: "Open to", text: "ML internship" },
    ],
    workEyebrow: "Projects",
    workTitle: "What I've built",
    contactTitle: "Let's talk.",
    contactText:
      "Looking for an internship in machine learning or generative AI. If you think I could fit in your team, write to me.",
    contactCta: "Get in touch",
  },
  work: {
    title: "Work",
    lede:
      "Projects across radar, signal processing and machine learning. Each one has a short intro video and, where available, a demo you can try.",
    inProgress: "In progress",
    liveDemo: "Live demo",
    caseStudy: "Case study",
  },
  project: {
    back: "← All projects",
    year: "Year",
    role: "Context",
    status: "Status",
    statusDone: "Completed",
    statusWip: "In progress",
    supervisors: "Supervisors",
    team: "Team",
    github: "View code on GitHub",
    demo: "Try the live demo",
    intro: "Intro video",
    videoSoon: "Intro video coming soon",
    videoSoonText: "I'm preparing a short video that explains this project.",
    highlights: "Key figures",
    gallery: "More from the project",
    galleryHint: "Click an image to enlarge it.",
    enlarge: "Enlarge image",
    close: "Close",
    next: "Next project",
  },
  about: {
    title: "About me",
    photoAlt: "Portrait of José Carlos Tenreiro",
    lede:
      "I like understanding systems end to end — from the antenna to the decision.",
    body: [
      "What draws me most is systems engineering: how a radar, a sensing network or a radio link is put together, and how each block — waveform, antennas, detection, tracking — shapes the final result. My bachelor's thesis was exactly that: using a 5G signal as a radar to detect and follow vehicles on real streets.",
      "I see machine learning as a means, not an end. It's what lets these systems make better decisions from noisy data: recognising which signal is on the air, separating real targets from clutter, or following them as they move. That's why I chose the machine learning track of my master's.",
      "I spent a full academic year on Erasmus+ at Łódź University of Technology, in Poland, where I wrote my thesis in English. I enjoy turning models into tools other people can use, like the live demo of my radio signal classifier.",
    ],
    chainTitle: "From the antenna to the decision",
    chain: [
      { title: "Antenna", text: "the wave arrives" },
      { title: "Signal", text: "I/Q samples" },
      { title: "Processing", text: "detection, clustering, tracking" },
      { title: "Machine learning", text: "features → model" },
      { title: "Decision", text: "what is out there" },
    ],
    interestsTitle: "What I'm into",
    interests: [
      { icon: "radar", title: "Radar & ISAC", text: "Integrated sensing and communication: networks that also sense their surroundings." },
      { icon: "constellation", title: "Communication systems", text: "5G NR, OFDM, MIMO and antenna arrays." },
      { icon: "spectrum", title: "Signal processing", text: "CFAR detection, DBSCAN clustering and multi-target tracking with Kalman filters." },
      { icon: "network", title: "Machine learning", text: "As the tool that turns signals into decisions — from classical models to LLM agents." },
    ],
    educationTitle: "Education",
    education: [
      { period: "2026 – 2028", title: "MSc in Telecommunication Engineering (MUIT)", place: "ETSIT-UPM, Madrid", note: "Machine learning track. In progress." },
      { period: "2025 – 2026", title: "Erasmus+ exchange", place: "Łódź University of Technology, Poland", note: "Full academic year and bachelor's thesis in English." },
      { period: "2021 – 2026", title: "BSc in Telecommunication Technologies and Services Engineering", place: "ETSIT-UPM, Madrid", note: "Telecommunication systems track. Thesis graded 10/10." },
    ],
    certsTitle: "Certifications",
    certs: [
      { title: "Machine Learning with Python", place: "IBM · Coursera", year: "2026" },
      { title: "State Estimation and Localization for Self-Driving Cars", place: "University of Toronto · Coursera", year: "2026" },
    ],
    skillsTitle: "Tools",
    skills: ["Python", "scikit-learn", "MATLAB", "Streamlit", "Git", "LaTeX", "C / C++ / Java"],
    languagesTitle: "Languages",
    languages: [
      { name: "Spanish", level: "Native" },
      { name: "English", level: "B2 (TOEIC) · preparing C1 Advanced" },
      { name: "French", level: "Basic" },
    ],
  },
  contact: {
    title: "Contact",
    lede:
      "I'm looking for an internship in machine learning or generative AI. Email is the fastest way to reach me.",
    email: "Email",
    phone: "Phone",
    linkedin: "LinkedIn",
    github: "GitHub",
    location: "Based in",
    locationValue: "Madrid, Spain",
    copy: "Copy",
    copied: "Copied",
  },
  footer: {
    rights: "All rights reserved.",
  },
  notFound: {
    title: "Signal lost.",
    text: "This page doesn't exist or has moved.",
    back: "Back to home",
  },
};

export type Dictionary = typeof en;

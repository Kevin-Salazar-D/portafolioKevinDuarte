import { CgPresentation } from "react-icons/cg";
import venteks from "../assets/venteks.webp";
import krishnaLogo from "../assets/logoKrish.webp";

export const texts = {
  menu: {
    es: {
      home: "Inicio",
      experience: "Experiencia",
      projects: "Proyectos",
      about: "Sobre mí",
      skills: "Skills",
    },
    en: {
      home: "Home",
      experience: "Experience",
      projects: "Projects",
      about: "About me",
      skills: "Skills",
    },
  },
presentation: {
    es: {
      role: "Full Stack Developer",
      name: "Kevin Duarte",
      description: [
        "Ingeniero en Desarrollo de Software enfocado en ",
        { strong: "arquitecturas escalables (MVC y microservicios)" },
        ", desarrollo ",
        { strong: "web y móvil" },
        " y ",
        { strong: "despliegue en producción" },
        ". Construyo soluciones Full Stack con ",
        { strong: "TypeScript, React, Node.js y Python." },
      ],
      dowloand: "Descargar CV",
    },
    en: {
      role: "Full Stack Developer",
      name: "Kevin Duarte",
      description: [
        "Software Engineer focused on ",
        { strong: "scalable architectures (MVC & microservices)" },
        ", ",
        { strong: "web & mobile" },
        " development, and ",
        { strong: "production deployment" },
        ". I build Full Stack solutions with ",
        { strong: "TypeScript, React, Node.js, and Python." },
      ],
      dowloand: "Download CV",
    },
  },
  experience: {
    es: {
      title: "Experiencia Profesional",
      items: [
        {
          image: krishnaLogo,
          role: "Desarrollador Full Stack",
          company: "Krishna Consultores",
          date: "Jul. 2026 — Actualidad",
          activities: [
            [
              "Desarrollo de ",
              { strong: "sitios web corporativos, landing pages y sistemas a medida" },
              " para clientes de distintos sectores.",
            ],
            [
              "Despliegue, configuración de dominios y administración de servidores en ",
              { strong: "Hostinger y VPS" },
              ".",
            ],
            [
              "Levantamiento de requerimientos, propuestas técnicas y acompañamiento directo a clientes.",
            ],
          ],
        },
        {
          image: venteks,
          role: "Desarrollador Web Becario",
          company: "Venteks",
          date: "Sept. 2024 — Sept. 2025",
          activities: [
            [
              "Desarrollo de interfaces con ",
              { strong: "React, Redux Toolkit" },
              " y Material UI, consumiendo APIs REST.",
            ],
            [
              "Optimización y mantenimiento de código para mejorar el rendimiento y escalabilidad.",
            ],
            [
              "Desarrollo backend con ",
              { strong: "Node.js" },
              " y Express bajo arquitectura ",
              { strong: "MVC" },
              ".",
            ],
            [
              "Gestión de bases de datos ",
              { strong: "MySQL" },
              " y ",
              { strong: "Firebase" },
              ", con documentación en Swagger.",
            ],
          ],
        },
      ],
    },
    en: {
      title: "Professional Experience",
      items: [
        {
          image: krishnaLogo,
          role: "Full Stack Developer & Tech Lead",
          company: "Krishna Consultores",
          date: "Jul. 2026 — Present",
          activities: [
            [
              "Development of ",
              { strong: "corporate websites, landing pages, and custom software systems" },
              " for clients across different industries.",
            ],
            [
              "Deployment, domain configuration, and server management on ",
              { strong: "Hostinger and VPS" },
              ".",
            ],
            [
              "Requirements gathering, technical proposals, and direct client onboarding.",
            ],
          ],
        },
        {
          image: venteks,
          role: "Web Developer Intern",
          company: "Venteks",
          date: "Sept. 2024 — Sept. 2025",
          activities: [
            [
              "Development of interfaces with ",
              { strong: "React, Redux Toolkit" },
              " and Material UI, consuming REST APIs.",
            ],
            [
              "Code optimization and maintenance to improve performance and scalability.",
            ],
            [
              "Backend development with ",
              { strong: "Node.js" },
              " and Express under ",
              { strong: "MVC" },
              " architecture.",
            ],
            [
              "Database management with ",
              { strong: "MySQL" },
              " and ",
              { strong: "Firebase" },
              ", documented using Swagger.",
            ],
          ],
        },
      ],
    },
  },
  projects: {
    es: {
      title: "Proyectos",
      aboutProject: "Sobre el proyecto",
      technicalChallenge: "Desafíos técnicos",
      viewCode: "Ver codigo",
    },
    en: {
      title: "Projects",
      aboutProject: "About project",
      technicalChallenge: "Technical Challenge",
      viewCode: "View Code",
    },
  },
 aboutMe: {
    es: {
      title: "Sobre Mí",

      description: [
        "Soy ",
        { strong: "Ingeniero en Desarrollo de Software" },
        " enfocado en el desarrollo ",
        { strong: "Full Stack" },
        " de aplicaciones web y móviles. Me considero una persona ",
        { strong: "autodidacta y curiosa" },
        " a la que le apasiona entender cómo funcionan los sistemas y ",
        { strong: "poner en práctica ese conocimiento" },
        " para construir soluciones escalables",
      ],

      description2: [
        "No me gusta quedarme en un solo lugar, sino explorar y aprender desde ",
        { strong: "arquitecturas de microservicios y despliegue en servidores" },
        " hasta el desarrollo móvil e ",
        { strong: "inteligencia artificial" },
        ". Además del ecosistema JavaScript/TypeScript, trabajo con ",
        { strong: "Python" },
        ", ",
        { strong: "Java" },
        " y ",
        { strong: "C++" },
        ", buscando siempre nuevos retos técnicos que me hagan crecer.",
      ],
    },

    en: {
      title: "About Me",

      description: [
        "I am a ",
        { strong: "Software Development Engineer" },
        " focused on ",
        { strong: "Full Stack" },
        " web and mobile application development. I consider myself a ",
        { strong: "self-taught and curious" },
        " developer who loves understanding how systems work and ",
        { strong: "putting that knowledge into practice" },
        " to build scalable.",
      ],

      description2: [
        "I don't like staying in just one place; I enjoy exploring and learning everything from ",
        { strong: "microservices architectures and server deployment" },
        " to mobile development and ",
        { strong: "artificial intelligence" },
        ". Beyond the JavaScript/TypeScript ecosystem, I work with ",
        { strong: "Python" },
        ", ",
        { strong: "Java" },
        ", and ",
        { strong: "C++" },
        ", always looking for new technical challenges to keep growing.",
      ],
    },
  },
  skills: {
    es: {
      title: "Skills",
      lenguage: "Lenguajes",
      front: "Front-end",
      back: "Back-end",
      tools: "Herramientas",
    },
    en: {
      title: "Skills",
      lenguage: "Lenguages",
      front: "Front-end",
      back: "Back-end",
      tools: "Tools",
    },
  },
  footer: {
    es: { title: "¿Te interesó mi trabajo? Hablemos." },
    en: { title: "Were you interested in my work? Let's talk" },
  },
};

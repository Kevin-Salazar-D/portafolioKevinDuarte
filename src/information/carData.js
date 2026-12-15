const data = [
  {
    es: {
      title: "Freshia",
      description:
        "Aplicación móvil con IA para la gestión de despensa y reducción del desperdicio de alimentos.",
      aboutProject:
        "Aplicación móvil multiplataforma diseñada para ayudar a las familias a administrar el inventario de alimentos en el hogar y reducir el desperdicio. Permite registrar productos de forma rápida mediante reconocimiento visual con inteligencia artificial a través de la cámara, organizar la despensa, monitorear fechas de caducidad en tiempo real y recibir notificaciones automáticas antes de que los alimentos se echen a perder. Cuenta con autenticación segura (incluyendo acceso con Google) y una experiencia fluida pensada para el uso diario.",
      technicalChallenge:
        "Al ser mi proyecto más grande, el reto principal fue diseñar y desarrollar una arquitectura distribuida de microservicios (API Gateway, autenticación, inventario, notificaciones e IA) y comunicar los servicios mediante eventos con Redis Streams. A nivel de backend, integré servicios en Node.js con TypeScript, Express, PostgreSQL y Prisma junto con un microservicio en Python (FastAPI) dedicado a la inferencia de IA. Además, representó un desafío técnico importante construir y etiquetar el dataset propio para entrenar un modelo de visión por computadora (YOLO) capaz de detectar alimentos reales del hogar, así como conectar todo el ecosistema con la aplicación móvil desarrollada en React Native (Expo y Zustand).",
      typeApp: "Aplicación Móvil",
    },
    en: {
      title: "Freshia",
      description:
        "AI-powered mobile application for pantry management and food waste reduction.",
      aboutProject:
        "Cross-platform mobile application designed to help households manage their food inventory and reduce waste. It allows users to quickly log products using AI-powered visual recognition via the camera, organize their pantry, track expiration dates in real time, and receive automated notifications before food spoils. It features secure authentication (including Google Sign-In) and a smooth user experience built for everyday use.",
      technicalChallenge:
        "As my largest project, the main challenge was designing and developing a distributed microservices architecture (API Gateway, auth, inventory, notifications, and AI) and communicating the services through events using Redis Streams. On the backend, I integrated Node.js services with TypeScript, Express, PostgreSQL, and Prisma alongside a Python (FastAPI) microservice dedicated to AI inference. Another major technical hurdle was building and labeling a custom dataset to train a computer vision model (YOLO) capable of recognizing real household food items, as well as connecting the entire ecosystem to the mobile app built with React Native (Expo and Zustand).",
      typeApp: "Mobile Application",
    },
    img: "logoFreshia.webp",
    imageModal: "image1Freshia.webp",
    tags: [
      "expo",
      "ts",
      "js",
      "node",
      "prisma",
      "fastapi",
      "postgresql",
      "redis",
      "zustand",
    ],
    linkRepo: "https://github.com/Kevin-Salazar-D/freshia-back-end",
    gridCols: "span 2",
    gridRows: "span 2",
  },
  {
    es: {
      title: "Agencia de Viajes",
      description:
        "Aplicación web full-stack para la gestión de agencias de viajes.",
      aboutProject:
        "Plataforma web diseñada para la administración integral de una agencia de viajes. Permite gestionar destinos, transportes, reservas y paquetes turísticos desde una interfaz intuitiva. Integra una pasarela de pagos y facilita la gestión de la información de forma sencilla y eficiente para el usuario.",
      technicalChallenge:
        "Uno de los principales retos fue la implementación del patrón de diseño de inyección de dependencias, así como la correcta aplicación de la arquitectura MVC para mantener un código limpio y escalable. Además, se trabajó en la integración de documentación con Swagger, permitiendo una mejor organización y comprensión de las APIs del proyecto.",
      typeApp: "Aplicación Web",
    },
    en: {
      title: "Travel Agency",
      description: "Full-stack web application for travel agency management.",
      aboutProject:
        "Web platform designed for the comprehensive administration of a travel agency. It allows managing destinations, transportation, reservations, and travel packages through an intuitive interface. It integrates a payment gateway and facilitates efficient information management for users.",
      technicalChallenge:
        "One of the main challenges was implementing the dependency injection design pattern, as well as correctly applying the MVC architecture to maintain clean and scalable code. Additionally, Swagger documentation was integrated to improve the organization and understanding of the project APIs.",
      typeApp: "Web Application",
    },
    img: "agenciaViajes.webp",
    imageModal: "agenciaViajes1.webp",
    tags: ["react", "node", "css", "js", "mysql"],
    linkRepo: "https://github.com/Kevin-Salazar-D/back_end_agencia_viajes",
    gridCols: "span 1",
    gridRows: "span 3",
  },

  {
    es: {
      title: "Sole Mate",
      description:
        "Plataforma web para la gestión y administración de un e-commerce de calzado.",
      aboutProject:
        "E-commerce diseñado para la gestión de una tienda de calzado en línea. Cuenta con un panel de administración que permite el control de productos, usuarios, comentarios y créditos. Desde el sistema es posible publicar artículos, asignar precios y gestionar el proceso de venta de manera sencilla y eficiente.",
      technicalChallenge:
        "Uno de los principales desafíos fue la integración de Firebase como base de datos dentro de una arquitectura backend desarrollada con Node.js. Se implementaron mecanismos de autenticación y rutas protegidas tanto en el frontend como en el backend, asegurando el acceso según roles y permisos. Asimismo, se aplicaron técnicas de encriptación para la protección de datos sensibles.",
      typeApp: "Aplicación Web",
    },
    en: {
      title: "Sole Mate",
      description:
        "Web platform for managing and administering a footwear e-commerce.",
      aboutProject:
        "E-commerce platform designed to manage an online shoe store. It includes an admin panel that allows control over products, users, comments, and credits. The system enables publishing items, setting prices, and efficiently managing the sales process.",
      technicalChallenge:
        "One of the main challenges was integrating Firebase as a database within a backend architecture developed with Node.js. Authentication mechanisms and protected routes were implemented on both frontend and backend, ensuring access control based on roles and permissions. Data encryption techniques were also applied to protect sensitive information.",
      typeApp: "Web Application",
    },
    img: "soleMate.webp",
    imageModal: "soleMate1.webp",
    tags: ["react", "node", "css", "firebase"],
    linkRepo: "https://github.com/Kevin-Salazar-D/ZapateriaSoleMateFront",
    gridCols: "span 1",
    gridRows: "span 1",
  },

  {
    es: {
      title: "Click",
      description: "Red social",
      aboutProject:
        "Red social desarrollada como proyecto de titulación de nivel preparatoria. La plataforma permite crear y visualizar publicaciones, interactuar mediante reacciones, seguir a otros usuarios y acceder a funcionalidades premium a través de un sistema de pagos. El enfoque del proyecto estuvo orientado a la experiencia de usuario y a la correcta gestión de la interacción social.",
      technicalChallenge:
        "Al tratarse de mi primer proyecto formal, uno de los principales retos fue el desarrollo de las funcionalidades desde cero, especialmente en el diseño de la interfaz y la experiencia de usuario. También representó un desafío importante el trabajo en equipo, el aprendizaje acelerado de nuevas tecnologías y la integración de la API de PayPal para la gestión de pagos.",
      typeApp: "Aplicación Web",
    },
    en: {
      title: "Click",
      description: "Social Network",
      aboutProject:
        "Social network developed as a high school graduation project. The platform allows users to create and view posts, interact through reactions, follow other users, and access premium features via a payment system. The project focused on user experience and proper management of social interaction.",
      technicalChallenge:
        "As my first formal project, one of the main challenges was developing all functionalities from scratch, especially UI design and user experience. It was also a significant challenge to work in a team, rapidly learn new technologies, and integrate the PayPal API for payment processing.",
      typeApp: "Web Application",
    },
    img: "click.webp",
    imageModal: "click1.webp",
    tags: ["php", "css", "js", "mysql"],
    linkRepo: "https://github.com/Daniel220903/Click",
    gridCols: "span 1",
    gridRows: "span 1",
  },
];

export default data;
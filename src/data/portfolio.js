export const PORTFOLIO_DATA = {
 personalInfo: {
    name: "Erick Barbosa",
    title: "Desarrollador Full-Stack",
    availability: "Estudiante de Ingeniería en Sistemas · Disponible para prácticas profesionales",
    tagline: "Desarrollador Full-Stack enfocado en construir software moderno, escalable y centrado en el usuario.",
    email: "erickbarbosa.dev@gmail.com",
    phone: "415-566-5431",
    location: "San Miguel de Allende, Gto.",
    github: "https://github.com/ErickBarbosa7",
    linkedin: "https://www.linkedin.com/in/erick-barbosa-0bba10372/"
  },
  aboutMe: {
    description: "Soy un desarrollador full-stack en mi último año de Ingeniería en Sistemas, enfocado en construir software escalable y eficiente. Disfruto diseñar soluciones completas, desde la arquitectura y despliegue con Docker, hasta la creación de interfaces limpias con React y Angular. Mi experiencia abarca no solo el desarrollo técnico, sino también la gestión de equipos bajo metodologías ágiles, asegurando que el código resuelva problemas reales del negocio."
  },
  experience: [
    {
      role: "Desarrollador Full-Stack",
      company: "Sonder — Sistema de gestión de compras",
      period: "Nov 2026 - Actualidad",
      description: "Plataforma multiempresa para PyMEs que reemplaza Excel, correos y WhatsApp por un flujo digital con trazabilidad.",
      achievements: [
        "Desarrollé el flujo de compra completo: solicitud, aprobación, cotización, orden de compra en PDF y recepción.",
        "Implementé solicitudes de cotización (RFQ) a proveedores y la comparación de sus ofertas para seleccionar la mejor.",
        "Construí aplicaciones para empresas, proveedores y empleados (móvil), con roles de usuario y datos aislados por empresa."
      ]
    },
    {
      role: "Planning Manager",
      company: "Cafe Dragon (Proyecto académico)",
      period: "Ene 2026 - Actualidad",
      description: "Proyecto de equipo (10 integrantes) desarrollado bajo metodología TSP (Team Software Process), con roles definidos y entregas por sprint.",
      achievements: [
        "Coordiné la planificación de 4 sprints de 2 semanas, priorizando el backlog según dependencias críticas entre backend y frontend.",
        "Di seguimiento a la carga de trabajo del equipo mediante estimación por puntos y horas reales, reduciendo cuellos de botella entre áreas.",
        "Aseguré el cumplimiento de hitos del proyecto trabajando junto a un equipo full-stack de 10 personas."
      ]
    },
    {
      role: "Desarrollador Full-Stack",
      company: "Proyecto Nestly (Proyecto académico)",
      period: "Feb 2025 - Sep 2025",
      description: "Aplicación web para publicación y renta de propiedades, desarrollada en equipo de 4 integrantes.",
      achievements: [
        "Desarrollé el frontend con Angular y Tailwind CSS, e integré funcionalidades del backend construido en Laravel.",
        "Participé en el diseño de la base de datos en MySQL para el manejo de propiedades, usuarios y publicaciones.",
        "Usé Docker para levantar el entorno de desarrollo en contenedores y Postman para probar y validar los endpoints antes de integrarlos al frontend."
      ]
    },
    {
      role: "Participante y Desarrollador",
      company: "Hackathon UAQ (Universidad Autónoma de Querétaro)",
      period: "Marzo 2025",
      description: "Desarrollo intensivo de software en un entorno de tiempo limitado.",
      achievements: [
        "Formé parte de un equipo multidisciplinario para crear una solución tecnológica funcional en 48 horas.",
        "Validación rápida de ideas, trabajo bajo presión y colaboración ágil."
      ]
    }
  ],
  projects: [
    {
      name: "Sonder",
      slug: "sonder",
      portrait: true,
      description: "Sistema de gestión de compras multiempresa para PyMEs que reemplaza Excel, correos y WhatsApp por un flujo digital con trazabilidad.",
      role: "Desarrollador Full-Stack",
      challenge: "En muchas PyMEs las compras se gestionan entre hojas de Excel, correos y mensajes de WhatsApp, sin trazabilidad ni control. Sonder digitaliza todo el proceso con tres aplicaciones sobre una sola API: Sonder Business (panel empresarial en Angular), Sonder Suppliers (portal de proveedores en Angular) y Sonder Mobile (app de empleados en Flutter). El flujo va de punta a punta: el empleado crea la solicitud desde el celular, se aprueba, se cotiza con proveedores, se genera la orden de compra en PDF y se registra la recepción, con datos aislados por empresa. Todo el desarrollo siguió Spec-Driven Development: ninguna funcionalidad se programó sin una spec aprobada.",
      features: [
        "Flujo completo: solicitud, aprobación, cotización, orden de compra en PDF y recepción",
        "Solicitudes de cotización (RFQ) a proveedores y comparación de ofertas",
        "Panel empresarial y portal de proveedores web, y app móvil para empleados (Android)",
        "Roles de usuario y datos aislados por empresa (multiempresa)"
      ],
      stack: ["Angular", "Laravel", "PostgreSQL", "Flutter", "Docker"],
      stackFull: ["Angular", "TypeScript", "Tailwind CSS", "Laravel", "PHP", "PostgreSQL", "Laravel Sanctum", "Flutter", "Dart", "Riverpod", "Docker", "Render", "Netlify"],
      liveDemoUrl: "https://sonder-live.netlify.app",
      githubUrl: "https://github.com/ErickBarbosa7/Sonder-Finance"
    },
    {
      name: "Kyro System",
      slug: "kyro",
      description: "Sistema ERP moderno diseñado para gestionar costos, inventario y flujos de producción. Incluye catálogos de proveedores y configuraciones de temas dinámicos.",
      role: "Desarrollador Full-Stack",
      challenge: "La gestión de costos, inventario y producción suele estar dispersa en hojas de cálculo y herramientas aisladas, lo que genera errores y pérdida de tiempo. Construí un ERP web centralizado que unifica esos procesos en un solo sistema, con catálogos de proveedores y una interfaz personalizable mediante temas dinámicos.",
      features: [
        "Gestión de costos e inventario",
        "Control de flujos de producción",
        "Catálogo de proveedores",
        "Temas dinámicos de interfaz"
      ],
      stack: ["React", "Node.js", "Prisma", "PostgreSQL", "Docker", "Vercel"],
      stackFull: ["React", "Node.js", "Prisma ORM", "PostgreSQL", "Docker", "Vercel"],
      liveDemoUrl: "https://kyro-system.vercel.app",
      githubUrl: "https://github.com/ErickBarbosa7/Kyro-System-Front"
    },
    {
      name: "StudyHub",
      slug: "studyhub",
      portrait: true,
      description: "Salas de estudio colaborativas en tiempo real con pomodoro compartido, tareas en vivo y chat, sin necesidad de registrarse.",
      role: "Desarrollador Full-Stack",
      challenge: "El mayor reto fue que todos en una sala vieran lo mismo al mismo tiempo, desde web o celular, sin recargar la página. Lo resolví con Socket.io: el pomodoro, las tareas y el chat se sincronizan en vivo entre todos los conectados. Para quitar fricción, cualquiera entra como invitado y puede crear una cuenta después sin perder sus salas, que entonces se vuelven persistentes. También reforcé la seguridad con validación de datos, límites de peticiones y control de acceso por sala. El proyecto se desarrolló con Spec-Driven Development y un flujo de ramas con pull requests.",
      features: [
        "Pomodoro compartido y sincronizado entre todos los participantes",
        "Lista de tareas en vivo con estados de avance",
        "Chat con vista previa de enlaces, respuestas y reacciones",
        "Acceso como invitado y cuenta opcional con salas persistentes",
        "Invitación a salas por código o QR",
        "Integración con Spotify para ver y controlar la música"
      ],
      stack: ["Flutter", "Node.js", "TypeScript", "Socket.io", "MongoDB"],
      stackFull: ["Flutter", "Dart", "Riverpod", "Node.js", "Express", "TypeScript", "Socket.io", "MongoDB", "Mongoose", "JWT", "Zod", "Docker", "Render", "Netlify"],
      liveDemoUrl: "https://studyhub-live.netlify.app/",
      githubUrl: "https://github.com/ErickBarbosa7/StudyHub"
    },
    {
      name: "Bravo",
      description: "Plataforma de gestión de flotas diseñada para la administración de vehículos, programación de mantenimientos preventivos y control operativo de conductores.",
      role: "Desarrollador Full-Stack",
      challenge: "La administración de una flota implica controlar mantenimientos y operatividad de conductores de forma manual, lo que provoca omisiones costosas. Diseñé una plataforma centralizada que digitaliza el registro de vehículos, la programación de mantenimientos preventivos y el control operativo de conductores en un solo lugar.",
      features: [
        "Registro y administración de vehículos",
        "Programación de mantenimientos preventivos",
        "Control operativo de conductores"
      ],
      stack: ["Angular", ".NET", "MySQL", "Docker", "Render"],
      stackFull: ["Angular", "TypeScript", ".NET", "C#", "Entity Framework", "MySQL", "Docker", "Render"],
      liveDemoUrl: "",
      githubUrl: "https://github.com/ErickBarbosa7/Project-Bravo.git"
    },
    {
      name: "Meraki",
      slug: "meraki",
      description: "Aplicación web lúdica y editorial para el descubrimiento de palabras. Incorpora físicas de animación, efectos de audio y microservicios.",
      role: "Desarrollador Frontend",
      challenge: "Crear una experiencia que despertara la curiosidad por palabras poco conocidas y sus significados. Meraki busca que las personas descubran palabras especiales, conozcan su significado y dejen un mensaje en ellas, convirtiendo cada palabra en una pequeña historia o recuerdo.",
      features: [
        "Descubrimiento interactivo de palabras",
        "Animaciones con físicas integradas",
        "Efectos de audio dinámicos",
        "Arquitectura basada en microservicios"
      ],
      stack: ["React", "Vite", "Tailwind CSS", "Lottie", "Vercel"],
      stackFull: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Lottie", "Howler", "Vercel"],
      liveDemoUrl: "https://getmeraki.vercel.app/",
      githubUrl: "https://github.com/ErickBarbosa7"
    },
    {
      name: "Capitán Grill",
      slug: "capitangrill",
      description: "Plataforma integral para gestión de restaurante. Combina una moderna landing page con menú digital accesible por QR, y un dashboard administrativo para el control de inventario, registro de gastos y cierres diarios de caja.",
      stack: ["React", "Vite", ".NET", "MySQL", "Docker", "Vercel"],
      liveDemoUrl: "https://capitan-grill.vercel.app/inicio",
      githubUrl: "https://github.com/ErickBarbosa7/Capitan-Grill-Front.git",
      role: "Desarrollador Full-Stack",
      longDescription: "Una solución de extremo a extremo diseñada para un restaurante de estilo campestre. El proyecto resuelve dos necesidades: ofrecer un menú digital interactivo para los clientes mediante códigos QR, y proveer un panel de administración seguro para gestionar las finanzas diarias, el inventario y los gastos operativos.",
      keyFeatures: [
        "Landing page promocional con menú digital integrado.",
        "Panel administrativo protegido para dueños/gerentes.",
        "Módulo de control de inventario y registro de gastos.",
        "Sistema de caja con cálculos automáticos para cierres diarios."
      ],
      extendedStack: ["React", "Vite", "Tailwind CSS", ".NET Web API", "MySQL", "Entity Framework", "Vercel"]
    },
    {
      name: "Nestly",
      description: "Plataforma web para publicar y rentar casas y propiedades, construida desde cero para la materia de Ingeniería de Software.",
      role: "Desarrollo de Frontend y Base de Datos",
      challenge: "Proyecto iniciado desde cero para la materia de Ingeniería de Software: diseñamos y construimos una plataforma completa para publicar y rentar casas y propiedades. En un equipo de 4 integrantes fui responsable del frontend en Angular con Tailwind CSS, consumiendo la API REST de Laravel; también participé en el modelado de la base de datos relacional en MySQL y estandaricé el entorno de desarrollo del equipo con Docker, llevando la idea hasta un producto funcional.",
      features: [
        "Publicación y búsqueda de casas y propiedades en renta",
        "Gestión de reservas entre anfitriones y huéspedes",
        "Autenticación y perfiles de anfitrión y huésped",
        "Interfaz responsive construida con Tailwind CSS"
      ],
      stack: ["Angular", "Laravel", "MySQL", "Docker", "Tailwind CSS"],
      stackFull: ["Angular", "TypeScript", "Tailwind CSS", "Laravel", "PHP", "MySQL", "Docker", "Postman"],
      liveDemoUrl: "",
      githubUrl: "https://github.com/MikeRbl/Nestly_frntd.git"
    }
  ],
  skills: {
    frontend: ["HTML", "CSS", "Tailwind CSS", "JavaScript", "TypeScript", "React", "Angular"],
    backend: ["Node.js", "Laravel", "PHP", "Java", "C#", ".NET"],
    database: ["MySQL", "PostgreSQL", "MongoDB", "SQL"],
    tools: ["Git", "GitHub", "Docker", "Postman", "n8n", "Figma"],
    methodologies: ["Scrum/Sprints", "TSP (Team Software Process)", "Trabajo ágil en equipo"]
  },
  education: {
    degree: "Ingeniería en Sistemas",
    school: "Instituto Sanmiguelense",
    period: "2022 - 2026",
    status: "95% de la carrera concluido (con certificado). Pendiente: prácticas profesionales."
  },
  languages: [{ name: "Inglés", level: "B2" }],
  softSkills: [
    "Trabajo en equipo", 
    "Resolución de problemas",
      "Comunicación eficaz", 
      "Gestión del tiempo", 
      "Aprendizaje autónomo", 
      "Adaptabilidad", 
      "Responsabilidad",
      "Creatividad"
      
  ]
};

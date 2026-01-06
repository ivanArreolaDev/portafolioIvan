export const profile = {
  name: "Ivan Arreola",
  role: "Backend Developer",
  location: "Chihuahua, México",
  email: "ivanarreoladevop@gmail.com",
  linkedin: "https://www.linkedin.com/in/ivan-arreola-ruelas",
  summary:
    "Desarrollo APIs, integraciones y sistemas productivos. Me enfoco en arquitectura limpia, seguridad, performance y experiencia de usuario. Proyectos profesionales bajo NDA se documentan sin información sensible.",
  skills: [
    "Node.js", "Express", "MySQL", "JWT", "Swagger", "Python", "Postman",
    "Angular", "React", "TypeScript",
    "Integraciones (Google, Jira)", "APIs REST", "Arquitectura", "UI/UX", "GitHub", "Deployment",
  ],
};

export const projects = [
  {
    slug: "api-gestion-clientes-pagos-soporte",
    title: "API Empresarial a la Medida (NDA)",
    featured: true,
    type: "Proyecto Profesional",
    year: "2024–2025",
    stack: ["Node.js", "Express", "MySQL", "JWT", "Swagger", "Integraciones Externas"],
    summary:
      "API REST modular para centralizar operación empresarial y automatizar flujos clave. Diseñada para alta mantenibilidad, seguridad y consistencia entre múltiples consumidores (web y automatizaciones).",
    disclaimer:
      "Proyecto bajo NDA. La información publicada es de alto nivel y omite detalles operativos, endpoints, reglas internas y proveedores específicos.",

    impact: [
      "Centralización de servicios operativos en un solo punto de integración.",
      "Automatización de procesos repetitivos con reducción significativa de intervención manual.",
      "Mayor trazabilidad y consistencia de respuestas para consumidores internos.",
    ],

    architecture: [
      "API REST con autenticación basada en tokens y control de acceso por rutas.",
      "Separación por capas (rutas, controladores, servicios y validaciones).",
      "Persistencia en MySQL con pool de conexiones y manejo de errores controlado.",
      "Integraciones externas encapsuladas con políticas de timeouts y resiliencia.",
    ],

    challenges: [
      {
        title: "Resiliencia de integraciones externas",
        solution:
          "Estandarización de respuestas, manejo de timeouts y reintentos controlados, con logs para trazabilidad."
      },
      {
        title: "Seguridad y control de acceso",
        solution:
          "Autenticación token-based, validaciones por endpoint y controles para minimizar exposición de datos."
      },
      {
        title: "Evolución sin romper consumidores",
        solution:
          "Versionado lógico, contratos estables y compatibilidad progresiva para web/automatizaciones."
      }
    ],

    responsibilities: [
      "Diseño de arquitectura y definición de módulos a nivel de plataforma",
      "Implementación de endpoints y reglas de negocio (detalles omitidos por NDA)",
      "Integración con base de datos y optimización de consultas",
      "Seguridad, validación de entradas y manejo de errores",
      "Documentación técnica y soporte a despliegue",
      "Monitoreo, logs y mantenimiento evolutivo",
    ],

    modules: [
      { name: "Gestión Operativa", items: ["Entidades principales y flujos internos "] },
      { name: "Facturación y Pagos", items: ["Consulta/validación y automatización de procesos "] },
      { name: "Soporte y Seguimiento", items: ["Registro y trazabilidad de solicitudes "] },
      { name: "Integraciones", items: ["Conectores externos encapsulados "] },
      { name: "Seguridad y Observabilidad", items: ["Autenticación, validaciones, logging y métricas"] },
    ],
  },

  {
    slug: "banco-de-conocimiento-empresarial",
    title: "Banco de Conocimiento Empresarial (NDA)",
    featured: false,
    type: "Proyecto Profesional",
    year: "2023–2024",
    stack: ["Angular", "TypeScript", "Arquitectura Frontend", "UI/UX"],
    summary:
      "Aplicación web interna para centralizar conocimiento operativo, facilitando consulta, organización y mantenimiento de información clave para equipos de soporte y operaciones.",
    disclaimer:
      "Proyecto interno bajo NDA. La información publicada es de alto nivel y omite estructuras internas, flujos específicos y datos sensibles.",

    screenshots: [
      { src: "/projects/conocimiento/login.png", alt: "Pantalla de acceso (sanitizada)" },
      { src: "/projects/conocimiento/dashboard.png", alt: "Vista general de secciones (sanitizada)" },
    ],

    impact: [
      "Redujo la dependencia de conocimiento informal y comunicación ad-hoc.",
      "Mejoró tiempos de respuesta del equipo de soporte al acceder a información centralizada.",
      "Estandarizó la forma en que la información operativa es documentada y consultada.",
    ],

    architecture: [
      "Aplicación frontend desarrollada con Angular y TypeScript.",
      "Arquitectura basada en componentes reutilizables y separación de responsabilidades.",
      "Servicios dedicados para manejo de estado y acceso a datos.",
      "Diseño enfocado en usabilidad y mantenibilidad a largo plazo.",
    ],

    challenges: [
      {
        title: "Crecimiento continuo del contenido",
        solution:
          "Estructura modular y componentes desacoplados que permiten escalar secciones sin afectar la experiencia de usuario."
      }
    ],

    responsibilities: [
      "Diseño y desarrollo de componentes frontend",
      "Definición de estructura general de la aplicación",
      "Implementación de flujos de autenticación (alto nivel)",
      "Maquetación y mejoras de experiencia de usuario",
      "Soporte, mantenimiento y evolución funcional",
      "Documentación técnica para adopción interna",
    ],

    modules: [
      { name: "Gestión de Contenido", items: ["Organización y visualización de información interna (alto nivel)"] },
      { name: "Acceso y Navegación", items: ["Control de sesión y navegación estructurada"] },
      { name: "Interfaz de Usuario", items: ["Componentes reutilizables y consistencia visual"] },
    ],

    links: [],
  },

  {
    slug: "backend-web-corporativa",
    title: "Backend para Página Web Corporativa (NDA)",
    featured: false,
    type: "Proyecto Profesional",
    year: "2024",
    stack: ["Node.js", "Express", "API REST", "Arquitectura Backend"],
    summary:
      "Backend para sitio corporativo orientado a servir contenido dinámico y procesar solicitudes provenientes del frontend de forma segura y mantenible.",
    disclaimer:
      "Proyecto bajo NDA. Se omiten endpoints, estructuras internas y detalles de infraestructura.",

    screenshots: [
      { src: "/projects/pagina/pagina.png", alt: "Vista general de endpoints (sanitizada)" },
      { src: "/projects/pagina/cobertura.png", alt: "Flujos de validación (sanitizado)" },
    ],

    impact: [
      "Proporcionó una base backend sólida para un sitio web público.",
      "Mejoró la recepción y gestión de solicitudes desde formularios web.",
      "Facilitó futuras extensiones e integraciones sin reescrituras mayores.",
    ],

    architecture: [
      "API REST desarrollada con Express.",
      "Separación por capas: rutas, controladores y servicios.",
      "Validación de entradas y manejo de errores centralizado.",
      "Configuración por entorno para facilitar despliegues.",
    ],

    challenges: [
      {
        title: "Confiabilidad de formularios públicos",
        solution:
          "Validaciones, sanitización de entradas y respuestas consistentes para evitar errores y abuso."
      }
    ],

    responsibilities: [
      "Levantamiento de requerimientos técnicos",
      "Diseño de arquitectura backend",
      "Implementación de endpoints (alto nivel)",
      "Validaciones y middlewares",
      "Soporte y mantenimiento post-lanzamiento",
      "Despliegue en entorno productivo",
    ],

    modules: [
      { name: "API Backend", items: ["Servicios REST para consumo por frontend"] },
      { name: "Formularios", items: ["Procesamiento y validación de solicitudes"] },
      { name: "Arquitectura", items: ["Capas, middlewares y control de errores"] },
      { name: "Integraciones", items: ["Servicios externos encapsulados (alto nivel)"] },
    ],

    links: [],
  },

  {
    slug: "automatizacion-ventas-despacho-python",
    title: "Automatización Operativa Ventas / Instalaciones (NDA)",
    featured: false,
    type: "Proyecto Profesional",
    year: "2024",
    stack: ["Python", "MySQL", "Automatización", "Integraciones Externas"],
    summary:
      "Sistema de automatización para operaciones de ventas e instalaciones, orientado a reducir trabajo manual y mejorar trazabilidad mediante integraciones con herramientas externas.",
    disclaimer:
      "Proyecto interno bajo NDA. Se omiten proveedores específicos, reglas internas y flujos detallados.",

    impact: [
      "Automatizó flujos operativos a partir de eventos detectados en base de datos.",
      "Redujo tiempos de respuesta y carga operativa del equipo.",
      "Mejoró la trazabilidad y seguimiento de procesos mediante centralización.",
    ],

    architecture: [
      "Scripts en Python para ejecución programada y procesamiento incremental.",
      "Persistencia de estado para evitar reprocesamiento de eventos.",
      "Integraciones externas desacopladas del núcleo de negocio.",
      "Manejo de errores, logs y reintentos para robustez operativa.",
    ],

    challenges: [
      {
        title: "Consistencia y control de duplicados",
        solution:
          "Procesamiento incremental con persistencia de último evento procesado."
      },
      {
        title: "Confiabilidad de servicios externos",
        solution:
          "Estrategias de reintento, control de excepciones y trazabilidad mediante logs."
      }
    ],

    responsibilities: [
      "Diseño del flujo completo de automatización",
      "Implementación de lógica de detección de eventos",
      "Integración con base de datos",
      "Integración con herramientas externas (alto nivel)",
      "Diseño de plantillas de comunicación (alto nivel)",
      "Monitoreo y mantenimiento del sistema",
    ],

    modules: [
      { name: "Automatización", items: ["Procesamiento de eventos y ejecución de flujos"] },
      { name: "Persistencia", items: ["Control de estado y ejecución incremental"] },
      { name: "Integraciones", items: ["Conectores externos encapsulados"] },
      { name: "Observabilidad", items: ["Logs y control de errores"] },
    ],

    links: [],
  }
];

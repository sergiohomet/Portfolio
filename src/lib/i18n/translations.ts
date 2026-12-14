export type Locale = 'en' | 'es';

export type Translations = {
  nav: {
    home: string;
    experience: string;
    projects: string;
    contact: string;
  };
  hero: {
    subtitle: string;
    description: string;
    roleFreelance: string;
    roleStudy: string;
    btnProjects: string;
    btnExperience: string;
    btnCV: string;
  };
  experience: {
    sectionTitle: string;
    sersacTitle: string;
    sersacPeriod: string;
    sersacDevRole: string;
    sersacDevBullets: string[];
    sersacOperatorRole: string;
    sersacOperatorBullets: string[];
    freelanceTitle: string;
    freelancePeriod: string;
    freelanceBullets: string[];
    uployTitle: string;
    uployPeriod: string;
    uployBullets: string[];
  };
  projects: {
    sectionTitle: string;
    repository: string;
    tryIt: string;
    projectPreview: string;
    privateProject: string;
    caseProblem: string;
    caseSolution: string;
    caseResult: string;
    filterLabel: string;
    filterAll: string;
    filterBusiness: string;
    filterPersonal: string;
  };
  process: {
    sectionTitle: string;
    subtitle: string;
    steps: { title: string; text: string }[];
  };
  skills: {
    sectionTitle: string;
    technicalTitle: string;
    softTitle: string;
    categories: {
      foundations: string;
      framework: string;
      state: string;
      backend: string;
      tools: string;
      ai: string;
    };
    softSkills: string[];
  };
  education: {
    sectionTitle: string;
    degree1: string;
    period1: string;
    degree2: string;
  };
  contact: {
    sectionTitle: string;
    subtitle: string;
    findMe: string;
    linkedinText: string;
    whatsappText: string;
    whatsappMessage: string;
    copyEmail: string;
    copied: string;
  };
  contactForm: {
    title: string;
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
    namePlaceholder: string;
    messagePlaceholder: string;
    send: string;
    sending: string;
    successTitle: string;
    successMessage: string;
    errorTitle: string;
    nameValidation: string;
    emailValidation: string;
    messageValidation: string;
  };
};

export const translations: Record<Locale, Translations> = {
  en: {
    nav: {
      home: 'Home',
      experience: 'Experience',
      projects: 'Projects',
      contact: 'Contact me',
    },
    hero: {
      subtitle: 'Front End Developer · Freelance',
      description:
        'I build modern, scalable, results-oriented web applications. I integrate AI tools into my workflow to deliver higher-quality solutions with full end-to-end autonomy — from architecture to client delivery.',
      roleFreelance: 'Freelance Software Developer',
      roleStudy: 'UTN Student',
      btnProjects: 'My Projects',
      btnExperience: 'Experience',
      btnCV: 'Download CV',
    },
    experience: {
      sectionTitle: 'Work Experience',
      sersacTitle: 'Sersac SAS',
      sersacPeriod: 'October 2026 – Present · Famaillá, Tucumán',
      sersacDevRole: 'Full Stack Developer',
      sersacDevBullets: [
        "Development of the company's internal management system, currently in production.",
        'Independent modules: fortnightly payroll from daily hour logs, Excel timesheet import, attendance-clock reconciliation, payment orders and work certificates.',
        'Working on the operations side too lets me design the system around the real needs of the plant.',
        'Stack: React 19, TypeScript, Supabase (PostgreSQL with RLS and database tests), TanStack Query, React Hook Form, Zod and Vitest.',
      ],
      sersacOperatorRole: 'Machine Operator',
      sersacOperatorBullets: [
        'Operation of the lemon grading line with the Compac Sizer and Spectrim.',
        'Configuration of sizes, quality grades and defect and disease detection in the vision system.',
        "Setup of each new batch so the fruit is graded to each destination's requirements.",
      ],
      freelanceTitle: 'Freelance Software Developer',
      freelancePeriod: 'February 2025 – September 2026',
      freelanceBullets: [
        'Custom web application development for clients, with full ownership of the cycle: architecture, development, deployment and delivery.',
        'Integration of AI tools (Claude Code, Cursor, Gemini CLI) into the workflow to accelerate deliveries and improve code quality.',
        'Main stack: React, TypeScript, TailwindCSS, Next.js and Supabase.',
        'Direct management of client requirements, independent technical decisions and delivery of functional solutions.',
      ],
      uployTitle: 'Front End Developer – Uploy',
      uployPeriod: 'August 2024 – January 2025',
      uployBullets: [
        'Web application development with React, TypeScript and TailwindCSS.',
        '20% reduction in load times and reduction of production bugs.',
        'Implementation of reusable modular architecture for scalability.',
        'Addition of new features based on feedback, increasing user retention by 15%.',
      ],
    },
    projects: {
      sectionTitle: 'Featured Projects',
      repository: 'Repository',
      tryIt: 'Try it',
      projectPreview: 'Project preview',
      privateProject: 'Private project',
      caseProblem: 'Problem',
      caseSolution: 'Solution',
      caseResult: 'Result',
      filterLabel: 'Filter projects',
      filterAll: 'All',
      filterBusiness: 'Real businesses',
      filterPersonal: 'Personal projects',
    },
    process: {
      sectionTitle: 'How I Work',
      subtitle: 'A clear process, from the first conversation to a system people use every day.',
      steps: [
        { title: 'Understand the business', text: 'I start with the people who will use it: which processes they run today, what slows them down and what would make their work easier. That way the system solves the real problem, not just the request.' },
        { title: 'Build in small modules', text: 'I deliver in independent modules with automated tests and frequent reviews, so every part can be tried with real data before moving on to the next one.' },
        { title: 'Ship and improve', text: 'I deploy to production and keep adjusting based on real use: alerts, data checks and improvements that come from the people working with it every day.' },
      ],
    },
    skills: {
      sectionTitle: 'Skills',
      technicalTitle: 'Technical Skills',
      softTitle: 'Soft Skills',
      categories: {
        foundations: 'Web Foundations',
        framework: 'Frameworks & Stack',
        state: 'State & Routing',
        backend: 'Backend & Databases',
        tools: 'Tools & Workflow',
        ai: 'AI & Automation',
      },
      softSkills: [
        'Problem solving',
        'Autonomy and full ownership',
        'Client communication',
        'Independent project management',
        'Proactivity and adaptability',
        'Attention to detail',
        'Continuous learning',
        'Critical thinking',
        'Agile teamwork',
        'Time management',
      ],
    },
    education: {
      sectionTitle: 'Education',
      degree1: 'Programming Technician',
      period1: '2024 – Present',
      degree2: 'Technical Professional',
    },
    contact: {
      sectionTitle: 'Contact',
      subtitle: 'Want to know more about my profile or projects?',
      findMe: 'Or find me at:',
      linkedinText: 'Professional Profile',
      whatsappText: '+54 9 381 342-4158',
      whatsappMessage: "Hi Sergio, I saw your portfolio and I'd like to talk about a project.",
      copyEmail: 'Copy email',
      copied: 'Copied!',
    },
    contactForm: {
      title: 'Send me a message',
      nameLabel: 'Name',
      emailLabel: 'Email',
      messageLabel: 'Message',
      namePlaceholder: 'Your name',
      messagePlaceholder: 'Write your message here...',
      send: 'Send Message',
      sending: 'Sending...',
      successTitle: 'Message Sent!',
      successMessage: 'I will get back to you as soon as possible.',
      errorTitle: 'Failed to send',
      nameValidation: 'Name must be at least 2 characters.',
      emailValidation: 'Please enter a valid email address.',
      messageValidation: 'Message must be at least 10 characters.',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      experience: 'Experiencia',
      projects: 'Proyectos',
      contact: 'Contáctame',
    },
    hero: {
      subtitle: 'Front End Developer · Freelance',
      description:
        'Desarrollo aplicaciones web modernas, escalables y orientadas a resultados. Integro herramientas de IA en mi flujo de trabajo para entregar soluciones de mayor calidad con autonomía end-to-end: desde la arquitectura hasta la entrega al cliente.',
      roleFreelance: 'Freelance Software Developer',
      roleStudy: 'Estudiante en UTN',
      btnProjects: 'Mis Proyectos',
      btnExperience: 'Experiencia',
      btnCV: 'Descargar CV',
    },
    experience: {
      sectionTitle: 'Experiencia Laboral',
      sersacTitle: 'Sersac SAS',
      sersacPeriod: 'Octubre 2026 – Presente · Famaillá, Tucumán',
      sersacDevRole: 'Programador Full Stack',
      sersacDevBullets: [
        'Desarrollo del sistema de gestión interno de la empresa, hoy en producción.',
        'Módulos independientes: liquidación quincenal de sueldos a partir del registro diario de horas, importación de planillas desde Excel, control de horas contra el reloj de asistencia, y órdenes de pago y certificados de trabajo.',
        'Trabajar también en la operación me permite diseñar el sistema a partir de las necesidades reales de la planta.',
        'Stack: React 19, TypeScript, Supabase (PostgreSQL con RLS y tests de base de datos), TanStack Query, React Hook Form, Zod y Vitest.',
      ],
      sersacOperatorRole: 'Operario Maquinista',
      sersacOperatorBullets: [
        'Operación de la línea de clasificación de limón con el Sizer y el Spectrim de Compac.',
        'Configuración de calibres, categorías de calidad y detección de defectos y enfermedades en el sistema de visión.',
        'Configuración de cada lote nuevo para que la fruta salga clasificada según lo que pide cada destino.',
      ],
      freelanceTitle: 'Freelance Software Developer',
      freelancePeriod: 'Febrero 2025 – Septiembre 2026',
      freelanceBullets: [
        'Desarrollo de aplicaciones web a medida para clientes, con ownership completo del ciclo: arquitectura, desarrollo, despliegue y entrega.',
        'Integración de herramientas de IA (Claude Code, Cursor, Gemini CLI) en el flujo de trabajo para acelerar entregas y mejorar calidad del código.',
        'Stack principal: React, TypeScript, TailwindCSS, Next.js y Supabase.',
        'Gestión directa de requisitos con clientes, toma de decisiones técnicas independientes y entrega de soluciones funcionales.',
      ],
      uployTitle: 'Front End Developer – Uploy',
      uployPeriod: 'Agosto 2024 – Enero 2025',
      uployBullets: [
        'Desarrollo de aplicaciones web con React, TypeScript y TailwindCSS.',
        'Reducción de tiempos de carga en un 20% y disminución de bugs en producción.',
        'Implementación de arquitectura modular reutilizable para escalabilidad.',
        'Incorporación de nuevas funcionalidades basadas en feedback, aumentando la retención de usuarios en un 15%.',
      ],
    },
    projects: {
      sectionTitle: 'Proyectos Destacados',
      repository: 'Repositorio',
      tryIt: 'Probar',
      projectPreview: 'Visualización del proyecto',
      privateProject: 'Proyecto privado',
      caseProblem: 'Problema',
      caseSolution: 'Solución',
      caseResult: 'Resultado',
      filterLabel: 'Filtrar proyectos',
      filterAll: 'Todos',
      filterBusiness: 'Negocios reales',
      filterPersonal: 'Proyectos personales',
    },
    process: {
      sectionTitle: 'Cómo trabajo',
      subtitle: 'Un proceso claro, desde la primera charla hasta un sistema que la gente usa todos los días.',
      steps: [
        { title: 'Entender el negocio', text: 'Empiezo por las personas que lo van a usar: qué procesos hacen hoy, qué les cuesta y qué les facilitaría el trabajo. Así el sistema resuelve el problema real, no solo el pedido.' },
        { title: 'Construir por módulos', text: 'Entrego en módulos independientes, con tests automatizados y revisiones frecuentes, para que cada parte se pruebe con datos reales antes de pasar a la siguiente.' },
        { title: 'Publicar y mejorar', text: 'Lo pongo en producción y lo sigo ajustando a partir del uso real: avisos, controles de datos y mejoras que salen de quienes trabajan con él todos los días.' },
      ],
    },
    skills: {
      sectionTitle: 'Habilidades',
      technicalTitle: 'Habilidades Técnicas',
      softTitle: 'Habilidades Blandas',
      categories: {
        foundations: 'Fundamentos Web',
        framework: 'Frameworks & Stack',
        state: 'Estado & Routing',
        backend: 'Backend & Bases de datos',
        tools: 'Herramientas & Workflow',
        ai: 'IA & Automatización',
      },
      softSkills: [
        'Resolución de problemas',
        'Autonomía y ownership completo',
        'Comunicación con clientes',
        'Gestión de proyectos independiente',
        'Proactividad y adaptabilidad',
        'Atención al detalle',
        'Aprendizaje continuo',
        'Pensamiento crítico',
        'Trabajo en equipo ágil',
        'Gestión del tiempo',
      ],
    },
    education: {
      sectionTitle: 'Educación',
      degree1: 'Técnico en Programación',
      period1: '2024 – Actualidad',
      degree2: 'Técnico Profesional',
    },
    contact: {
      sectionTitle: 'Contacto',
      subtitle: '¿Quieres conocer más sobre mi perfil o proyectos?',
      findMe: 'O encuéntrame en:',
      linkedinText: 'Perfil Profesional',
      whatsappText: '+54 9 381 342-4158',
      whatsappMessage: 'Hola Sergio, vi tu portfolio y me gustaría hablar sobre un proyecto.',
      copyEmail: 'Copiar email',
      copied: '¡Copiado!',
    },
    contactForm: {
      title: 'Envíame un mensaje',
      nameLabel: 'Nombre',
      emailLabel: 'Email',
      messageLabel: 'Mensaje',
      namePlaceholder: 'Tu nombre',
      messagePlaceholder: 'Escribe tu mensaje aquí...',
      send: 'Enviar Mensaje',
      sending: 'Enviando...',
      successTitle: '¡Mensaje Enviado!',
      successMessage: 'Me pondré en contacto a la brevedad.',
      errorTitle: 'Error al enviar',
      nameValidation: 'El nombre debe tener al menos 2 caracteres.',
      emailValidation: 'Por favor, introduce un email válido.',
      messageValidation: 'El mensaje debe tener al menos 10 caracteres.',
    },
  },
};

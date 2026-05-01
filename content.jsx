// Bilingual content for Juan Mariano Maneiro's portfolio
const CONTENT = {
  es: {
    nav: { about: "Sobre mí", experience: "Experiencia", skills: "Skills", education: "Formación", contact: "Contacto", cv: "Descargar CV" },
    hero: {
      tag: "Disponible para nuevas oportunidades",
      name: "Juan Mariano\nManeiro",
      role: "Administrativo · Back Office · Asistente",
      pitch: "Encuentro la mejor opción posible y ataco las prioridades antes que cualquier otra cosa. Organizado, claro y enfocado en el resultado.",
      cta1: "Ver experiencia",
      cta2: "Contactar",
      meta: ["Belgrano, CABA", "ES Nativo · EN B1", "5+ años de experiencia"],
    },
    about: {
      kicker: "01 — Sobre mí",
      title: "Tareas",
      body: [
        "Soy administrativo con foco operativo. En mi día a día gestiono agenda y reuniones de Gerencia, manejo caja y facturación electrónica, factura a obras sociales y soporte transversal a las áreas que lo necesiten.",
        "Mi forma de trabajar es directa: identifico la P0, la resuelvo de la mejor manera posible entre las opciones disponibles, y recién después paso al resto. La organización no es un valor abstracto, es la herramienta que me permite mover varias cosas en paralelo sin que se caiga ninguna.",
        "Busco un rol administrativo en una multinacional que me desafíe y donde pueda crecer. Idealmente, sin atención al cliente en el front desk."
      ]
    },
    experience: {
      kicker: "02 — Experiencia",
      title: "Trayectoria",
      jobs: [
        {
          role: "Asistente de Administración",
          company: "Ocutech S.A.",
          period: "Oct 2022 — Actualidad",
          location: "CABA, Argentina",
          summary: "Soporte operativo y administrativo a Gerencia y áreas internas. Punto de contacto para tareas que cruzan finanzas, operaciones y atención al cliente.",
          bullets: [
            "Gestión integral de tareas administrativas y soporte a 3+ áreas operativas.",
            "Organización y coordinación de agenda y reuniones de Gerencia.",
            "Manejo de caja, control de movimientos y emisión de facturas electrónicas (ARCA).",
            "Facturación a obras sociales y gestión de transacciones administrativas.",
            "Optimización de procesos: redacto y envío comunicaciones a pacientes vía WhatsApp y mail.",
          ],
          stack: ["Excel", "Treelan", "Microsoft Office", "ARCA", "Gemini"]
        },
        {
          role: "Jefe de Turno · Vacunatorio COVID-19",
          company: "Gobierno de la Ciudad de Buenos Aires",
          period: "Abr 2020 — Sep 2021",
          location: "CABA, Argentina",
          summary: "Lideré el turno de un vacunatorio durante la campaña COVID-19. Equipo de 12 personas a cargo, abriendo y cerrando el centro operativo cada día.",
          bullets: [
            "Coordinación y supervisión de un equipo de 12 personas.",
            "Tiempo promedio de turno reducido en 13% durante mi gestión.",
            "Tasa de inasistencia bajada en 7% gracias a recordatorios proactivos por WhatsApp y mail.",
            "Control y gestión de stock, organización logística del establecimiento.",
            "Apertura, cierre y reporte diario al área central."
          ],
          stack: ["Coordinación", "Logística", "Stock", "Reportes"]
        },
        {
          role: "Atención al Cliente",
          company: "Bensimon S.A.",
          period: "Abr 2018 — Ago 2018",
          location: "CABA, Argentina",
          summary: "Primera experiencia en retail. Atención, caja y operativa diaria del local.",
          bullets: [
            "Atención al cliente y venta en piso.",
            "Control de stock y reposición.",
            "Apertura, cierre y arqueo de caja."
          ],
          stack: ["Retail", "Caja", "Stock"]
        }
      ]
    },
    skills: {
      kicker: "03 — Skills",
      title: "Cómo trabajo.",
      groups: [
        { name: "Administración", items: ["Gestión administrativa general", "Manejo de caja y facturación", "Facturación electrónica (ARCA)", "Facturación a obras sociales", "Control de stock", "Reportes y seguimiento"] },
        { name: "Coordinación", items: ["Coordinación de equipos (12+)", "Agenda y reuniones de Gerencia", "Organización logística", "Comunicación con stakeholders"] },
        { name: "Soft skills", items: ["Foco en P0", "Organización", "Aprendizaje rápido", "Comunicación clara", "Trabajo en equipo", "Compromiso"] },
        { name: "Tools", items: ["Excel", "Treelan", "Microsoft Office", "ARCA", "Google Workspace", "Gemini (AI)"] }
      ]
    },
    education: {
      kicker: "04 — Formación",
      title: "Educación y certificaciones",
      items: [
        { title: "Tecnicatura en Periodismo Deportivo", org: "TEA y DeporTEA", year: "2022", note: "Comunicación clara y producción profesional bajo deadline." },
        { title: "Bachillerato — Orientación Computación", org: "Colegio Secundario ESBA", year: "2019", note: "Base sólida en herramientas digitales y office." }
      ]
    },
    languages: {
      kicker: "05 — Idiomas",
      title: "Idiomas",
      items: [
        { lang: "Español", level: "Nativo", bar: 100 },
        { lang: "Inglés", level: "B1 · Intermedio", bar: 60 }
      ]
    },
    contact: {
      kicker: "06 — Contacto",
      title: "Hablemos.",
      body: "Si estás buscando alguien organizado, directo y con ganas de crecer en una multinacional — estoy disponible. La forma más rápida de llegarme es por mail o LinkedIn.",
      buttons: [
        { label: "Mail", value: "juanmaneirom@gmail.com", href: "mailto:juanmaneirom@gmail.com" },
        { label: "WhatsApp", value: "+54 11 5820-6065", href: "https://wa.me/5491158206065" },
        { label: "LinkedIn", value: "/in/juan-mariano-maneiro", href: "https://www.linkedin.com/in/juan-mariano-maneiro" },
        { label: "CV PDF", value: "Descargar archivo", href: "assets/Juan-Maneiro-CV.pdf", download: "Juan-Maneiro-CV.pdf" }
      ],
      location: "Belgrano, CABA — Argentina"
    },
    footer: { tagline: "Hecho con foco. Sin slop.", year: new Date().getFullYear() }
  },
  en: {
    nav: { about: "About", experience: "Experience", skills: "Skills", education: "Education", contact: "Contact", cv: "Download CV" },
    hero: {
      tag: "Open to new opportunities",
      name: "Juan Mariano\nManeiro",
      role: "Admin · Back Office · Assistant",
      pitch: "I solve. I find the best possible option and tackle priorities before anything else. Organized, clear, results-focused.",
      cta1: "See experience",
      cta2: "Get in touch",
      meta: ["Belgrano, Buenos Aires", "ES Native · EN B1", "5+ years of experience"],
    },
    about: {
      kicker: "01 — About",
      title: "What I do, no fluff.",
      body: [
        "Administrative professional with an operational focus. Day-to-day I manage executive calendars and meetings, handle cash and electronic invoicing, bill insurance providers, and provide cross-functional support to internal areas.",
        "My approach is direct: identify the P0, solve it the best way possible from the available options, and only then move on. Organization isn't an abstract value — it's the tool that lets me move multiple things in parallel without dropping any.",
        "I'm looking for an admin role at a multinational that challenges me and where I can grow — ideally not at the front-desk customer-facing seat."
      ]
    },
    experience: {
      kicker: "02 — Experience",
      title: "Track record",
      jobs: [
        {
          role: "Administrative Assistant",
          company: "Ocutech S.A.",
          period: "Oct 2022 — Present",
          location: "Buenos Aires, Argentina",
          summary: "Operational and administrative support for management and internal teams. The go-to person for tasks that cross finance, operations and customer support.",
          bullets: [
            "End-to-end admin support for 3+ operational areas.",
            "Calendar and meeting coordination for executive management.",
            "Cash handling, movement controls, electronic invoicing (ARCA).",
            "Insurance-provider billing and administrative transactions.",
            "Process optimization: I draft and send patient communications via WhatsApp and email, leveraging Gemini to iterate faster."
          ],
          stack: ["Excel", "Treelan", "Microsoft Office", "ARCA", "Gemini"]
        },
        {
          role: "Shift Lead · COVID-19 Vaccination Center",
          company: "Government of the City of Buenos Aires",
          period: "Apr 2020 — Sep 2021",
          location: "Buenos Aires, Argentina",
          summary: "Led an entire vaccination shift during the COVID-19 campaign. 12 people in my team, opening and closing the operational center daily.",
          bullets: [
            "Coordinated and supervised a 12-person team.",
            "Reduced average appointment time by 13% during my tenure.",
            "Cut no-show rate by 7% via proactive WhatsApp/email reminders.",
            "Stock control and on-site logistics.",
            "Daily open/close, end-of-day reporting to central operations."
          ],
          stack: ["Team lead", "Logistics", "Stock", "Reporting"]
        },
        {
          role: "Customer Service",
          company: "Bensimon S.A.",
          period: "Apr 2018 — Aug 2018",
          location: "Buenos Aires, Argentina",
          summary: "First retail role. Floor service, register, daily store ops.",
          bullets: [
            "Customer service and floor sales.",
            "Stock control and replenishment.",
            "Open/close and register reconciliation."
          ],
          stack: ["Retail", "Cash", "Stock"]
        }
      ]
    },
    skills: {
      kicker: "03 — Skills",
      title: "How I work.",
      groups: [
        { name: "Administration", items: ["General admin management", "Cash handling & invoicing", "Electronic invoicing (ARCA)", "Insurance-provider billing", "Stock control", "Reporting & follow-up"] },
        { name: "Coordination", items: ["Team coordination (12+)", "Executive calendar & meetings", "Logistics planning", "Stakeholder communication"] },
        { name: "Soft skills", items: ["P0 focus", "Organization", "Fast learning", "Clear communication", "Teamwork", "Commitment"] },
        { name: "Tools", items: ["Excel", "Treelan", "Microsoft Office", "ARCA", "Google Workspace", "Gemini (AI)"] }
      ]
    },
    education: {
      kicker: "04 — Education",
      title: "Education & certifications",
      items: [
        { title: "Sports Journalism Technical Degree", org: "TEA y DeporTEA", year: "2022", note: "Clear communication and pro-grade production under deadline." },
        { title: "High School — Computing track", org: "Colegio Secundario ESBA", year: "2019", note: "Solid base in digital tools and Office." }
      ]
    },
    languages: {
      kicker: "05 — Languages",
      title: "Languages",
      items: [
        { lang: "Spanish", level: "Native", bar: 100 },
        { lang: "English", level: "B1 · Intermediate", bar: 60 }
      ]
    },
    contact: {
      kicker: "06 — Contact",
      title: "Let's talk.",
      body: "If you're looking for someone organized, direct, and ready to grow at a multinational — I'm available. Email or LinkedIn is the fastest way to reach me.",
      buttons: [
        { label: "Mail", value: "juanmaneirom@gmail.com", href: "mailto:juanmaneirom@gmail.com" },
        { label: "WhatsApp", value: "+54 11 5820-6065", href: "https://wa.me/5491158206065" },
        { label: "LinkedIn", value: "/in/juan-mariano-maneiro", href: "https://www.linkedin.com/in/juan-mariano-maneiro" },
        { label: "CV PDF", value: "Download file", href: "assets/Juan-Maneiro-CV.pdf", download: "Juan-Maneiro-CV.pdf" }
      ],
      location: "Belgrano, Buenos Aires — Argentina"
    },
    footer: { tagline: "Built with focus. No slop.", year: new Date().getFullYear() }
  }
};

window.CONTENT = CONTENT;

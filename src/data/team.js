// Equipo visible en /nosotros: personas con formulario de contacto, áreas del equipo y mensaje de empresa basada en IA.
// Módulo puro (lo usan la página y el prerender). Voz de la web: «nosotros».

export const teamMembers = (pick) => [
  {
    id: 'lizette-grados',
    name: 'Lizette Grados',
    role: pick('IT Project Manager', 'IT Project Manager'),
    area: pick('Dirección de proyectos', 'Project management'),
    photo: '/brand/team-lizette-grados',
    bio: pick(
      'Ingeniera de sistemas, con un máster en Dirección y Gestión de Tecnologías de la Información y más de 15 años de experiencia en proyectos TIC en banca, salud, educación, telecomunicaciones y seguros. Formada en Inteligencia Artificial aplicada a la empresa, SAFe Advanced Scrum Master (Scaled Agile), Digital Product Management y Dirección de Proyectos PMBOK (Delaware), e instructora de ISTQB, la certificación internacional de pruebas de software. Diploma en sistemas de digital signage, retail media y retail tech en la era de la inteligencia artificial. Lleva la dirección de nuestros proyectos: que lo acordado se instale, funcione y se mida.',
      'Systems engineer with a master’s in IT Management and over 15 years of experience in ICT projects across banking, healthcare, education, telecoms and insurance. Trained in AI applied to business, SAFe Advanced Scrum Master (Scaled Agile), Digital Product Management and PMBOK Project Management (Delaware), and an ISTQB instructor, the international software testing certification. Diploma in digital signage, retail media and retail tech systems in the age of artificial intelligence. She leads our project management: what was agreed gets installed, works and is measured.'
    ),
    contactLabel: pick('Escribir a Lizette', 'Write to Lizette'),
    topic: pick('Proyectos, plazos y puesta en marcha', 'Projects, timelines and go-live')
  },
  {
    id: 'alvaro-menendez',
    name: 'Álvaro Menéndez',
    role: pick('Account Executive', 'Account Executive'),
    area: pick('Desarrollo de negocio', 'Business development'),
    photo: '/brand/team-alvaro-menendez',
    bio: pick(
      'Graduado en Comercio y Marketing, especializado en desarrollo de negocio y captación de clientes. Asesora a empresas y comercios en la incorporación de soluciones de pantallas digitales para mejorar su comunicación visual, promocionar sus productos y potenciar sus ventas a través de digital signage y otras retail tech.',
      'Graduate in Commerce and Marketing, specialised in business development and client acquisition. He advises companies and retailers on adopting digital screen solutions to improve their visual communication, promote their products and boost sales through digital signage and other retail tech.'
    ),
    contactLabel: pick('Escribir a Álvaro', 'Write to Álvaro'),
    topic: pick('Propuestas, diagnóstico de tienda y presupuestos', 'Proposals, store diagnostic and quotes')
  }
]

// Tres equipos. Sin cifras de plantilla ni compromisos de horario que no estén confirmados.
export const teamAreas = (pick) => [
  {
    id: 'operaciones',
    title: pick('Equipo de operaciones', 'Operations team'),
    body: pick(
      'Planifica, coordina e instala. Visita técnica, logística, puesta en marcha tienda a tienda y traspaso al cliente, con el mismo criterio en la primera tienda que en la número cincuenta.',
      'Plans, coordinates and installs. Technical visit, logistics, store-by-store go-live and hand-over to the client, with the same standard in the first store as in the fiftieth.'
    )
  },
  {
    id: 'comercial',
    title: pick('Equipo comercial', 'Sales team'),
    body: pick(
      'Entiende primero el negocio y después propone. Diagnóstico de tienda, propuesta con objetivo medible y una persona que responde de ella durante todo el proyecto.',
      'Understands the business first, then proposes. Store diagnostic, a proposal with a measurable goal and one person accountable for it throughout the project.'
    )
  },
  {
    id: 'mantenimiento',
    title: pick('Equipo de mantenimiento', 'Maintenance team'),
    body: pick(
      'Correctivo, preventivo y predictivo. Cada incidencia queda registrada con su tiempo de resolución en Lumen y el cliente ve el dato, no solo la promesa.',
      'Corrective, preventive and predictive. Every incident is logged with its resolution time in Lumen and the client sees the data, not just the promise.'
    )
  }
]

export const aiBasedTitle = (pick) => pick('Una empresa basada en IA, con criterio humano', 'An AI-based company, with human judgement')

export const aiBasedText = (pick) => pick(
  'Somos una empresa AI-based: la IA se ocupa de lo repetible (triaje de incidencias, lectura de etiquetas y números de serie, informes, seguimiento) y eso nos permite desplegar y gestionar los proyectos de forma más ágil, más certera y más enfocada en resultados. Así centramos el tiempo y el criterio humano en acertar con las claves que ayudan al negocio de nuestros clientes.',
  'We are an AI-based company: AI handles what is repeatable (incident triage, reading labels and serial numbers, reports, follow-up), which lets us roll out and manage projects more agilely, more accurately and with a sharper focus on results. That way we put human time and judgement into getting right the keys that help our clients’ business.'
)

export const teamIntro = (pick) => pick(
  'Detrás de cada proyecto hay personas con nombre. Escríbeles directamente.',
  'Behind every project there are people with names. Write to them directly.'
)

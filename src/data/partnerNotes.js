// Una nota por partner. Solo describe qué hace cada empresa y dónde encaja en un proyecto:
// no afirma certificaciones ni acuerdos que no estén confirmados por Roi.
export const partnerNotes = (pick) => [
  ['Navori Labs', pick('El CMS con el que trabajamos para crear, programar y publicar contenido desde un único panel. Lumen se sincroniza con Navori cada 5 minutos, y apostamos por él para proyectos de retail media.', 'The CMS we work with to create, schedule and publish content from a single dashboard. Lumen syncs with Navori every 5 minutes, and we are betting on it for retail media projects.')],
  ['TCL', pick('Fabricante de pantallas. Alianza tecnológica para proyectos de digital signage y retail tech.', 'Display manufacturer. Technology alliance for digital signage and retail tech projects.')],
  ['Sony', pick('Fabricante de pantallas y soluciones profesionales de imagen. Alianza tecnológica para proyectos de retail.', 'Manufacturer of displays and professional imaging solutions. Technology alliance for retail projects.')],
  ['Nunsys', pick('Alianza para llevar digital signage y retail tech a proyectos de retail.', 'Alliance to bring digital signage and retail tech to retail projects.')],
  ['LG', pick('Fabricante de pantallas profesionales; una de las marcas de hardware que consideramos según el proyecto.', 'Professional display manufacturer; one of the hardware brands we consider depending on the project.')],
  ['Philips', pick('Fabricante de pantallas profesionales; una de las marcas de hardware que consideramos según el proyecto.', 'Professional display manufacturer; one of the hardware brands we consider depending on the project.')],
  ['Hisense', pick('Fabricante de pantallas; hardware que consideramos cuando el proyecto lo pide.', 'Display manufacturer; hardware we consider when the project calls for it.')],
  ['Unilumin', pick('Fabricante de pantallas LED, una opción para escaparates y espacios donde se necesita más impacto.', 'LED display manufacturer, an option for shopfronts and spaces that need more impact.')],
  ['Hikvision', pick('Fabricante de equipos de vídeo y pantallas profesionales; hardware que consideramos según el proyecto y que pasa por nuestros criterios de homologación y ciberseguridad.', 'Manufacturer of video equipment and professional displays; hardware we consider per project, which goes through our qualification and cybersecurity criteria.')],
  ['Milesight', pick('Fabricante de sensores y cámaras IoT, útiles para contar personas y medir condiciones del entorno.', 'IoT sensor and camera manufacturer, useful for people counting and measuring environmental conditions.')],
  ['Flame Analytics', pick('Retail analytics: afluencia y comportamiento en tienda. Los datos de retail analytics llegan a Lumen y de ahí a tu herramienta de BI o a tu data lake.', 'Retail analytics: footfall and in-store behaviour. Retail analytics data reaches Lumen and from there your BI tool or data lake.')]
]
export const partnerNotesIntro = (pick) => pick(
  'Qué aporta cada uno. Elegimos hardware y software por proyecto, no por catálogo; esta lista describe el ecosistema con el que trabajamos y no es una lista de certificaciones.',
  'What each one brings. We choose hardware and software per project, not by catalogue; this list describes the ecosystem we work with and is not a list of certifications.'
)

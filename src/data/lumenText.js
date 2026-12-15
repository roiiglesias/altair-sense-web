// Textos de Lumen como capa integradora y del CMS (decisión de Roi, 15 dic 2026).
// Se usan en /lumen, /soluciones, el prerender y llms.txt, para que digan lo mismo en todas partes.
export const lumenIntegrator = (pick) => pick(
  'Lumen es la capa que integra tu retail: monitoriza las pantallas y los equipos, gestiona el inventario y las incidencias con su SLA, y se conecta a tu CMS (hoy sincroniza con Navori cada 5 minutos y recibe datos de otros CMS por webhook). Sus datos están disponibles por una API abierta de solo lectura, en CSV, JSON y NDJSON, con acceso por token que puedes limitar y revocar, para llevarlos a tu herramienta de BI o a tu data lake y comprobar que la tecnología funciona en tienda y que se cumplen los objetivos de negocio.',
  'Lumen is the layer that integrates your retail operation: it monitors screens and equipment, manages inventory and incidents with their SLA, and connects to your CMS (today it syncs with Navori every 5 minutes and receives data from other CMSs via webhooks). Its data is available through an open, read-only API in CSV, JSON and NDJSON, with token access you can scope and revoke, so you can take it to your BI tool or data lake and check both that the technology works in store and that business goals are met.'
)

export const lumenShort = (pick) => pick(
  'Lumen es la capa que integra tu retail: monitoriza pantallas y equipos, gestiona inventario e incidencias con su SLA, se conecta a tu CMS y ofrece una API abierta de solo lectura para tu herramienta de BI o tu data lake.',
  'Lumen is the layer that integrates your retail operation: it monitors screens and equipment, manages inventory and incidents with their SLA, connects to your CMS and offers an open, read-only API for your BI tool or data lake.'
)

export const cmsText = (pick) => pick(
  'Trabajamos con Navori como CMS para crear, programar y publicar contenido en toda tu red de pantallas desde un único panel. Lumen se conecta además a cualquier otro CMS que ya uses.',
  'We work with Navori as the CMS to create, schedule and publish content across your whole screen network from a single dashboard. Lumen also connects to any other CMS you already use.'
)

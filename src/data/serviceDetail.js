import { MonitorCheck, Palette, SearchCheck, Package, Recycle, Wifi, Wrench } from 'lucide-react'

// Siete líneas de servicio de NUVsense, cada una con su propia URL (/servicios/<slug>).
// Texto deliberadamente de alcance: dice hasta dónde llegamos sin entrar en el método.
export function serviceDetails(pick) {
  return [
    {
      slug: 'cms-y-campanas', icon: MonitorCheck, group: pick('Contenido en pantalla', 'On-screen content'),
      title: pick('Operación del CMS y de las campañas', 'CMS and campaign operations'),
      tagline: pick('Cada contenido, en la pantalla correcta, a su hora y en su versión aprobada.', 'Every piece of content on the right screen, on time and in its approved version.'),
      intro: pick(
        'Operamos el CMS de cada tienda o red sin pedirte que cambies de fabricante. Tú decides la campaña; nosotros respondemos de que llegue a la pantalla y de que se pueda demostrar.',
        'We operate the CMS of each store or network without asking you to change manufacturer. You decide the campaign; we make sure it reaches the screen and can be proven.'
      ),
      includes: [
        pick('Programación con inicio y retirada automáticos, también fuera de horario.', 'Scheduling with automatic start and withdrawal, also outside office hours.'),
        pick('Segmentación por etiquetas de punto de venta, zona e idioma.', 'Segmentation by store tag, area and language.'),
        pick('Retirada rápida de un contenido erróneo, cualquier día de la semana.', 'Fast withdrawal of faulty content, any day of the week.'),
        pick('Prueba de emisión y lectura de lo que realmente se vio frente a lo planificado.', 'Proof of play and a reading of what was actually shown against what was planned.')
      ],
      automate: [
        pick('Calendario, inicio y retirada de campañas.', 'Calendar, campaign start and withdrawal.'),
        pick('Cruce entre lo planificado y lo emitido.', 'Cross-check between what was planned and what played.'),
        pick('Aviso cuando una pantalla no está en condiciones de emitir.', 'Alert when a screen is not in a condition to play.')
      ],
      human: [
        pick('Qué contenido entra en cada zona y cuándo.', 'Which content goes into each area and when.'),
        pick('Qué se retira ante la duda, antes de que sea un problema.', 'What is withdrawn when in doubt, before it becomes a problem.'),
        pick('Quién aprueba cada pieza.', 'Who approves each piece.')
      ],
      limits: [
        pick('No creamos la estrategia creativa de tu marca: la respetamos y la hacemos funcionar en pantalla.', 'We do not create your brand creative strategy: we respect it and make it work on screen.'),
        pick('No prometemos resultados de venta de una campaña concreta.', 'We do not promise sales results for a specific campaign.')
      ],
      questions: [
        pick('¿Sabrías decir hoy cuántas horas estuvo cada pantalla emitiendo la campaña correcta?', 'Could you say today how many hours each screen played the right campaign?'),
        pick('¿Quién puede retirar un contenido un domingo por la tarde?', 'Who can withdraw content on a Sunday afternoon?')
      ],
      refs: ['ai', 'security']
    },
    {
      slug: 'contenidos-y-adaptacion', icon: Palette, group: pick('Contenido en pantalla', 'On-screen content'),
      title: pick('Adaptación de contenidos', 'Content adaptation'),
      tagline: pick('Una pieza pensada para redes o para papel no funciona igual en un mostrador.', 'A piece designed for social media or print does not work the same on a counter.'),
      intro: pick(
        'Adaptar no es cambiar el tamaño. Es decidir qué se ve, cuánto dura y qué se lee en el tiempo real que una persona pasa delante de la pantalla. Aquí es donde más se nota que un entorno «sencillo» no lo es.',
        'Adapting is not resizing. It is deciding what is seen, how long it lasts and what is read in the real time a person spends in front of the screen. This is where it shows most that a "simple" environment is not.'
      ),
      includes: [
        pick('Revisión de cada pieza con criterio de pantalla: imagen, color, texto, lenguaje, ritmo y contexto.', 'Review of every piece with a screen criterion: image, colour, text, language, rhythm and context.'),
        pick('Versiones por formato, idioma y entorno.', 'Versions by format, language and environment.'),
        pick('Control previo a la publicación y registro de qué versión se aprobó.', 'Pre-publication check and a record of which version was approved.'),
        pick('Lectura del impacto para decidir qué repetir y qué dejar.', 'A reading of impact to decide what to repeat and what to drop.')
      ],
      automate: [
        pick('Reencuadres y versiones por formato.', 'Reframing and versions by format.'),
        pick('Comprobaciones de legibilidad y contraste.', 'Legibility and contrast checks.'),
        pick('Reglas de calidad antes de publicar.', 'Quality rules before publishing.')
      ],
      human: [
        pick('Qué mensaje merece una pieza propia para cada tienda o zona.', 'Which message deserves its own piece for each store or area.'),
        pick('El tono de cada línea de producto.', 'The tone of each product line.'),
        pick('Cuándo un contenido en bucle ya no aporta nada.', 'When looping content no longer adds anything.')
      ],
      limits: [
        pick('Trabajamos después de la creatividad y la aprobación de tu marca o agencia, nunca en su lugar.', 'We work after your brand or agency creative and approval, never in their place.'),
        pick('No analizamos a las personas que miran la pantalla salvo que el cliente lo solicite y la normativa lo permita.', 'We do not analyse the people looking at the screen unless the client requests it and the regulations allow it.')
      ],
      questions: [
        pick('¿Cuánto del contenido de tus pantallas fue pensado para una pantalla?', 'How much of the content on your screens was designed for a screen?'),
        pick('¿Qué parte lleva meses en bucle sin que nadie la revise?', 'Which part has been looping for months without anyone reviewing it?')
      ],
      refs: ['ai']
    },
    {
      slug: 'monitorizacion-y-soporte-remoto', icon: SearchCheck, group: pick('Soporte', 'Support'),
      title: pick('Monitorización y soporte remoto N1 y N2', 'Monitoring and remote support L1 and L2'),
      tagline: pick('Cada incidencia, del aviso al cierre, en un único ticket.', 'Every incident, from alert to closure, in a single ticket.'),
      intro: pick(
        'Vigilamos el parque cada día y agotamos la vía remota antes de enviar a nadie. Si hace falta una visita, es el mismo ticket el que pasa a campo: ni se pierde información ni se pregunta dos veces.',
        'We watch the estate every day and exhaust the remote route before sending anyone. If a visit is needed, it is the same ticket that moves to the field: no information is lost and nothing is asked twice.'
      ),
      includes: [
        pick('Apertura de incidencias desde las alertas del CMS y desde un portal sin credenciales.', 'Incident creation from CMS alerts and from a portal that needs no credentials.'),
        pick('Triaje, prioridad y compromiso de tiempo según el nivel de servicio (4 h, 8 h, siguiente día laborable o dos).', 'Triage, priority and time commitment according to the service level (4 h, 8 h, next business day or two).'),
        pick('Diagnóstico y resolución remota con causa raíz documentada.', 'Diagnosis and remote resolution with a documented root cause.'),
        pick('Cierre verificado: el ticket no se cierra hasta comprobar que la pantalla funciona.', 'Verified closure: the ticket is not closed until the screen is checked to work.')
      ],
      automate: [
        pick('Apertura, categorización y prioridad.', 'Creation, categorisation and priority.'),
        pick('Cómputo de plazos y avisos de riesgo.', 'Deadline counting and risk alerts.'),
        pick('Sugerencias de diagnóstico a partir de casos parecidos, cuando hay histórico suficiente.', 'Diagnosis suggestions from similar cases, once there is enough history.')
      ],
      human: [
        pick('El diagnóstico definitivo y la decisión de enviar o no una visita.', 'The final diagnosis and the decision to send a visit or not.'),
        pick('La comunicación con la tienda cuando algo se complica.', 'Communication with the store when something gets complicated.'),
        pick('Qué incidencia merece convertirse en conocimiento reutilizable.', 'Which incident deserves to become reusable knowledge.')
      ],
      limits: [
        pick('La IA sugiere y una persona revisa: no decide sola nada que afecte al servicio.', 'AI suggests and a person reviews: it decides nothing on its own that affects the service.'),
        pick('No seguimos a los técnicos durante su jornada ni tomamos decisiones automáticas sobre personas.', 'We do not track technicians during their working day or make automated decisions about people.')
      ],
      questions: [
        pick('¿Cuántas de tus incidencias llegan a una visita que se podría haber evitado?', 'How many of your incidents end in a visit that could have been avoided?'),
        pick('¿Quién responde de una pantalla apagada: tú, tu operador o tu integrador?', 'Who answers for a screen that is off: you, your operator or your integrator?')
      ],
      refs: ['ai', 'security', 'sustainability']
    },
    {
      slug: 'inventario-y-activos', icon: Package, group: pick('Parque instalado', 'Installed estate'),
      title: pick('Inventario y registro único del parque', 'Inventory and single asset register'),
      tagline: pick('Saber qué tienes, dónde está y hasta cuándo está cubierto.', 'Know what you have, where it is and until when it is covered.'),
      intro: pick(
        'Un parque que solo se conoce sobre el terreno no se puede gestionar. Mantenemos un único registro vivo, que se actualiza con cada instalación, sustitución o baja, y que es tuyo.',
        'An estate that is only known on the ground cannot be managed. We keep a single living register, updated with every installation, replacement or removal, and it is yours.'
      ),
      includes: [
        pick('Ficha por equipo con serie, modelo, ubicación y estado de garantía.', 'Per-device record with serial number, model, location and warranty status.'),
        pick('Trazabilidad hasta la instalación de origen.', 'Traceability back to the original installation.'),
        pick('Informe periódico de altas, bajas, sustituciones y registros incompletos.', 'Periodic report of additions, removals, replacements and incomplete records.'),
        pick('Exportación en formatos abiertos y acceso por API.', 'Export in open formats and API access.')
      ],
      automate: [
        pick('Alta y actualización desde los partes de campo.', 'Creation and update from field work orders.'),
        pick('Barrido de garantías.', 'Warranty sweeps.'),
        pick('Detección de duplicados y datos incompletos.', 'Detection of duplicates and incomplete data.')
      ],
      human: [
        pick('La clasificación de cada equipo cuando los datos no son concluyentes.', 'The classification of each device when the data is not conclusive.'),
        pick('Qué se da de baja y cuándo.', 'What is retired and when.')
      ],
      limits: [
        pick('El registro es del cliente: no creamos una versión paralela ni retenemos tus datos.', 'The register belongs to the client: we do not create a parallel version or hold your data hostage.')
      ],
      questions: [
        pick('¿Coincide tu hoja de cálculo con lo que hay realmente en tienda?', 'Does your spreadsheet match what is actually in store?'),
        pick('¿Sabes qué equipos tienen la garantía a punto de caducar?', 'Do you know which devices have a warranty about to expire?')
      ],
      refs: ['security', 'sustainability']
    },
    {
      slug: 'hardware-reutilizar-antes-que-sustituir', icon: Recycle, group: pick('Parque instalado', 'Installed estate'),
      title: pick('Hardware: reutilizar antes que sustituir', 'Hardware: reuse before replacing'),
      tagline: pick('La decisión de qué se cambia la toman los datos, no quien vende el equipo.', 'What gets replaced is decided by data, not by whoever sells the equipment.'),
      intro: pick(
        'Somos agnósticos de fabricante, y eso nos permite aconsejar sin interés en vender más pantallas. Valoramos el parque que ya tienes y solo recomendamos sustituir lo que no es compatible, fiable o rentable.',
        'We are manufacturer-agnostic, which lets us advise without an interest in selling more screens. We assess the estate you already have and only recommend replacing what is not compatible, reliable or cost-effective.'
      ),
      includes: [
        pick('Diagnóstico del parque con criterios claros y compartidos.', 'Assessment of the estate against clear, shared criteria.'),
        pick('Propuesta de qué reutilizar, qué actualizar y qué sustituir, para tu validación.', 'A proposal of what to reuse, what to update and what to replace, for your validation.'),
        pick('Suministro y puesta a punto de equipos profesionales cuando hace falta sustituir.', 'Supply and set-up of professional equipment when replacement is needed.'),
        pick('Seguimiento de garantías, RMA y gestión de residuos de aparatos al final de vida.', 'Warranty and RMA follow-up and end-of-life electronic waste management.')
      ],
      automate: [
        pick('Clasificación inicial de cada equipo.', 'Initial classification of each device.'),
        pick('Seguimiento de garantías y reparaciones.', 'Tracking of warranties and repairs.')
      ],
      human: [
        pick('La decisión final de sustituir, con el cliente.', 'The final decision to replace, with the client.'),
        pick('La elección del modelo adecuado para cada entorno.', 'Choosing the right model for each environment.')
      ],
      limits: [
        pick('No condicionamos el servicio a que compres el hardware con nosotros.', 'We do not make the service conditional on buying the hardware from us.')
      ],
      questions: [
        pick('¿Cuánto de lo que se ha sustituido en tu red estaba realmente averiado?', 'How much of what has been replaced in your network was actually faulty?'),
        pick('¿Quién se ocupa del equipo cuando llega al final de su vida útil?', 'Who deals with the equipment when it reaches the end of its life?')
      ],
      refs: ['sustainability', 'security']
    },
    {
      slug: 'conectividad-y-datos', icon: Wifi, group: pick('Infraestructura', 'Infrastructure'),
      title: pick('Conectividad y datos', 'Connectivity and data'),
      tagline: pick('Una pantalla que depende del Wi-Fi de la tienda es una pantalla que nadie controla.', 'A screen that depends on store Wi-Fi is a screen nobody controls.'),
      intro: pick(
        'Muchas pantallas fallan por una causa ajena a la pantalla: una contraseña que cambia, un operador distinto, una línea sin datos. Tratamos la conectividad como parte del servicio, no como un problema de otro.',
        'Many screens fail for a cause that has nothing to do with the screen: a changed password, a different operator, a line without data. We treat connectivity as part of the service, not as someone else\'s problem.'
      ),
      includes: [
        pick('Revisión de la conectividad de cada punto y propuesta de la opción más estable.', 'Review of each location\'s connectivity and proposal of the most stable option.'),
        pick('Inventario de líneas y conexiones asociado a cada equipo.', 'Inventory of lines and connections linked to each device.'),
        pick('Alertas de consumo o comportamiento anómalo.', 'Alerts on abnormal usage or behaviour.'),
        pick('Datos de estado, uso e incidencias reunidos en un único lugar.', 'Status, usage and incident data gathered in one place.')
      ],
      automate: [
        pick('Detección de pérdida de conexión y resincronización.', 'Detection of connection loss and resynchronisation.'),
        pick('Conciliación de líneas y consumos.', 'Reconciliation of lines and usage.')
      ],
      human: [
        pick('La decisión de cuándo mantener la red del local y cuándo no.', 'The decision on when to keep the store network and when not to.'),
        pick('La relación con el operador cuando hay que escalar.', 'The relationship with the operator when something needs escalating.')
      ],
      limits: [
        pick('Trabajamos con tu operador o con el que se acuerde; no imponemos uno.', 'We work with your operator or whichever is agreed; we do not impose one.')
      ],
      questions: [
        pick('¿Cuántas de tus pantallas dependen de una red que no controlas?', 'How many of your screens depend on a network you do not control?'),
        pick('¿Qué pasa con tus pantallas cuando se cae la conexión un fin de semana?', 'What happens to your screens when the connection drops over a weekend?')
      ],
      refs: ['security']
    },
    {
      slug: 'instalacion-y-mantenimiento', icon: Wrench, group: pick('Campo', 'Field'),
      title: pick('Instalación, intervenciones y mantenimiento', 'Installation, interventions and maintenance'),
      tagline: pick('Cada visita deja evidencia, y cada evidencia enseña algo al siguiente servicio.', 'Every visit leaves evidence, and every piece of evidence teaches the next service something.'),
      intro: pick(
        'Cuando hay que ir a la tienda, la visita sigue el mismo estándar con independencia de quién vaya. Y combinamos mantenimiento correctivo, preventivo y predictivo para que cada vez haya menos que corregir.',
        'When someone has to go to the store, the visit follows the same standard regardless of who goes. And we combine corrective, preventive and predictive maintenance so that there is less to fix each time.'
      ),
      includes: [
        pick('Planificación de intervenciones con checklists obligatorios.', 'Intervention planning with mandatory checklists.'),
        pick('Parte de trabajo desde el móvil con fotografías, datos del equipo y firma de conformidad.', 'Work order from the phone with photos, device data and client sign-off.'),
        pick('Coordinación con el fabricante cuando la incidencia lo exige, en el mismo hilo de seguimiento.', 'Coordination with the manufacturer when the incident requires it, in the same follow-up thread.'),
        pick('Informe periódico de servicio con SLA cumplido y resolución en remoto.', 'Periodic service report with SLA met and remote resolution.')
      ],
      automate: [
        pick('Lectura de serie y MAC desde la etiqueta.', 'Reading of serial number and MAC from the label.'),
        pick('Conversión del parte en registro de inventario.', 'Conversion of the work order into an inventory record.'),
        pick('Detección de patrones por modelo y entorno para anticipar fallos.', 'Detection of patterns by model and environment to anticipate failures.')
      ],
      human: [
        pick('La reparación y el criterio sobre el terreno.', 'The repair and on-site judgement.'),
        pick('Qué intervención preventiva merece la pena y cuál no.', 'Which preventive intervention is worth it and which is not.')
      ],
      limits: [
        pick('La previsión de averías solo se activa cuando hay histórico suficiente; antes no la prometemos.', 'Failure forecasting is only switched on when there is enough history; before that we do not promise it.')
      ],
      questions: [
        pick('¿Qué evidencia tienes hoy de la última visita técnica a tus tiendas?', 'What evidence do you have today of the last technical visit to your stores?'),
        pick('¿Cuántas visitas se repiten por la misma causa?', 'How many visits are repeated for the same cause?')
      ],
      refs: ['sustainability', 'security', 'ai']
    }
  ]
}

// Marco de referencia de la UE. Son directrices que seguimos, no certificaciones.
export function euFramework(pick) {
  return [
    {
      key: 'ai', title: pick('Inteligencia artificial', 'Artificial intelligence'),
      lead: pick('La IA acompaña, pero decide una persona.', 'AI supports, but a person decides.'),
      items: [
        pick('Reglamento (UE) 2024/1689 de Inteligencia Artificial: usos de riesgo mínimo, transparencia y supervisión humana.', 'Regulation (EU) 2024/1689 on Artificial Intelligence: minimal-risk uses, transparency and human oversight.'),
        pick('Alfabetización en IA del equipo y registro de qué sugirió la IA y si se aceptó.', 'AI literacy for the team and a record of what AI suggested and whether it was accepted.'),
        pick('No analizamos personas salvo que se solicite y la normativa lo permita.', 'We do not analyse people unless requested and permitted by the regulations.')
      ]
    },
    {
      key: 'security', title: pick('Seguridad y datos', 'Security and data'),
      lead: pick('Datos mínimos, accesos por rol y trazabilidad.', 'Minimum data, role-based access and traceability.'),
      items: [
        pick('Reglamento (UE) 2016/679 (RGPD) y LOPDGDD, con datos personales mínimos.', 'Regulation (EU) 2016/679 (GDPR) and Spanish LOPDGDD, with minimum personal data.'),
        pick('Directiva (UE) 2022/2555 (NIS2) como referencia para la gestión de riesgos de ciberseguridad y de la cadena de suministro.', 'Directive (EU) 2022/2555 (NIS2) as a reference for cybersecurity and supply-chain risk management.'),
        pick('Reglamento (UE) 2024/2847 (Ley de Ciberresiliencia) como criterio al elegir equipos conectados.', 'Regulation (EU) 2024/2847 (Cyber Resilience Act) as a criterion when choosing connected equipment.')
      ]
    },
    {
      key: 'sustainability', title: pick('Sostenibilidad', 'Sustainability'),
      lead: pick('Remoto antes que visita, reutilizar antes que sustituir.', 'Remote before a visit, reuse before replacing.'),
      items: [
        pick('Directiva 2012/19/UE (RAEE) para la gestión de residuos de aparatos eléctricos y electrónicos.', 'Directive 2012/19/EU (WEEE) for the management of waste electrical and electronic equipment.'),
        pick('Reglamento (UE) 2024/1781 de Diseño Ecológico: durabilidad y reparabilidad como criterios de selección.', 'Regulation (EU) 2024/1781 on Ecodesign: durability and repairability as selection criteria.'),
        pick('Directiva (UE) 2024/1799 de derecho a reparar, para alargar la vida útil de los equipos.', 'Directive (EU) 2024/1799 on the right to repair, to extend the useful life of equipment.')
      ]
    }
  ]
}

export const FRAMEWORK_NOTE = (pick) => pick(
  'Son las directrices que seguimos y que exigimos a Lumen y al resto de aplicaciones que utilizamos. No las presentamos como certificaciones: cuando tengamos un sello propio, lo indicaremos con su alcance.',
  'These are the guidelines we follow and require of Lumen and of the other applications we use. We do not present them as certifications: when we hold a seal of our own, we will state it with its scope.'
)

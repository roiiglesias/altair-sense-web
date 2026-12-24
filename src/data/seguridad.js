// Seguridad, privacidad e IA responsable (texto de Roi, 24 dic 2026):
// seguimos los protocolos que exigen el RGPD y el AI Act, con controles de calidad de la IA y de seguridad de la información.
// No se afirman certificaciones (ISO, SOC 2…) que Roi no haya confirmado.
export const seguridadPage = (pick) => ({
  seoTitle: pick('Seguridad, privacidad e IA responsable', 'Security, privacy and responsible AI'),
  seoDescription: pick(
    'Cumplimos los protocolos del RGPD y del AI Act y aplicamos controles de calidad de la IA y de seguridad de la información en cada proyecto de digital signage y retail tech.',
    'We follow the GDPR and AI Act protocols and apply AI quality and information security controls in every digital signage and retail tech project.'
  ),
  eyebrow: pick('Seguridad y confianza', 'Security and trust'),
  h1: pick('Seguridad, privacidad e IA responsable', 'Security, privacy and responsible AI'),
  lead: pick(
    'Trabajamos con datos de la operación de tus tiendas y de tus pantallas, y a veces con datos de personas. Por eso seguimos todos los protocolos que exigen el RGPD y el Reglamento europeo de IA (AI Act), y aplicamos controles de calidad de la IA y de seguridad de la información en cada proyecto.',
    'We work with data from the operation of your stores and screens, and sometimes with data about people. That is why we follow all the protocols required by the GDPR and the EU AI Act, and apply AI quality and information security controls in every project.'
  ),
  sections: [
    {
      id: 'rgpd',
      title: pick('Protección de datos (RGPD)', 'Data protection (GDPR)'),
      lead: pick(
        'Cumplimos el Reglamento (UE) 2016/679 y la LOPDGDD desde el diseño de cada proyecto.',
        'We comply with Regulation (EU) 2016/679 and Spanish LOPDGDD from the design of every project.'
      ),
      items: [
        pick('Datos personales mínimos: solo tratamos los que el proyecto necesita.', 'Minimum personal data: we only process what the project needs.'),
        pick('No vendemos ni cedemos datos a terceros para sus propios fines.', 'We do not sell or disclose data to third parties for their own purposes.'),
        pick('Los proveedores que intervienen actúan como encargados del tratamiento bajo contrato (art. 28 RGPD) y siguen nuestras instrucciones.', 'The providers involved act as processors under contract (Art. 28 GDPR) and follow our instructions.'),
        pick('Ejercicio de derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad en info@altairsense.com.', 'Exercise of rights of access, rectification, erasure, objection, restriction and portability at info@altairsense.com.')
      ]
    },
    {
      id: 'ia',
      title: pick('IA responsable (AI Act)', 'Responsible AI (AI Act)'),
      lead: pick(
        'La IA acelera el despliegue y la gestión; las decisiones que importan las toma una persona.',
        'AI speeds up deployment and management; the decisions that matter are taken by a person.'
      ),
      items: [
        pick('Seguimos los protocolos que exige el Reglamento europeo de IA (AI Act).', 'We follow the protocols required by the EU AI Act.'),
        pick('Controles de calidad de la IA: antes de usar un modelo o una función, lo homologamos en funcionalidad, riesgos, RGPD y seguridad.', 'AI quality controls: before using a model or a function, we vet it for functionality, risks, GDPR and security.'),
        pick('IA-agnósticos: elegimos el modelo que mejor encaja en cada proyecto, sin depender de un único proveedor.', 'AI-agnostic: we choose the model that best fits each project, without depending on a single provider.'),
        pick('Lo automatiza Lumen y lo decide una persona: el criterio humano se centra en acertar con las claves del negocio del cliente.', 'Lumen automates and a person decides: human judgement focuses on getting the client’s business right.')
      ]
    },
    {
      id: 'seguridad-informacion',
      title: pick('Seguridad de la información', 'Information security'),
      lead: pick(
        'Aplicamos controles de seguridad de la información a la plataforma, a los equipos y a la cadena de suministro.',
        'We apply information security controls to the platform, the equipment and the supply chain.'
      ),
      items: [
        pick('El hardware conectado pasa por nuestros criterios de homologación y ciberseguridad antes de entrar en un proyecto.', 'Connected hardware goes through our qualification and cybersecurity criteria before joining a project.'),
        pick('La API de Lumen es de solo lectura (CSV, JSON y NDJSON) para que los datos lleguen a tu herramienta de BI o a tu data lake sin abrir escritura.', 'The Lumen API is read-only (CSV, JSON and NDJSON) so data reaches your BI tool or data lake without opening write access.'),
        pick('La gestión de riesgos de ciberseguridad y de la cadena de suministro toma como referencia la Directiva NIS2 (UE 2022/2555).', 'Cybersecurity and supply-chain risk management takes the NIS2 Directive (EU 2022/2555) as a reference.'),
        pick('Gestión de incidencias y mantenimiento con niveles de servicio definidos, para que un fallo se detecte y se resuelva con trazabilidad.', 'Incident and maintenance management with defined service levels, so a failure is detected and resolved with traceability.')
      ]
    },
    {
      id: 'partners',
      title: pick('Partners homologados', 'Vetted partners'),
      lead: pick(
        'La seguridad de un proyecto es la de todas sus piezas.',
        'The security of a project is that of all its parts.'
      ),
      items: [
        pick('Solo trabajamos con soluciones contrastadas y homologadas por nosotros, en funcionalidad, UX/UI, IA, RGPD y seguridad.', 'We only work with solutions that are proven and vetted by us, on functionality, UX/UI, AI, GDPR and security.'),
        pick('Elegimos por proyecto, sin sobredimensionar, y pensando en las fases siguientes.', 'We choose per project, without oversizing, and with the following phases in mind.')
      ]
    }
  ],
  closing: pick(
    'Si tu proyecto necesita documentación de seguridad o privacidad, o quieres revisar con nosotros cómo se aplican estos controles en tu caso, escríbenos.',
    'If your project needs security or privacy documentation, or you want to review with us how these controls apply in your case, write to us.'
  )
})

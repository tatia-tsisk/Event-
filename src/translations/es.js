export default {
  pageTitle: 'Smart Work Forum 2027: la IA en el trabajo',
  languageSwitcher: 'Idioma',
  close: 'Cerrar',
  hero: {
    tagline: 'Un día de ejemplos reales de empresas que usan la IA en su trabajo diario.',
    date: 'Jueves, 22 de abril de 2027',
    location: 'Vistula Conference Center, Cracovia',
    register: 'Regístrate ahora',
  },
  countdown: {
    label: 'Tiempo hasta el inicio del evento',
    started: '¡El evento ha comenzado!',
    days: { one: 'Día', other: 'Días' },
    hours: { one: 'Hora', other: 'Horas' },
    minutes: { one: 'Minuto', other: 'Minutos' },
    seconds: { one: 'Segundo', other: 'Segundos' },
  },
  spotsLeft: {
    one: (n) => `Solo queda ${n} plaza`,
    other: (n) => `Solo quedan ${n} plazas`,
  },
  about: {
    title: 'Sobre el evento',
    paragraphs: [
      'Smart Work Forum es un evento de un día sobre el uso de la IA en el trabajo: qué ayuda, cuánto cuesta y qué conviene evitar. Ponentes del comercio, la banca y la logística comparten proyectos propios, incluidos los errores.',
      'Está pensado para responsables de equipo, analistas, responsables de producto y cualquier persona con curiosidad por la IA. No hace falta tener conocimientos técnicos.',
    ],
  },
  program: {
    title: 'Programa',
    sessions: [
      {
        title: 'Registro y café',
        details: 'Recoge tu acreditación y conoce a los demás asistentes antes de las charlas.',
      },
      {
        title: 'Dónde compensa la IA y dónde no',
        details: 'Anna Kowalska compara cinco proyectos de empresa y lo que aportó cada uno.',
      },
      {
        title: 'Responder antes a los clientes con un asistente de IA',
        details: 'Marek Zielinski muestra cómo el equipo de atención de un banco incorporó la IA paso a paso.',
      },
      {
        title: 'Taller: Encuentra tu primer proyecto de IA',
        details: 'Sofia Marchetti te ayuda a elegir una tarea de tu propio trabajo y a planificar una pequeña prueba.',
      },
      {
        title: 'Mesa redonda: Usar la IA con responsabilidad',
        details: 'James Whitfield y los demás ponentes hablan de privacidad, equidad y tus preguntas.',
      },
    ],
  },
  speakers: {
    title: 'Ponentes',
    more: (name) => `Más sobre ${name}`,
    profile: (name, site) => `${name} en ${site}`,
    talks: 'Charlas en este evento',
    people: {
      anna: {
        role: 'Dirección de Estrategia de IA, Brightwell Retail',
        bio: 'Decide qué ideas de IA reciben presupuesto y detiene las que no funcionan.',
        fullBio:
          'Anna lleva 12 años en el comercio, primero en la gestión de tiendas y ahora al frente de la estrategia de IA. De las 30 ideas de IA que ha probado, nueve siguen en uso y las otras 21 dejaron las lecciones más útiles.',
      },
      marek: {
        role: 'Responsable de Atención al Cliente, Odra Bank',
        bio: 'Dirige un equipo de atención de 200 personas que trabaja a diario con un asistente de IA.',
        fullBio:
          'Marek empezó atendiendo llamadas de clientes y ahora dirige todo el departamento. El equipo incorporó el asistente de IA con un tipo de pregunta cada vez, y las quejas las sigue atendiendo siempre una persona.',
      },
      sofia: {
        role: 'Responsable de Innovación, Transvia Logistics',
        bio: 'Imparte talleres prácticos que ayudan a los equipos a probar una idea en dos semanas.',
        fullBio:
          'Sofia trabaja con equipos de almacén, planificación y finanzas para convertir los problemas diarios en pequeños experimentos. Cada uno tiene dos semanas, un objetivo y una decisión clara al final.',
      },
      james: {
        role: 'Asesoría en Ética de la IA, Clearpath Consulting',
        bio: 'Ayuda a las empresas a fijar reglas claras y prácticas para usar la IA de forma segura.',
        fullBio:
          'James estudió Derecho y ahora asesora a empresas sobre privacidad y equidad en la IA. Las reglas que escribe caben en una página, para que la gente las lea de verdad.',
      },
    },
  },
  gallery: {
    title: 'Fotos de eventos anteriores',
    enlarge: (caption) => `Ampliar foto: ${caption}`,
    previous: 'Foto anterior',
    next: 'Foto siguiente',
    captions: [
      'Luces en el escenario principal',
      'Una conversación con café',
      'Tomando notas durante una charla',
      'Asistentes junto a las ventanas',
      'Pausa para el café',
      'Trabajo con el portátil en el taller',
    ],
  },
  faq: {
    title: 'Preguntas y respuestas',
    items: [
      {
        question: '¿Necesito conocimientos técnicos?',
        answer: 'No. Las charlas usan un lenguaje sencillo y ejemplos cotidianos de empresas.',
      },
      {
        question: '¿Cuánto cuesta?',
        answer: 'El foro es gratuito, pero las plazas son limitadas, así que regístrate con antelación.',
      },
      {
        question: '¿En qué idioma es el evento?',
        answer: 'Todas las charlas y el taller son en inglés.',
      },
      {
        question: '¿Está incluida la comida?',
        answer: 'Sí. Incluye café, aperitivos y almuerzo, con opciones vegetarianas y veganas.',
      },
      {
        question: '¿Tengo que llevar un portátil?',
        answer: 'Es útil para el taller de la tarde, pero un cuaderno y un bolígrafo también sirven.',
      },
    ],
  },
  venue: {
    title: 'Cómo llegar',
    openMap: 'Abrir en Google Maps',
    mapTitle: 'Mapa de la zona del evento',
  },
  registration: {
    title: 'Registro',
    fields: { fullName: 'Nombre completo', email: 'Correo electrónico', company: 'Empresa' },
    submit: 'Completar registro',
    errors: {
      nameRequired: 'Introduce tu nombre completo.',
      emailRequired: 'Introduce tu correo electrónico.',
      emailInvalid: 'Introduce un correo válido, como name@example.com.',
      companyRequired: 'Introduce tu empresa.',
    },
    successTitle: '¡Registro completado!',
    successText: (name, eventName) => `Gracias, ${name}. Nos vemos en ${eventName}.`,
  },
  share: {
    title: 'Comparte el evento',
    on: (site) => `Compartir en ${site}`,
  },
}

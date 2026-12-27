/** Todo el texto de la portada, en un solo sitio.
 *
 *  Dos reglas que los tests vigilan y que NO se pueden relajar aquí:
 *  1. Solo se anuncian indicaciones presentes en
 *     core/cannabinoide_indicaciones.py::INDICACIONES_AUTORIZADAS. Ansiedad e
 *     insomnio están fuera a propósito (evidence_strength "very_low"): aparecen
 *     como límite en PARA_QUE_NO, nunca como oferta.
 *  2. Ningún precio literal. Los que la página muestra salen de
 *     lib/consulta-pricing.ts y de la tabla membership_plans.
 */

export const RENPUC_NOMBRE =
  'Registro Nacional de Pacientes Usuarios del Cannabis y sus Derivados para Uso Medicinal y Terapéutico'

// 🙋 Carlos: confirmar cuál de los dos números va en el hero antes de desplegar.
export const WHATSAPP = '942185939'

export const HERO = {
  // Dice qué ofrece EVIPro: el título de abajo es un lema y no lo dice (SEO, 2026-12-26).
  etiqueta: 'EVIPro · Medicina integral y cannabis medicinal en Cusco y online',
  titulo: 'Cuidarnos mejor.',
  titulo2: 'Crecer en comunidad.',
  subtitulo:
    'Consultas médicas, membresías y un espacio para quienes quieren aportar. Teleconsulta desde cualquier lugar del Perú, con un equipo médico detrás.',
  credenciales: 'Dr. Carlos Jara · Médico Cirujano · CMP 82817 · RNA A10684',
  // Dos puertas, no dos acciones iguales: el paciente local es la base del
  // negocio (membresía, seguimiento, referidos) y el viajero el crecimiento.
  // Por eso la primera es el botón lleno y la segunda va delineada.
  puertas: {
    local: {
      rotulo: 'Vivo en Perú',
      texto: 'Consulta con seguimiento y receta si corresponde.',
      cta: 'Agendar consulta →',
    },
    viaje: {
      rotulo: 'Estoy de viaje',
      texto: 'Empieza el trámite antes de llegar a Cusco.',
      cta: 'Plan Turista →',
    },
  },
  escribir: '¿Prefieres escribir?',
}

export type Indicacion = { titulo: string; matiz: string; anchoCompleto?: boolean }

export const INDICACIONES_PORTADA: Indicacion[] = [
  {
    titulo: 'Dolor crónico y neuropático',
    matiz:
      'Cuando lo de siempre ya no alcanza. Es donde hay más respaldo, y aun así ' +
      'el efecto es moderado: te lo diremos en consulta.',
  },
  {
    titulo: 'Migraña',
    matiz: 'Evidencia reciente y prometedora. No es primera línea.',
  },
  {
    titulo: 'Espasticidad · esclerosis múltiple',
    matiz: 'Indicación reconocida internacionalmente.',
  },
  {
    titulo: 'Náuseas por quimioterapia',
    matiz: 'Cuando lo habitual no controla. Segunda línea.',
  },
  {
    titulo: 'Epilepsia: solo síndromes concretos',
    matiz:
      'Dravet, Lennox-Gastaut y complejo esclerosis tuberosa. Si tu epilepsia no es ' +
      'una de esas, el cannabis no es tu tratamiento y te lo diremos.',
    anchoCompleto: true,
  },
]

export const PARA_QUE_NO = {
  titulo: '¿Vienes por ansiedad o insomnio?',
  texto:
    'Te lo decimos claro: ahí la evidencia del cannabis es muy baja. Se evalúa en ' +
    'consulta y, si no corresponde, no se prescribe: se busca otra cosa. Preferimos ' +
    'no recetarte nada antes que recetarte algo que no te va a servir.',
}

export type EvidenciaPublica = {
  titulo: string
  resumen: string
  fuente: string
  url: string
}

export const EVIDENCIA_PUBLICA: EvidenciaPublica[] = [
  {
    titulo: 'Dolor crónico y neuropático',
    resumen:
      'La evidencia sugiere beneficios pequeños y de corto plazo en algunos pacientes, ' +
      'sobre todo dolor neuropático. También se vigilan mareo, sedación, náuseas e interacciones.',
    fuente: 'AHRQ 2024 · ACP 2025',
    url: 'https://effectivehealthcare.ahrq.gov/products/plant-based-chronic-pain-treatment/living-review',
  },
  {
    titulo: 'Espasticidad y náuseas por quimioterapia',
    resumen:
      'Las guías separan indicaciones acotadas: espasticidad por esclerosis múltiple y náuseas ' +
      'persistentes por quimioterapia cuando el manejo habitual no alcanza.',
    fuente: 'NICE NG144 · NCBI Bookshelf',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK552187/',
  },
  {
    titulo: 'Epilepsia',
    resumen:
      'El CBD farmacéutico se limita a síndromes concretos como Dravet, Lennox-Gastaut y complejo ' +
      'esclerosis tuberosa. No se presenta como tratamiento general para cualquier epilepsia.',
    fuente: 'FDA · NICE NG144',
    url: 'https://www.fda.gov/consumers/consumer-updates/what-you-need-know-and-what-were-working-find-out-about-products-containing-cannabis-or-cannabis',
  },
  {
    titulo: 'Acceso legal en Perú',
    resumen:
      'El procedimiento formal exige evaluación médica, receta cuando corresponde, registro RENPUC ' +
      'y dispensación por establecimiento farmacéutico autorizado. EVIPro no vende cannabis.',
    fuente: 'DIGEMID · Perú',
    url: 'https://www.digemid.minsa.gob.pe/webDigemid/uso-medicinal-del-cannabis-y-sus-derivados/',
  },
]

export type Pregunta = { p: string; r: string }

export const PREGUNTAS: Pregunta[] = [
  {
    "p": "¿Puedo atenderme desde otra ciudad?",
    "r": "Sí. Priorizamos la teleconsulta desde cualquier lugar del Perú. Si necesitas atención presencial, coordinamos la disponibilidad del consultorio en Cusco."
  },
  {
    "p": "¿Cómo coordino y confirmo mi cita?",
    "r": "Escríbenos por WhatsApp para consultar horarios o utiliza el formulario de reserva. La cita queda confirmada cuando recibas la confirmación del equipo; enviar un mensaje no reserva automáticamente un horario."
  },
  {
    "p": "¿Qué preparo para la teleconsulta?",
    "r": "Ten disponibles tus informes médicos, la lista de medicamentos que utilizas y tus preguntas. Busca un lugar privado con conexión estable. Evita enviar información clínica sensible en el primer mensaje de WhatsApp."
  },
  {
    "p": "¿Necesito una membresía?",
    "r": "No. Puedes reservar una consulta a tarifa regular. Las membresías son opcionales."
  },
  {
    "p": "¿La consulta incluye productos o garantiza una receta?",
    "r": "No. El pago corresponde a la evaluación médica. La receta se emite solo si el profesional la considera indicada. EVIPro no vende, almacena ni dispensa productos de cannabis."
  }
]

export type Paso = { n: number; titulo: string; texto: string }

export const PASOS_PRIMERA_CONSULTA: Paso[] = [
  {
    n: 1,
    titulo: 'Agendas',
    texto: 'Presencial o virtual. Solo nombre y teléfono, no hace falta crear cuenta.',
  },
  {
    n: 2,
    titulo: 'Te evalúan',
    texto: 'Historia clínica, tu medicación actual y las interacciones que pueda tener.',
  },
  {
    n: 3,
    titulo: 'Tu receta, del tipo que corresponda',
    texto:
      'Receta magistral simple si tu fórmula lleva menos de 1% de THC. Receta especial ' +
      '(la oficial del MINSA, por triplicado) si llega o pasa el 1%. Sales sabiendo qué ' +
      'tomas, cuánto y a quién llamar.',
  },
  {
    n: 4,
    titulo: 'Te registramos en el RENPUC',
    texto:
      'El RENPUC es el registro que la ley exige para acceder al tratamiento. ' +
      'El trámite lo hacemos nosotros.',
  },
]

export const OTRAS_ESPECIALIDADES = [
  'Medicina de altura',
  'Gerontología',
  'Cuidados paliativos',
  'Salud mental',
  'Diabetes y metabólico',
]

export const ESPECIALIDADES_PROXIMAS = ['Cardiología', 'Pruebas de esfuerzo']

export const MEDICO = {
  // Sin «Dr.» a propósito (Carlos, 2026-07-31): en «Quién te atiende» el título
  // ya lo dan las credenciales de abajo (CMP), y el nombre a secas se lee como
  // una presentación, no como un cargo. En el resto de la web sí va con Dr.
  nombre: 'Carlos Jara',
  // Sin «Especialista» a propósito (2026-07-31): el CMP reserva ese título para
  // quien está inscrito en el Registro Nacional de Especialistas. Describir el
  // área de práctica dice lo mismo sin arrogarse un título que no consta.
  especialidades: 'Médico Cirujano · Cannabis medicinal y medicina de altura',
  credenciales: 'CMP 82817 · RNA A10684',
  direccion: 'Av. Micaela Bastidas 829, Wanchaq, Cusco (frente al IPD)',
  presencialNota: 'Atención presencial solo con cita programada y confirmación previa del consultorio.',
  // Misma ruta que la ficha de `lib/doctors.ts`. Escrita a mano aquí para no
  // acoplar el contenido de la portada al catálogo de médicos; el candado
  // contra la desincronización es un test, no un import.
  foto: '/images/medicos/dr-jara.jpeg',
}

export const MEMBRESIA = {
  titulo: '¿Vas a venir más de una vez?',
  texto:
    'La membresía EVIPro abre tu panel de seguimiento y herramientas para cuidar tu tratamiento entre consultas',
  cta: 'Ver membresía y herramientas',
}

/** Lo que ve alguien en Google ANTES de hacer clic — o sea, la primera línea de
 *  verdad, antes que el hero. El layout traía «EVIPro — Medicina Integral y
 *  Cannabis Medicinal» y «Plataforma de membresías médicas»: las dos cosas que
 *  esta portada existe para dejar de decir. Nadie teclea «medicina integral», y
 *  liderar con «membresías» pone el precio delante de la pregunta «¿esto es para
 *  mí?».
 *
 *  El título lidera con lo que la gente sí teclea, añade la ciudad (búsqueda
 *  local que se puede ganar) y mete «con receta médica» dentro del propio
 *  resultado de búsqueda, para desactivar la duda número uno antes del clic.
 *  La marca va delante para que la pestaña del navegador diga quién eres aun
 *  truncada; el resto del título sigue cargando la búsqueda.
 *  Longitudes pensadas para no ser truncadas: ~55 y ~155 caracteres. */
export const META_PORTADA = {
  titulo: 'Cannabis medicinal en Cusco y online | EVIPro',
  descripcion:
    'Consulta de cannabis medicinal online en todo el Perú y presencial con cita en Cusco. Dr. Carlos Jara, CMP 82817. Receta solo si corresponde.',
}

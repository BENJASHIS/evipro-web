// Texto de evipro.pe/altura. Versión v02 (output/evipro-guia-altura-v02-2026-12-12/): mismas frases que la hoja
// de revisión. Cambiar una frase médica aquí exige una versión nueva de la guía y el visto bueno de Carlos.
// Las anclas van impresas en los QR de las tarjetas: no renombrarlas.
export type Ancla = 'verde' | 'amarillo' | 'rojo'

type Seccion = { id: string; color?: Ancla; titulo: string; antes: string[]; senales?: string[]; despues?: string[]; llamar?: boolean }

export const ALTURA_TEXTO: { version: string; accesos: { ancla: Ancla; nombre: string }[]; secciones: Seccion[]; certeza: string[] } = {
  version: 'v02-2026-12-12',
  accesos: [
    { ancla: 'verde', nombre: 'Antes de subir' },
    { ancla: 'amarillo', nombre: 'Tus primeros dos días' },
    { ancla: 'rojo', nombre: 'Si alguien se siente mal' },
  ],
  secciones: [
    {
      id: 'amarillo', color: 'amarillo', titulo: 'Cómo se siente el mal de altura (soroche)',
      antes: [
        'Dolor de cabeza con náuseas, poco apetito, mareo o cansancio: se parece a una resaca.',
        'Suele empezar entre 2 y 12 horas después de llegar. Los cuadros leves suelen mejorar en 12 a 48 horas si no sigues subiendo.',
        'Si tienes fiebre o moco, o si empezó después de tres días sin haber subido más, puede ser otra cosa: consulta.',
      ],
    },
    {
      id: 'cuidarte', color: 'amarillo', titulo: 'Cómo cuidarte si es leve',
      antes: [
        'No subas a dormir más alto mientras tengas síntomas.',
        'Descansa, haz solo actividad suave y evita el alcohol las primeras 48 horas.',
        'Toma agua según tu sed: beber de más no previene el soroche.',
        'Todavía no se sabe si el mate de coca lo previene; no reemplaza subir de a pocos.',
        'Si en vez de mejorar vas empeorando, baja y busca atención.',
      ],
    },
    {
      id: 'rojo', color: 'rojo', titulo: 'Si estás ayudando a alguien', llamar: true,
      antes: [
        'Quédate con la persona y no sigan subiendo.',
        'Pide atención de emergencia o llama al 106 (SAMU) si notas alguna de estas tres señales:',
      ],
      senales: ['Confusión o que cueste despertarla.', 'Tambaleo al caminar.', 'Falta de aire en reposo.'],
      despues: ['Si están lejos de la ciudad, empiecen a bajar con ayuda mientras buscan atención: bajar es lo que mejor funciona en los cuadros fuertes.'],
    },
    {
      id: 'cannabis', titulo: 'Si usaste cannabis, alcohol o pastillas para dormir',
      antes: [
        'Los efectos se parecen a los de la altura. El THC puede causar mareo, dolor de cabeza, náuseas y sueño. El soroche también.',
        'El THC también puede causar confusión y pérdida de equilibrio. La altura, a veces, también, y en ese caso necesita atención de emergencia.',
        'Por eso, si aparece confusión, tambaleo o falta de aire en reposo, no des por hecho que es por el cannabis, el alcohol o una pastilla: pide atención de emergencia y cuenta qué tomó la persona, cuánto y a qué hora.',
        'Todavía no se sabe si el cannabis ayuda o perjudica cuando hay mal de altura: no encontramos estudios en personas en PubMed.',
        'No uses alcohol ni pastillas sedantes para dormir en la altura sin indicación de tu médico.',
        'En el embarazo y la lactancia se recomienda evitar el THC y el CBD.',
        'Esta guía no evalúa si el cannabis es adecuado para ti. Si tienes o tuviste psicosis o trastorno bipolar, háblalo antes con tu médico.',
      ],
    },
    {
      id: 'verde', color: 'verde', titulo: 'Antes de viajar a la altura (por ejemplo, Cusco, 3\u00a0399 m)',
      antes: [
        'Subir de a pocos probablemente baja el riesgo: si puedes, duerme una o dos noches a una altura intermedia antes de quedarte en un lugar más alto, como Cusco.',
        'Si eres adulto mayor y tienes la salud delicada, consulta antes de viajar.',
        'Consulta antes si tienes una enfermedad del corazón o de los pulmones, apnea del sueño, anemia falciforme o su rasgo, epilepsia o presión alta sin controlar, o si la altura ya te enfermó de gravedad.',
        'Si estás embarazada, consulta antes: los CDC sugieren, con prudencia, no dormir por encima de 3\u00a0050 metros. Cusco, por ejemplo, está más alto.',
      ],
    },
    {
      id: 'ninos', titulo: 'Si viajas con niños',
      antes: [
        'Los niños también pueden tener mal de altura, igual que los adultos.',
        'Si todavía no habla, fíjate si come menos, está irritable o pálido.',
        'Si tiene alguna de las tres señales, o si pudo haber tomado cannabis por accidente, llévalo a emergencia o llama al 106.',
      ],
    },
    {
      id: 'regreso', titulo: 'Si vives en la altura y regresas',
      antes: [
        'Si vives en la altura y vuelves después de unos días en la costa o la selva, la altura también puede afectarte al regresar.',
        'Fíjate en la tos, el pecho cargado o si te cansas más de lo habitual, y consulta. Si te falta el aire en reposo, ve a emergencia.',
      ],
    },
  ],
  certeza: [
    'Descenso en enfermedad grave: evidencia alta. Ascenso gradual: evidencia moderada.',
    'Coca como prevención y cannabis en el mal de altura: evidencia insuficiente.',
    'Signos de alarma, embarazo y enfermedades previas: orientación de los CDC, sin grado.',
  ],
}

// Las citas no se traducen.
export const ALTURA_FUENTES = [
  { cita: 'CDC Yellow Book 2026. Hackett y Shlim: High-Altitude Travel and Altitude Illness (23-abr-2025)', url: 'https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html' },
  { cita: 'Wilderness Medical Society 2024. Luks y col., Wilderness Environ Med 35(1_suppl): 2S–19S', url: 'https://journals.sagepub.com/doi/10.1016/j.wem.2023.05.013' },
  { cita: 'Health Canada. Cannabis for medical purposes: Side effects (22-ene-2026)', url: 'https://www.canada.ca/en/health-canada/topics/accessing-cannabis-for-medical-purposes/cannabis-medical-purposes/side-effects.html' },
  { cita: 'CDC. Cannabis and Pregnancy (31-ene-2025)', url: 'https://www.cdc.gov/cannabis/health-effects/pregnancy.html' },
  { cita: 'CDC. Cannabis and Poisoning (15-feb-2024)', url: 'https://www.cdc.gov/cannabis/health-effects/poisoning.html' },
  { cita: 'MINSA, gob.pe. SAMU 106 (13-dic-2023)', url: 'https://www.gob.pe/1013-solicitar-atencion-medica-en-caso-de-emergencia-samu' },
]

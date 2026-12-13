// Texto de evipro.pe/ayuda, la página que abre la pulsera. Versión v01 (output/evipro-ayuda-v01-2026-12-13/), aprobada por
// Carlos el 2026-12-13. Sirve igual en la altura y en la costa. Visible en buscadores (Carlos, mismo día).
// «#palida» puede ir impresa en un QR: no renombrarla.
import type { SeccionGuia } from '@/app/components/GuiaSecciones'

export const AYUDA_TEXTO: { version: string; accesos: { id: string; nombre: string }[]; secciones: SeccionGuia[]; certeza: string[] } = {
  version: 'v01-2026-12-13',
  // El primero es el de emergencia: va arriba y en rojo.
  accesos: [
    { id: 'emergencia', nombre: 'Señales de emergencia' },
    { id: 'mareo', nombre: 'Mareo o a punto de desmayarse' },
    { id: 'palida', nombre: 'Usó cannabis: «la pálida»' },
    { id: 'altura', nombre: 'Está en la altura' },
    { id: 'alcohol', nombre: 'Tomó alcohol u otras drogas' },
    { id: 'angustia', nombre: 'Mucha angustia' },
  ],
  secciones: [
    {
      id: 'emergencia', color: 'rojo', titulo: 'Señales de emergencia', llamar: '106',
      antes: ['Llama al 106 (SAMU) o lleva a la persona a emergencia si:'],
      senales: [
        'No despierta o no respira.',
        'Convulsiona.',
        'Está muy confundida.',
        'Respira lento, con dificultad o le falta el aire en reposo.',
        'Tiene dolor o presión en el pecho, o el corazón le late de forma irregular.',
        'Ve u oye cosas que no existen, o siente que quieren hacerle daño.',
        'No para de vomitar, o tiene un pánico que no se calma.',
        'De pronto se le cae un lado de la cara, pierde fuerza en un brazo o habla raro.',
        'Está en la altura y se tambalea al caminar.',
      ],
      despues: [
        'Quédate a su lado. En el 106 te dirán qué hacer.',
        'Si respira pero no despierta, ponla de costado para que no se atore si vomita.',
        'Cuenta qué tomó o usó, cuánto y a qué hora: ayuda a elegir el tratamiento.',
        'Si un niño tomó alcohol, cannabis o una medicina por accidente, llama al 106 o ve a emergencia.',
      ],
    },
    {
      id: 'mareo', color: 'amarillo', titulo: 'Si tiene mareo o está por desmayarse, pero te responde',
      antes: [
        'Ayuda a la persona a echarse con las piernas levantadas. Si no puede, que se siente con la cabeza entre las rodillas.',
        'Si está embarazada, es mejor que se eche de costado.',
        'Dale agua a sorbos.',
        'Si se desmaya y no despierta en un minuto, llama al 106.',
        'Si se desmayó y ya está bien, conviene que la vea un médico para saber la causa.',
      ],
    },
    {
      id: 'palida', color: 'amarillo', titulo: 'Si usaste cannabis: «la pálida»',
      antes: [
        'Muchos llaman «la pálida» al malestar por haber usado demasiado cannabis: mareo, náuseas, el corazón acelerado, ansiedad o miedo. También puede bajar la presión y causar un desmayo.',
        'Asusta, pero en general no pone en riesgo la vida y se pasa. Los efectos pueden durar hasta 24 horas.',
        'Si hay un desmayo, dolor en el pecho, latido irregular, o ves u oyes cosas que no existen, no esperes a que se pase: llama al 106.',
        'Las imitaciones sintéticas del cannabis sí pueden causar la muerte, y a veces alguien las usa sin saberlo. Ante la duda, llama al 106.',
        'Siéntate o échate en un lugar tranquilo. Respira lento y profundo, y toma agua a sorbos.',
        'No uses más cannabis, alcohol, café ni otras drogas: pueden hacerte sentir peor. Si lo comiste, el efecto puede tardar dos horas en empezar.',
        'Pide a alguien de confianza que se quede contigo, y no manejes.',
        'No hay un antídoto aprobado, y el CBD tampoco lo es.',
        'El riesgo es mayor si tienes un problema del corazón, o si tú o un familiar han tenido psicosis o trastorno bipolar.',
        'Si te lo indicó un médico, cuéntale lo que pasó antes de volver a usarlo. En el embarazo y la lactancia se recomienda evitar el THC y el CBD.',
      ],
    },
    {
      id: 'altura', color: 'amarillo', titulo: 'Si están en la altura',
      antes: [
        'El mal de altura (soroche), el cannabis y el alcohol pueden sentirse parecido. Si hay confusión, tambaleo o falta de aire en reposo, no esperes a saber cuál es: llama al 106 o ve a emergencia.',
        'Si es leve, descansen, eviten el alcohol y no suban a dormir más alto mientras haya síntomas.',
        'Si es fuerte y están lejos de la ciudad, empiecen a bajar con ayuda mientras buscan atención.',
      ],
      enlace: { href: '/altura', texto: 'Guía para la altura' },
    },
    {
      id: 'alcohol', color: 'amarillo', titulo: 'Si tomó alcohol u otras drogas',
      antes: [
        'No dejes sola a la persona ni la mandes a dormir para que se le pase: el alcohol en la sangre puede seguir subiendo aunque ya no tome.',
        'Que se siente en el piso, no en una silla. Si vomita, que se incline hacia adelante; si está echada, ponla de costado.',
        'No la hagas vomitar. La ducha fría y el café no quitan el efecto y pueden empeorar las cosas.',
        'Háblale con calma y llévala a un lugar con menos ruido y menos luz.',
      ],
      enlace: { href: '/navidad', texto: 'Más consejos sobre alcohol y otras drogas' },
    },
    {
      id: 'angustia', titulo: 'Si tiene mucha angustia', llamar: '113',
      antes: [
        'Quédate con la persona, escúchala y ayúdala a respirar lento.',
        'Para apoyo en salud mental, llamen al 113, opción 5: es gratis y atiende las 24 horas.',
        'Si piensa en hacerse daño, no la dejes sola y llamen al 113. Si podría hacerlo ahora, ve con ella a emergencia.',
      ],
    },
    // Al final y sin precio: quien ayuda no debe toparse con una reserva antes que con la ayuda.
    { id: 'despues', titulo: 'Cuando ya pasó', antes: ['Si quieres saber por qué ocurrió o cómo evitar que se repita, consulta con tu médico. También puedes hacerlo con nosotros.'], enlace: { href: '/medicos/dr-jara', texto: 'Conocer al Dr. Jara y reservar' } },
  ],
  certeza: [
    'Estas indicaciones vienen de organismos de salud que no declaran un grado de evidencia. Bajar cuando el mal de altura es grave: evidencia alta.',
    '«La pálida» es un nombre popular: las fuentes oficiales que leímos describen el malestar, pero no usan esa palabra.',
  ],
}

// Las citas no se traducen.
export const AYUDA_FUENTES = [
  { cita: 'MINSA, gob.pe. Solicitar atención médica en caso de emergencia, SAMU (13-dic-2023)', url: 'https://www.gob.pe/1013-solicitar-atencion-medica-en-caso-de-emergencia-samu' },
  { cita: 'MINSA, gob.pe. Línea 113 Salud (07-sep-2026)', url: 'https://www.gob.pe/555-linea-113-salud-recibir-orientacion-e-informacion-en-salud' },
  { cita: 'NHS (Reino Unido). Fainting (17-ago-2026)', url: 'https://www.nhs.uk/symptoms/fainting/' },
  { cita: 'Alcohol and Drug Foundation (Australia). Cannabis (02-dic-2026)', url: 'https://adf.org.au/drug-facts/cannabis/' },
  { cita: 'Health Canada. Health effects of cannabis (25-mar-2024)', url: 'https://www.canada.ca/en/health-canada/services/drugs-medication/cannabis/health-effects/effects.html' },
  { cita: 'Health Canada. Cannabis for medical purposes: Side effects (22-ene-2026)', url: 'https://www.canada.ca/en/health-canada/topics/accessing-cannabis-for-medical-purposes/cannabis-medical-purposes/side-effects.html' },
  { cita: 'The Level, NZ Drug Foundation (Nueva Zelanda). Cannabis', url: 'https://thelevel.org.nz/drug-information/cannabis' },
  { cita: 'Gorbenko y col., Clin Pharmacol Ther 2025', url: 'https://doi.org/10.1002/cpt.3581' },
  { cita: 'CDC. Cannabis and Pregnancy (31-ene-2025)', url: 'https://www.cdc.gov/cannabis/health-effects/pregnancy.html' },
  { cita: 'CDC. Cannabis and Driving (22-feb-2024)', url: 'https://www.cdc.gov/cannabis/health-effects/driving.html' },
  { cita: 'HSE (servicio de salud de Irlanda). Coping with bad trips or challenging experiences (24-nov-2025)', url: 'https://www2.hse.ie/living-well/drugs/emergencies/challenging-experiences/' },
  { cita: 'NIAAA. Understanding the Dangers of Alcohol Overdose (dic-2025)', url: 'https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/understanding-dangers-of-alcohol-overdose' },
  { cita: 'CDC Yellow Book 2026, Hackett y Shlim: High-Altitude Travel and Altitude Illness (23-abr-2025)', url: 'https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html' },
  { cita: 'Luks y col., Wilderness Medical Society 2024, Wilderness Environ Med 35(1_suppl): 2S–19S', url: 'https://journals.sagepub.com/doi/10.1016/j.wem.2023.05.013' },
  { cita: 'NHLBI. Heart Attack: Symptoms (24-mar-2022)', url: 'https://www.nhlbi.nih.gov/health/heart-attack/symptoms' },
  { cita: 'NINDS. Stroke: Signs and Symptoms (25-nov-2026)', url: 'https://www.ninds.nih.gov/health-information/stroke/signs-and-symptoms' },
  { cita: 'OMS. Trastorno depresivo (depresión), nota descriptiva (11-sep-2026)', url: 'https://www.who.int/es/news-room/fact-sheets/detail/depression' },
]

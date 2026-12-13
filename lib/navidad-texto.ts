// Texto de evipro.pe/navidad. Versión v02 (output/evipro-navidad-fiestas-v02-2026-12-13/), aprobada por Carlos el
// 2026-12-13: mismas frases que la hoja de revisión. Cambiar una frase médica aquí exige una versión nueva y su visto bueno.
type Color = 'verde' | 'amarillo' | 'rojo'
type Seccion = { id: string; color?: Color; titulo: string; antes: string[]; senales?: string[]; despues?: string[]; llamar?: '106' | '113'; altura?: boolean }

export const NAVIDAD_TEXTO: { version: string; accesos: { id: string; nombre: string }[]; secciones: Seccion[]; certeza: string[] } = {
  version: 'v02-2026-12-13',
  // El primero es el de emergencia: va arriba y en rojo.
  accesos: [
    { id: 'emergencia', nombre: 'Si alguien no está bien' },
    { id: 'comida', nombre: 'Comida' },
    { id: 'alcohol', nombre: 'Alcohol' },
    { id: 'mezclas', nombre: 'Mezclas que conviene evitar' },
    { id: 'drogas', nombre: 'Otras drogas' },
    { id: 'animo', nombre: 'Si estas fechas te pesan' },
    { id: 'altura', nombre: 'Si viajas a la altura' },
  ],
  secciones: [
    {
      id: 'comida', color: 'verde', titulo: 'Comida: antes',
      antes: [
        'Llena la mitad del plato con verduras y sírvete porciones pequeñas de lo más graso, dulce o salado.',
        'Come despacio y espera un poco antes de repetir.',
        'Guarda las sobras en la refrigeradora antes de que pasen dos horas. Cómelas en un máximo de tres días y recaliéntalas bien, una sola vez.',
      ],
    },
    {
      id: 'comida-ya', color: 'amarillo', titulo: 'Comida: si ya te pasaste',
      antes: [
        'Camina un poco: diez minutos ya ayudan.',
        'Espera tres o cuatro horas antes de acostarte y duerme con la cabeza y los hombros un poco levantados.',
        'Si tienes acidez, evita el café, el alcohol y más comida grasosa. No tomes ibuprofeno ni aspirina por tu cuenta: pueden empeorarla.',
        'No te saltes las comidas siguientes para compensar: con mucha hambre es más fácil volver a excederse.',
        'Ve a emergencia si el dolor es muy fuerte, no paras de vomitar, o hay sangre en el vómito o en las heces.',
      ],
    },
    {
      id: 'diabetes-presion', titulo: 'Si tienes diabetes o presión alta',
      antes: [
        'Si tienes diabetes, no te saltes comidas para esperar la cena: si usas insulina o algunas pastillas, el azúcar puede bajar demasiado.',
        'Si la cena será tarde, come algo pequeño a tu hora de siempre y mídete el azúcar como te indicó tu médico.',
        'Si vas a tomar alcohol, que sea con comida: también puede bajarte el azúcar.',
        'Si tienes presión alta, deja el salero fuera de la mesa y da sabor con hierbas y especias.',
      ],
    },
    {
      id: 'alcohol', color: 'verde', titulo: 'Alcohol: antes',
      antes: [
        'Puedes brindar sin alcohol. Si tomas, menos es mejor: decide antes cuánto, come algo y alterna con agua.',
        'Si vas a manejar, no tomes nada.',
        'Es mejor no tomar si estás o podrías estar embarazada, eres menor de edad, te cuesta controlar cuánto tomas, o tienes una enfermedad o usas una medicina que no va bien con el alcohol.',
        'Si das de lactar, lo más seguro es no tomar.',
      ],
    },
    {
      id: 'alcohol-ya', color: 'amarillo', titulo: 'Alcohol: si ya te pasaste',
      antes: [
        'Deja de tomar, bebe agua y quédate con alguien de confianza.',
        'La resaca se pasa con tiempo. El café, la ducha y otro trago no la curan.',
        'No manejes, tampoco con resaca: la atención y los reflejos siguen afectados.',
        'Cuidado con las pastillas para el dolor: el paracetamol con alcohol puede dañar el hígado; el ibuprofeno y la aspirina irritan el estómago.',
      ],
    },
    {
      id: 'mezclas', titulo: 'Mezclas que conviene evitar',
      antes: [
        'Alcohol con pastillas para dormir, para la ansiedad o para dolores fuertes (opioides): puede hacer muy lenta la respiración.',
        'Alcohol con cocaína: puede dañar más el corazón.',
        'Alcohol con cannabis: juntos te afectan más para manejar.',
        'Si tomas una medicina, no la dejes para brindar: deja la copa. Si tienes dudas, pregunta a tu médico o farmacéutico.',
        'Después de los 65 años, el alcohol con medicinas tiene más riesgo.',
      ],
    },
    {
      id: 'drogas', color: 'verde', titulo: 'Otras drogas: antes',
      antes: [
        'Lo más seguro es no usarlas. Si igual vas a hacerlo, no estés solo: que haya alguien sobrio contigo.',
        'Empieza con poco y espera al menos dos horas antes de decidir si usas más. El cannabis comido también puede tardar dos horas en hacer efecto.',
        'No las mezcles entre sí, ni con alcohol ni con medicinas.',
        'El riesgo es mayor si tienes un problema del corazón o epilepsia, o si tú o un familiar han tenido psicosis o trastorno bipolar.',
        'En el embarazo y la lactancia se recomienda evitar el THC y el CBD.',
      ],
    },
    {
      id: 'drogas-ya', color: 'amarillo', titulo: 'Otras drogas: si ya usaste y te sientes mal', llamar: '106',
      antes: [
        'No uses nada más. Busca un lugar tranquilo, con alguien de confianza, y bebe agua a sorbos. Respira con calma: el efecto pasa.',
        'Si ayudas a otra persona, háblale con calma y no la dejes sola. No la hagas vomitar ni la metas a la ducha.',
        'Llama al 106 si tiene dolor en el pecho, la piel muy caliente, vómitos que no paran, o un pánico o una confusión que no se calman.',
      ],
    },
    {
      id: 'emergencia', color: 'rojo', titulo: 'Si alguien no está bien', llamar: '106',
      antes: ['Si acompañas a alguien, llama al 106 (SAMU) o busca atención de emergencia si:'],
      senales: [
        'No despierta.',
        'Convulsiona.',
        'Está muy confundido.',
        'Respira lento o con dificultad.',
        'Tiene dolor o presión en el pecho.',
        'De pronto se le cae un lado de la cara, pierde fuerza en un brazo o habla raro.',
      ],
      despues: [
        'Quédate a su lado. Si está echado, ponlo de costado.',
        'Cuenta qué tomó o usó: ayuda a elegir el tratamiento.',
        'Si un niño tomó alcohol, cannabis o una medicina por accidente, llama al 106 o ve a emergencia.',
      ],
    },
    {
      id: 'animo', titulo: 'Si estas fechas te pesan', llamar: '113',
      antes: [
        'No todos viven igual las fiestas, y está bien pasarlas con calma. Si la soledad pesa, llama a alguien de confianza.',
        'Si te dan ganas de volver a tomar o a consumir, recuerda por qué lo dejaste y habla con alguien: las ganas suben y después pasan.',
        'Si tienes dependencia del alcohol, busca evaluación médica antes de dejarlo de golpe.',
        'Si la tristeza o las ganas no pasan, llama al 113, opción 5: apoyo en salud mental, gratis y las 24 horas.',
        'Si piensas en hacerte daño, cuéntaselo a alguien y llama al 113. Si sientes que podrías hacerlo ahora, ve a emergencia con alguien de confianza.',
      ],
    },
    {
      id: 'altura', titulo: 'Si viajas a la altura', altura: true,
      antes: [
        'Subir de a pocos probablemente baja el riesgo: si puedes, duerme una o dos noches en un lugar más bajo antes de quedarte en Cusco.',
        'Descansa, haz solo actividad suave y evita el alcohol las primeras 48 horas.',
        'Si tienes dolor de cabeza con náuseas, mareo o cansancio, puede ser mal de altura (soroche). Mira qué hacer en la guía para la altura.',
      ],
    },
  ],
  certeza: [
    'Subir de a pocos: evidencia moderada. Lo demás son orientaciones de organismos de salud que no declaran un grado.',
    'Emergencias: SAMU 106, gratis y las 24 horas.',
  ],
}

// Las citas no se traducen.
export const NAVIDAD_FUENTES = [
  { cita: 'CDC. Healthy Eating and the Holidays, diabetes (15-may-2024)', url: 'https://www.cdc.gov/diabetes/healthy-eating/5-healthy-eating-tips-holidays.html' },
  { cita: 'CDC. Buffet Table Tips for People with Diabetes (15-may-2024)', url: 'https://www.cdc.gov/diabetes/healthy-eating/choosing-healthy-foods-holidays.html' },
  { cita: 'OMS. Manual sobre las cinco claves para la inocuidad de los alimentos (2007, copia en español del INTI)', url: 'https://www.who.int/publications/i/item/9789241594639' },
  { cita: 'NIDDK. Low Blood Glucose, Hypoglycemia (jul-2021)', url: 'https://www.niddk.nih.gov/health-information/diabetes/overview/preventing-problems/low-blood-glucose-hypoglycemia' },
  { cita: 'OMS. Sodium reduction, nota descriptiva (11-may-2026)', url: 'https://www.who.int/news-room/fact-sheets/detail/sodium-reduction' },
  { cita: 'NIAAA. The Truth About Holiday Spirits (dic-2025)', url: 'https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/truth-about-holiday-spirits' },
  { cita: 'NIAAA. Rethinking Drinking: Alcohol and Your Health (folleto)', url: 'https://www.niaaa.nih.gov/sites/default/files/publications/NIAAA_RethinkingDrinking.pdf' },
  { cita: 'NIAAA. Alcohol-Medication Interactions: Potentially Dangerous Mixes (08-may-2025)', url: 'https://www.niaaa.nih.gov/health-professionals-communities/core-resource-on-alcohol/alcohol-medication-interactions-potentially-dangerous-mixes' },
  { cita: 'NIAAA. Understanding the Dangers of Alcohol Overdose (dic-2025)', url: 'https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/understanding-dangers-of-alcohol-overdose' },
  { cita: 'NIAAA. Alcohol Use Disorder: From Risk to Diagnosis to Recovery', url: 'https://www.niaaa.nih.gov/health-professionals-communities/core-resource-on-alcohol/alcohol-use-disorder-risk-diagnosis-recovery' },
  { cita: 'CDC. Alcohol, Breastfeeding Special Circumstances (13-abr-2026)', url: 'https://www.cdc.gov/breastfeeding-special-circumstances/hcp/vaccine-medication-drugs/alcohol.html' },
  { cita: 'CDC. Cannabis and Driving (22-feb-2024)', url: 'https://www.cdc.gov/cannabis/health-effects/driving.html' },
  { cita: 'NIDA. Cocaine', url: 'https://nida.nih.gov/research-topics/cocaine' },
  { cita: 'MedlinePlus en español. Alprazolam', url: 'https://medlineplus.gov/spanish/druginfo/meds/a684001-es.html' },
  { cita: 'CDC. Cannabis and Pregnancy (31-ene-2025)', url: 'https://www.cdc.gov/cannabis/health-effects/pregnancy.html' },
  { cita: 'NHLBI. Heart Attack: Symptoms (24-mar-2022)', url: 'https://www.nhlbi.nih.gov/health/heart-attack/symptoms' },
  { cita: 'NINDS. Stroke: Signs and Symptoms (25-nov-2026)', url: 'https://www.ninds.nih.gov/health-information/stroke/signs-and-symptoms' },
  { cita: 'MINSA, gob.pe. Solicitar atención médica en caso de emergencia, SAMU (13-dic-2023)', url: 'https://www.gob.pe/1013-solicitar-atencion-medica-en-caso-de-emergencia-samu' },
  { cita: 'MINSA, gob.pe. Línea 113 Salud (07-sep-2026)', url: 'https://www.gob.pe/555-linea-113-salud-recibir-orientacion-e-informacion-en-salud' },
  { cita: 'OMS. Trastorno depresivo (depresión), nota descriptiva (11-sep-2026)', url: 'https://www.who.int/es/news-room/fact-sheets/detail/depression' },
  { cita: 'Luks y col., Wilderness Medical Society 2024, Wilderness Environ Med 35(1_suppl): 2S–19S', url: 'https://journals.sagepub.com/doi/10.1016/j.wem.2023.05.013' },
  { cita: 'CDC Yellow Book 2026, Hackett y Shlim: High-Altitude Travel and Altitude Illness (23-abr-2025)', url: 'https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html' },
  { cita: 'NHS (Reino Unido). Indigestion (05-may-2023)', url: 'https://www.nhs.uk/conditions/indigestion/' },
  { cita: 'NIAAA. Hangovers (dic-2025)', url: 'https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/hangovers' },
  { cita: 'HSE (servicio de salud de Irlanda). Reducing risks if you use drugs (15-ene-2026)', url: 'https://www.hse.ie/living-well/drugs/health/reducing-harm/' },
  { cita: 'HSE (servicio de salud de Irlanda). Coping with bad trips or challenging experiences', url: 'https://www2.hse.ie/living-well/drugs/emergencies/challenging-experiences/' },
  { cita: 'NHS inform (Escocia). What you need to know about taking drugs (10-jul-2026)', url: 'https://www.nhsinform.scot/healthy-living/drugs-and-drug-use/what-you-need-to-know-about-taking-drugs/' },
  { cita: 'Health Canada. Health effects of cannabis (25-mar-2024)', url: 'https://www.canada.ca/en/health-canada/services/drugs-medication/cannabis/health-effects/effects.html' },
]

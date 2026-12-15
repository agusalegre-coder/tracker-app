// Consejos guardados dentro de la app: funcionan sin internet.
//
// Para sumar un tema, agregá un bloque con sus palabras clave y sus consejos.
// Escribí las palabras en minúscula y sin tildes. Con * al final alcanza con que
// la palabra empiece así: "estudi*" encuentra "estudiar", "estudio" y "estudiando".

const TOPICS = [
  {
    keywords: ['correr', 'corro', 'running', 'trotar', 'trote', 'caminar', 'caminata*', 'bici*', 'nadar', 'natacion'],
    tips: [
      'Dejá la ropa y las zapatillas listas la noche anterior.',
      'Empezá a un ritmo en el que puedas hablar sin ahogarte.',
      'Si hoy no tenés ganas, salí solo 10 minutos. Arrancar es lo más difícil.',
      'Alterná días intensos con días suaves para que el cuerpo se recupere.',
    ],
  },
  {
    keywords: ['gimnasio', 'gym', 'entren*', 'ejercicio*', 'pesas', 'flexiones', 'abdominales', 'sentadillas', 'futbol', 'deporte*', 'yoga', 'estirar'],
    tips: [
      'Poné el entrenamiento en un horario fijo, como si fuera un turno.',
      'Cuidá la técnica antes de sumar peso o repeticiones.',
      'Anotá lo que hiciste hoy: ver el avance motiva mucho.',
      'Si no llegás a la rutina completa, hacé una versión corta. También cuenta.',
    ],
  },
  {
    keywords: ['program*', 'codigo', 'react', 'javascript', 'python', 'web', 'app'],
    tips: [
      'Escribí el código vos mismo en lugar de copiarlo: se aprende mucho más.',
      'Cambiá una sola cosa por vez y probala antes de seguir.',
      'Cuando te trabes, explicá el problema en voz alta, paso a paso.',
      'Leé el mensaje de error completo: suele decir el archivo y la línea.',
    ],
  },
  {
    keywords: ['estudi*', 'examen*', 'parcial*', 'final', 'finales', 'facultad', 'universidad', 'curso*', 'aprender', 'repasar', 'tarea*'],
    tips: [
      'Probá 25 minutos de foco y 5 de descanso.',
      'Cerrá el apunte e intentá explicar el tema con tus palabras.',
      'Repasá un poco cada día en vez de dejar todo para el final.',
      'Dejá el celular en otra habitación mientras estudiás.',
    ],
  },
  {
    keywords: ['ingles', 'idioma*', 'frances', 'portugues', 'italiano', 'aleman', 'vocabulario'],
    tips: [
      'Aprendé frases completas en lugar de palabras sueltas.',
      'Mirá una serie que te guste con audio y subtítulos en ese idioma.',
      'Hablá en voz alta aunque estés solo: practicar la boca también cuenta.',
    ],
  },
  {
    keywords: ['leer', 'lectura*', 'libro*', 'paginas'],
    tips: [
      'Proponete 10 páginas. Si querés seguir, mejor todavía.',
      'Dejá el libro a la vista, donde solés agarrar el celular.',
      'Si un libro no te engancha, cambialo sin culpa.',
    ],
  },
  {
    keywords: ['dormir', 'sueno', 'acostarme', 'levantarme', 'madrugar', 'despertar*', 'descans*'],
    tips: [
      'Intentá acostarte y levantarte a la misma hora todos los días.',
      'Dejá las pantallas un rato antes de ir a dormir.',
      'Evitá el café y el mate a la tarde si te cuesta dormirte.',
      'Adelantá el horario de a 15 minutos, no todo de golpe.',
    ],
  },
  {
    keywords: ['agua', 'hidrat*'],
    tips: [
      'Tené una botella siempre a la vista.',
      'Sumá un vaso de agua a algo que ya hacés, como cada comida.',
    ],
  },
  {
    keywords: ['comer', 'comida*', 'dieta', 'saludable', 'cocinar', 'verdura*', 'fruta*', 'azucar', 'peso'],
    tips: [
      'Cociná de más y guardá porciones para los días ocupados.',
      'Pensá primero qué sumar, por ejemplo una verdura, antes que qué sacar.',
      'Hacé las compras con lista y después de haber comido.',
      'Buscá cambios que puedas sostener, no resultados rápidos.',
    ],
  },
  {
    keywords: ['ahorr*', 'plata', 'dinero', 'gastar', 'gasto*', 'deuda*', 'invertir', 'presupuesto'],
    tips: [
      'Separá el ahorro apenas cobrás, no con lo que sobra.',
      'Antes de una compra no planeada, esperá 24 horas.',
      'Anotá los gastos chicos: son los que más sorprenden.',
    ],
  },
  {
    keywords: ['trabaj*', 'laburo', 'cliente*', 'proyecto*', 'reunion*', 'productiv*', 'emprend*'],
    tips: [
      'Elegí la tarea más importante del día y hacela primero.',
      'Agrupá los mensajes en dos o tres momentos del día.',
      'Antes de terminar, anotá por dónde vas a empezar mañana.',
    ],
  },
  {
    keywords: ['medit*', 'respir*', 'ansiedad', 'estres', 'relaj*', 'calma', 'terapia'],
    tips: [
      'Empezá con 3 minutos: la constancia importa más que la duración.',
      'Probá alargar la exhalación un poco más que la inhalación.',
      'Distraerse es normal. Notarlo y volver es el ejercicio.',
      'Si algo te está pesando mucho, hablarlo con alguien de confianza o un profesional ayuda.',
    ],
  },
  {
    keywords: ['fumar', 'cigarrillo*', 'cigarro*', 'pucho*', 'vapear', 'vapeo'],
    tips: [
      'Las ganas suelen pasar en unos minutos: tomá agua o salí a caminar.',
      'Identificá qué momentos te dan ganas y prepará un reemplazo.',
      'Contale a alguien que lo estás dejando. Un médico también puede ayudarte.',
    ],
  },
  {
    keywords: ['celular', 'pantalla*', 'redes', 'instagram', 'tiktok', 'youtube', 'videojuego*'],
    tips: [
      'Sacá de la pantalla principal las apps que más te distraen.',
      'Apagá las notificaciones que no sean de personas.',
      'Cargá el celular lejos de la cama.',
    ],
  },
  {
    keywords: ['orden*', 'limpi*', 'casa', 'habitacion', 'pieza'],
    tips: [
      'Si lleva menos de dos minutos, hacelo ahora.',
      'Poné un temporizador de 10 minutos y ordená solo un sector.',
      'Dale un lugar fijo a cada cosa que usás todos los días.',
    ],
  },
  {
    keywords: ['guitarra', 'piano', 'musica', 'cantar', 'beat*', 'dibuj*', 'pintar', 'escribir', 'instrumento*'],
    tips: [
      'Quince minutos por día rinden más que dos horas una vez por semana.',
      'Dejá tus herramientas a mano: menos preparación, más práctica.',
      'Guardá lo que hacés hoy para compararlo dentro de un mes.',
    ],
  },
  {
    keywords: ['familia', 'amigo*', 'amiga*', 'mama', 'papa', 'novia', 'novio', 'pareja', 'hijo*', 'hija*', 'llamar'],
    tips: [
      'Un mensaje corto hoy vale más que una charla larga que nunca llega.',
      'Dejá el celular de lado mientras estás con esa persona.',
      'Poné una fecha concreta en vez de "a ver cuándo nos vemos".',
    ],
  },
];

// Para los objetivos que no coinciden con ningún tema.
const GENERAL_TIPS = [
  'Elegí una hora y un lugar fijos para este objetivo.',
  'Hacé una versión tan chica que sea difícil decir que no.',
  'Unilo a algo que ya hacés todos los días, como desayunar.',
  'Si un día fallás, retomá al siguiente. Uno solo no arruina nada.',
];

const PHRASES = [
  'No tiene que ser perfecto, tiene que ser hoy.',
  'Un poco todos los días llega más lejos que mucho de vez en cuando.',
  'Lo que hacés hoy le facilita las cosas a tu yo de mañana.',
  'Avanzar lento también es avanzar.',
  'La motivación te hace empezar. El hábito te hace seguir.',
  'Mirá cuánto avanzaste, no solo cuánto falta.',
  'Empezar cansado también es empezar.',
];

const CELEBRATIONS = [
  '¡Bien ahí! Un día más a tu favor.',
  '¡Cumplido! Así se construye un hábito.',
  '¡Excelente! Tu yo de mañana te lo agradece.',
  '¡Uno más! Seguí así.',
];

// "Salí a CORRER, 5 km" -> " sali a correr 5 km " (sin tildes, signos ni mayúsculas)
function normalize(text) {
  const clean = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
  return ` ${clean} `;
}

export function tipsForGoal(goalText) {
  const text = normalize(goalText);
  const matches = TOPICS.filter((topic) =>
    topic.keywords.some((word) =>
      word.endsWith('*') ? text.includes(` ${word.slice(0, -1)}`) : text.includes(` ${word} `)
    )
  );
  return matches.length > 0 ? matches.flatMap((topic) => topic.tips) : GENERAL_TIPS;
}

// Elige uno al azar, evitando repetir el que se está mostrando.
function pick(list, previousText) {
  const options = list.filter((text) => text !== previousText);
  return options[Math.floor(Math.random() * options.length)];
}

export function goalTip(goal, previousText) {
  return { title: `Consejo para “${goal.text}”`, text: pick(tipsForGoal(goal.text), previousText) };
}

// De cada 10 veces, unas 7 da un consejo sobre un objetivo y 3 una frase.
export function randomTip(goals, previousText) {
  if (goals.length > 0 && Math.random() < 0.7) {
    return goalTip(goals[Math.floor(Math.random() * goals.length)], previousText);
  }
  return { title: 'Para hoy', text: pick(PHRASES, previousText) };
}

export function celebration(previousText) {
  return { title: '🎉 Objetivo cumplido', text: pick(CELEBRATIONS, previousText) };
}

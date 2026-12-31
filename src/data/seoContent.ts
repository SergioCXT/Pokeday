import { POKEMON_LIST } from './pokemonData';
import { PokemonEntry, PokemonType } from '../types/quiz';
import { Locale } from '../i18n/types';
import { ROUTE_PATHS, RouteId } from '../utils/seo';

export interface RouteSeoMeta {
  title: string;
  description: string;
  breadcrumbs: { name: string; path: string }[];
  articleHeadline?: string;
}

export interface GenerationEditorial {
  gen: number;
  regionEs: string;
  regionEn: string;
  year: number;
  gamesEs: string;
  gamesEn: string;
  summaryEs: string;
  summaryEn: string;
  focusEs: string;
  focusEn: string;
  curiosityEs: string;
  curiosityEn: string;
  sampleIds: number[];
}

export interface ComputedGenerationStats {
  gen: number;
  count: number;
  minId: number;
  maxId: number;
  dualTypeCount: number;
  legendaryCount: number;
  topTypes: { type: PokemonType; count: number }[];
  tallest: PokemonEntry;
  heaviest: PokemonEntry;
  samples: PokemonEntry[];
}

export interface SeoQuestionItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  explanation: string;
}

export interface SeoGuideArticle {
  id: string;
  title: string;
  summary: string;
  readMinutes: number;
  sections: { heading: string; paragraphs: string[] }[];
}

export interface HomeFaqItem {
  question: string;
  answer: string;
}

export function isSpanish(locale: Locale): boolean {
  return locale === 'es';
}

export const GENERATION_EDITOR_DATA: GenerationEditorial[] = [
  {
    gen: 1,
    regionEs: 'Kanto',
    regionEn: 'Kanto',
    year: 1996,
    gamesEs: 'Rojo, Azul y Amarillo',
    gamesEn: 'Red, Blue, and Yellow',
    summaryEs:
      'La primera generación dio origen a la Pokédex Nacional en Kanto y fijó las bases de tipos, evoluciones por nivel, piedra o intercambio y medallas de gimnasio que siguen vigentes hoy.',
    summaryEn:
      'The first generation launched the National Pokédex in Kanto and established the core foundations of types, evolutions, gym badges, and turn-based strategy still used today.',
    focusEs:
      'Predominan los tipos Agua, Veneno y Normal, con siluetas clásicas muy reconocibles que funcionan como excelente punto de entrada para entrenar en el modo Silueta y Clásico.',
    focusEn:
      'Water, Poison, and Normal types dominate Kanto, featuring iconic silhouettes that make it an ideal starting point for practicing Classic and Silhouette modes.',
    curiosityEs:
      'Es la única región donde casi una cuarta parte de la Pokédex comparte el tipo Veneno, especialmente en líneas evolutivas tempranas como Bulbasaur, Ekans y Zubat.',
    curiosityEn:
      'Nearly a quarter of Kanto species carry the Poison type, especially early evolutionary lines such as Bulbasaur, Ekans, and Zubat.',
    sampleIds: [1, 4, 7, 25, 94, 150],
  },
  {
    gen: 2,
    regionEs: 'Johto',
    regionEn: 'Johto',
    year: 1999,
    gamesEs: 'Oro, Plata y Cristal',
    gamesEn: 'Gold, Silver, and Crystal',
    summaryEs:
      'Johto amplió el mundo conocido conectando directamente con Kanto e introdujo mecánicas clave como el ciclo día/noche, los Pokémon bebé, la crianza y los tipos Siniestro y Acero.',
    summaryEn:
      'Johto expanded the world alongside Kanto and introduced pivotal systems including the day/night cycle, baby Pokémon, breeding, and the Dark and Steel types.',
    focusEs:
      'Muchas de sus especies tienen etapas evolutivas conectadas a Kanto (como Pichu, Crobat o Scizor), por lo que en el quiz Clásico conviene vigilar siempre la columna de Etapa y Color.',
    focusEn:
      'Many Johto species link directly to Kanto families (such as Pichu, Crobat, and Scizor), so watching the Stage and Color columns pays off heavily in Classic mode.',
    curiosityEs:
      'Con exactamente 100 especies nuevas, es una de las generaciones más compactas y fáciles de memorizar por rango numérico (#0152 a #0251).',
    curiosityEn:
      'With exactly 100 new species, Johto is one of the most compact generations to memorize by Pokédex range (#0152 to #0251).',
    sampleIds: [152, 155, 158, 197, 248, 249],
  },
  {
    gen: 3,
    regionEs: 'Hoenn',
    regionEn: 'Hoenn',
    year: 2002,
    gamesEs: 'Rubí, Zafiro y Esmeralda',
    gamesEn: 'Ruby, Sapphire, and Emerald',
    summaryEs:
      'Hoenn apostó por una geografía volcánica y oceánica que trajo habilidades pasivas, naturalezas, combates dobles y una renovada paleta de criaturas inspiradas en fauna tropical y mitología antigua.',
    summaryEn:
      'Hoenn delivered a volcanic and oceanic region that debuted passive abilities, natures, double battles, and a refreshed roster inspired by tropical wildlife and ancient myth.',
    focusEs:
      'Al jugar en el modo Clásico, el tipo Agua es muy frecuente en Hoenn y la variedad de alturas y pesos aumenta notablemente gracias a legendarios como Wailord, Groudon o Rayquaza.',
    focusEn:
      'In Classic mode, Water-types appear often in Hoenn while height and weight variance jumps sharply thanks to giants like Wailord, Groudon, and Rayquaza.',
    curiosityEs:
      'Wailord marcó un hito de tamaño en toda la franquicia con sus 14,5 metros de longitud registrados en la Pokédex.',
    curiosityEn:
      'Wailord set a franchise landmark with a registered Pokédex length of 14.5 meters.',
    sampleIds: [252, 255, 258, 282, 376, 384],
  },
  {
    gen: 4,
    regionEs: 'Sinnoh',
    regionEn: 'Sinnoh',
    year: 2006,
    gamesEs: 'Diamante, Perla y Platino',
    gamesEn: 'Diamond, Pearl, and Platinum',
    summaryEs:
      'Sinnoh separó los ataques físicos y especiales por movimiento, expandió las líneas evolutivas de generaciones previas y dio un peso enorme a la mitología del espacio, el tiempo y el origen del mundo.',
    summaryEn:
      'Sinnoh split physical and special moves individually, expanded many earlier evolutionary lines, and centered its lore on space, time, and creation myths.',
    focusEs:
      'Contiene numerosos Pokémon en 2ª evolución y una densidad notable de legendarios y singulares, un dato útil cuando la pista de categoría o etapa aparece en el quiz diario.',
    focusEn:
      'Sinnoh features many final-stage evolutions and a high count of legendary and mythical entries—a strong clue whenever Stage or Category hints unlock.',
    curiosityEs:
      'Casi un tercio de las nuevas entradas de Sinnoh evolucionan de Pokémon introducidos en Kanto, Johto o Hoenn, como Lucario aparte o Electivire, Magmortar y Togekiss.',
    curiosityEn:
      'Nearly a third of Sinnoh additions connect to earlier families, introducing evolutions like Electivire, Magmortar, Glaceon, Leafeon, and Togekiss.',
    sampleIds: [387, 390, 393, 445, 448, 487],
  },
  {
    gen: 5,
    regionEs: 'Teselia',
    regionEn: 'Unova',
    year: 2010,
    gamesEs: 'Negro, Blanco, Negro 2 y Blanco 2',
    gamesEn: 'Black, White, Black 2, and White 2',
    summaryEs:
      'Teselia es la generación que incorporó más especies nuevas de golpe: 156 Pokémon completamente inéditos concebidos como un reinicio fresco de la aventura clásica.',
    summaryEn:
      'Unova holds the record for the largest single-generation expansion: 156 brand-new species conceived as a fresh start to the classic journey.',
    focusEs:
      'Al ser el bloque más grande (#0494 a #0649), practicar solo la generación 5 es una de las mejores formas de mejorar tu racha en POKEDAY y dominar sus siluetas menos conocidas.',
    focusEn:
      'As the largest block (#0494 to #0649), practicing Gen 5 alone is one of the fastest ways to boost your POKEDAY streak and master less-familiar silhouettes.',
    curiosityEs:
      'Sus iniciales y varias familias evolutivas destacan por diseños inspirados en distintas culturas globales y entornos urbanos.',
    curiosityEn:
      'Unova was the first mainline region inspired by a location outside Japan, drawing heavily from New York City and diverse habitats.',
    sampleIds: [495, 498, 501, 571, 609, 635],
  },
  {
    gen: 6,
    regionEs: 'Kalos',
    regionEn: 'Kalos',
    year: 2013,
    gamesEs: 'X e Y',
    gamesEn: 'X and Y',
    summaryEs:
      'Kalos dio el salto al 3D en consolas portátiles, presentó el tipo Hada para equilibrar a los Dragón y popularizó la Megaevolución como nueva mecánica temporal de combate.',
    summaryEn:
      'Kalos brought the series into full 3D, introduced the Fairy type to rebalance Dragons, and debuted Mega Evolution for temporary mid-battle transformations.',
    focusEs:
      'Con solo 72 especies nuevas (#0650 a #0721), Kalos es la generación más breve de la Pokédex. Si el quiz diario apunta a G6, puedes acotar el resultado en muy pocos intentos.',
    focusEn:
      'With just 72 new species (#0650 to #0721), Kalos is the smallest generation in the Pokédex—making G6 hits easy to narrow down in just a couple of guesses.',
    curiosityEs:
      'Introducir el tipo Hada no solo creó nuevas criaturas como Sylveon o Xerneas, sino que también reasignó tipos en especies clásicas como Clefairy, Jigglypuff y Gardevoir.',
    curiosityEn:
      'Adding the Fairy type did not only bring newcomers like Sylveon and Xerneas; it also updated classic families such as Clefairy, Jigglypuff, and Gardevoir.',
    sampleIds: [650, 653, 658, 681, 700, 717],
  },
  {
    gen: 7,
    regionEs: 'Alola',
    regionEn: 'Alola',
    year: 2016,
    gamesEs: 'Sol, Luna, Ultrasol y Ultraluna',
    gamesEn: 'Sun, Moon, Ultra Sun, and Ultra Moon',
    summaryEs:
      'Alola reemplazó los gimnasios tradicionales por el recorrido insular, estrenó las formas regionales y sumó a los Ultraentes como categoría singular dentro de la Pokédex.',
    summaryEn:
      'Alola swapped traditional gyms for the Island Challenge, pioneered regional variants, and added the enigmatic Ultra Beasts to the Pokédex.',
    focusEs:
      'Muchos Pokémon de Alola presentan combinaciones de tipo poco habituales y colores muy vibrantes, por lo que comprobar primero el tipo secundario suele ahorrar varios turnos.',
    focusEn:
      'Alola species often pair unexpected types with vivid color palettes, so testing secondary types early saves crucial attempts.',
    curiosityEs:
      'Rowlet, Litten y Popplio representan el primer trío inicial cuyas evoluciones finales abarcan Planta/Fantasma, Fuego/Siniestro y Agua/Hada.',
    curiosityEn:
      'Rowlet, Litten, and Popplio evolve into a memorable trio spanning Grass/Ghost, Fire/Dark, and Water/Fairy.',
    sampleIds: [722, 725, 728, 745, 778, 791],
  },
  {
    gen: 8,
    regionEs: 'Galar',
    regionEn: 'Galar',
    year: 2019,
    gamesEs: 'Espada y Escudo (y Leyendas: Arceus)',
    gamesEn: 'Sword and Shield (plus Legends: Arceus)',
    summaryEs:
      'Galar llevó la franquicia a la alta definición con estadios deportivos, el Área Silvestre de exploración abierta y las formas Gigamax, además de sumar especies de Hisui al final de la generación.',
    summaryEn:
      'Galar ushered Pokémon into HD with stadium battles, the open Wild Area, and Gigantamax forms—later joined by ancient Hisui discoveries at the end of the generation.',
    focusEs:
      'En el quiz diario, las especies de Hisui aparecen dentro del rango final de la octava generación (#0899 a #0905), un detalle muy útil si el número de entrada es elevado.',
    focusEn:
      'In the daily quiz, Hisui species close out the Gen 8 range (#0899 to #0905), an important clue whenever generation arrows point toward G8.',
    curiosityEs:
      'Eternatus encabeza los registros de altura de toda la Pokédex Nacional con 20,0 metros.',
    curiosityEn:
      'Eternatus tops the National Pokédex height chart at a towering 20.0 meters.',
    sampleIds: [810, 813, 816, 823, 887, 888],
  },
  {
    gen: 9,
    regionEs: 'Paldea',
    regionEn: 'Paldea',
    year: 2022,
    gamesEs: 'Escarlata y Púrpura',
    gamesEn: 'Scarlet and Violet',
    summaryEs:
      'Paldea apostó por un mundo abierto completo, la Teracristalización y tres líneas argumentales paralelas, ampliando la Pokédex Nacional hasta las 1.025 especies actuales.',
    summaryEn:
      'Paldea delivered a seamless open world, Terastallization, and three parallel storylines, expanding the National Pokédex up to today’s 1,025 species.',
    focusEs:
      'Incluye los Pokémon Paradoja del pasado y futuro junto con nuevos legendarios y evoluciones tardías, por lo que repasar esta generación ayuda mucho en la trivia diaria.',
    focusEn:
      'It introduces Paradox Pokémon alongside fresh evolutions and legendaries, making focused Gen 9 practice especially valuable for daily Trivia.',
    curiosityEs:
      'Su número #1000 fue reservado para Gholdengo, una criatura de tipo Acero/Fantasma que se obtiene tras reunir 999 monedas de Gimmighoul.',
    curiosityEn:
      'National Pokédex slot #1000 belongs to Gholdengo, a Steel/Ghost Pokémon earned by gathering 999 Gimmighoul Coins.',
    sampleIds: [906, 909, 912, 959, 1000, 1007],
  },
];

export function computeGenerationStats(gen: number): ComputedGenerationStats {
  const entries = POKEMON_LIST.filter((p) => p.generation === gen);
  const typeMap = new Map<PokemonType, number>();
  let dualTypeCount = 0;
  let legendaryCount = 0;

  let tallest = entries[0];
  let heaviest = entries[0];

  for (const p of entries) {
    if (p.type2) dualTypeCount += 1;
    if (p.stageOrder === 4) legendaryCount += 1;
    typeMap.set(p.type1, (typeMap.get(p.type1) ?? 0) + 1);
    if (p.type2) typeMap.set(p.type2, (typeMap.get(p.type2) ?? 0) + 1);
    if (p.height > tallest.height) tallest = p;
    if (p.weight > heaviest.weight) heaviest = p;
  }

  const topTypes = Array.from(typeMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([type, count]) => ({ type, count }));

  const editorial = GENERATION_EDITOR_DATA.find((e) => e.gen === gen);
  const samples = (editorial?.sampleIds ?? [])
    .map((id) => POKEMON_LIST.find((p) => p.id === id))
    .filter((p): p is PokemonEntry => Boolean(p));

  return {
    gen,
    count: entries.length,
    minId: entries[0]?.id ?? 0,
    maxId: entries[entries.length - 1]?.id ?? 0,
    dualTypeCount,
    legendaryCount,
    topTypes,
    tallest,
    heaviest,
    samples,
  };
}

export function getQuestionsContent(locale: Locale): SeoQuestionItem[] {
  if (isSpanish(locale)) {
    return [
      {
        id: 'q1',
        category: 'Pokédex',
        question: '¿Cuántos Pokémon hay actualmente en la Pokédex Nacional (generaciones 1 a 9)?',
        answer: '1.025 Pokémon.',
        explanation:
          'Desde Bulbasaur (#0001) en Kanto hasta Pecharunt (#1025) en Paldea, las nueve generaciones suman exactamente 1.025 especies jugables en POKEDAY.',
      },
      {
        id: 'q2',
        category: 'Generaciones',
        question: '¿Qué generación introdujo más Pokémon nuevos de una sola vez?',
        answer: 'La generación 5 (Teselia), con 156 especies.',
        explanation:
          'Pokémon Negro y Blanco se diseñaron como un reinicio fresco de la aventura, superando incluso a Kanto (151) en número de incorporaciones.',
      },
      {
        id: 'q3',
        category: 'Generaciones',
        question: '¿Cuál es la generación con menos especies nuevas?',
        answer: 'La generación 6 (Kalos), con 72 especies.',
        explanation:
          'Kalos abarca desde Chespin (#0650) hasta Volcanion (#0721), centrando parte de sus novedades en las Megaevoluciones y el tipo Hada.',
      },
      {
        id: 'q4',
        category: 'Tipos',
        question: '¿En qué generación se añadieron los tipos Siniestro y Acero?',
        answer: 'En la generación 2 (Johto).',
        explanation:
          'Fueron introducidos en Pokémon Oro y Plata para equilibrar el dominio del tipo Psíquico de la primera generación.',
      },
      {
        id: 'q5',
        category: 'Tipos',
        question: '¿En qué generación debutó el tipo Hada?',
        answer: 'En la generación 6 (Kalos).',
        explanation:
          'Se incorporó para contrarrestar la fuerza de los tipo Dragón y también reasignó el tipo de clásicos como Clefairy o Gardevoir.',
      },
      {
        id: 'q6',
        category: 'Récords',
        question: '¿Cuál es el Pokémon más alto registrado en la Pokédex Nacional?',
        answer: 'Eternatus, con 20,0 metros.',
        explanation:
          'Introducido en Galar (#0890), supera en longitud a Wailord (14,5 m) en los datos oficiales de la Pokédex.',
      },
      {
        id: 'q7',
        category: 'Récords',
        question: '¿Qué Pokémon ocupa el emblemático número #1000?',
        answer: 'Gholdengo (Acero / Fantasma).',
        explanation:
          'Pertenece a la novena generación (Paldea) y evoluciona de Gimmighoul tras reunir 999 monedas.',
      },
      {
        id: 'q8',
        category: 'Regiones',
        question: '¿Qué región corresponde a la cuarta generación?',
        answer: 'Sinnoh (lanzada en 2006).',
        explanation:
          'Fue el escenario de Pokémon Diamante, Perla y Platino, y trajo la división físico/especial por movimiento individual.',
      },
      {
        id: 'q9',
        category: 'Regiones',
        question: '¿Cuál es el orden cronológico de las regiones de la generación 1 a la 9?',
        answer: 'Kanto, Johto, Hoenn, Sinnoh, Teselia, Kalos, Alola, Galar y Paldea.',
        explanation:
          'Recordar este orden te ayuda directamente a interpretar las flechas de generación (G1–G9) en el modo Clásico de POKEDAY.',
      },
      {
        id: 'q10',
        category: 'Tipos',
        question: '¿Qué tipo elemental predomina claramente en Kanto?',
        answer: 'El tipo Agua, seguido muy de cerca por el tipo Veneno.',
        explanation:
          'Entre surfistas, rutas marinas y familias clásicas de bosque o cueva, Agua y Veneno cubren una gran parte de los primeros 151 Pokémon.',
      },
      {
        id: 'q11',
        category: 'Trivia',
        question: '¿Qué trío de iniciales debutó en la séptima generación (Alola)?',
        answer: 'Rowlet, Litten y Popplio.',
        explanation:
          'Sus evoluciones finales (Decidueye, Incineroar y Primarina) incorporan tipos secundarios Fantasma, Siniestro y Hada respectivamente.',
      },
      {
        id: 'q12',
        category: 'Juego diario',
        question: '¿Cuántos intentos tienes en el reto diario Clásico de POKEDAY?',
        answer: '8 intentos diarios con 3 pistas opcionales.',
        explanation:
          'Además, puedes activar el modo Práctica y filtrar cualquier generación de G1 a G9 sin alterar tu racha diaria.',
      },
    ];
  }

  return [
    {
      id: 'q1',
      category: 'Pokédex',
      question: 'How many Pokémon are currently in the National Pokédex (Gen 1–9)?',
      answer: '1,025 Pokémon.',
      explanation:
        'From Bulbasaur (#0001) in Kanto to Pecharunt (#1025) in Paldea, all nine generations are playable in POKEDAY.',
    },
    {
      id: 'q2',
      category: 'Generations',
      question: 'Which generation added the most new Pokémon at once?',
      answer: 'Generation 5 (Unova), with 156 species.',
      explanation:
        'Black and White were designed as a clean slate, introducing even more newcomers than Kanto’s original 151.',
    },
    {
      id: 'q3',
      category: 'Generations',
      question: 'Which generation has the fewest new species?',
      answer: 'Generation 6 (Kalos), with 72 species.',
      explanation:
        'Kalos spans #0650 to #0721, focusing heavily on Mega Evolutions and introducing the Fairy type.',
    },
    {
      id: 'q4',
      category: 'Types',
      question: 'When were the Dark and Steel types introduced?',
      answer: 'Generation 2 (Johto).',
      explanation:
        'They debuted in Gold and Silver to balance the dominant Psychic type of Generation 1.',
    },
    {
      id: 'q5',
      category: 'Types',
      question: 'Which generation debuted the Fairy type?',
      answer: 'Generation 6 (Kalos).',
      explanation:
        'Fairy was created to check Dragon dominance and reclassified classic species such as Clefairy and Gardevoir.',
    },
    {
      id: 'q6',
      category: 'Records',
      question: 'Which Pokémon is the tallest recorded in the National Pokédex?',
      answer: 'Eternatus, at 20.0 meters.',
      explanation:
        'Debuting in Galar (#0890), it outmeasures even Wailord (14.5 m) in official Pokédex height.',
    },
    {
      id: 'q7',
      category: 'Records',
      question: 'Which Pokémon holds National Pokédex slot #1000?',
      answer: 'Gholdengo (Steel / Ghost).',
      explanation:
        'It comes from Paldea (Gen 9) and evolves from Gimmighoul once 999 coins are gathered.',
    },
    {
      id: 'q8',
      category: 'Regions',
      question: 'Which region belongs to Generation 4?',
      answer: 'Sinnoh (2006).',
      explanation:
        'Home to Diamond, Pearl, and Platinum, Sinnoh also introduced the per-move physical/special split.',
    },
    {
      id: 'q9',
      category: 'Regions',
      question: 'What is the chronological order of the 9 main regions?',
      answer: 'Kanto, Johto, Hoenn, Sinnoh, Unova, Kalos, Alola, Galar, and Paldea.',
      explanation:
        'Knowing this order makes reading the G1–G9 direction arrows in POKEDAY Classic much faster.',
    },
    {
      id: 'q10',
      category: 'Types',
      question: 'Which elemental type is most common in Kanto?',
      answer: 'Water, closely followed by Poison.',
      explanation:
        'Sea routes, surf encounters, and early cave/forest lines give Water and Poison strong representation among the first 151.',
    },
    {
      id: 'q11',
      category: 'Trivia',
      question: 'Which starter trio debuted in Generation 7 (Alola)?',
      answer: 'Rowlet, Litten, and Popplio.',
      explanation:
        'Their final forms (Decidueye, Incineroar, and Primarina) add Ghost, Dark, and Fairy secondary types.',
    },
    {
      id: 'q12',
      category: 'Daily Game',
      question: 'How many attempts do you get in the daily Classic quiz?',
      answer: '8 attempts with progressive hints.',
      explanation:
        'You can also switch to Practice mode and filter by any single generation (G1–G9) without affecting your streak.',
    },
  ];
}

export function getGuidesContent(locale: Locale): {
  articles: SeoGuideArticle[];
  upcomingTitle: string;
  upcomingItems: string[];
} {
  if (isSpanish(locale)) {
    return {
      articles: [
        {
          id: 'siluetas',
          title: 'Cómo identificar Pokémon por su silueta con más precisión',
          summary:
            'Método práctico para leer contornos, orejas, alas y proporciones en el modo Silueta de POKEDAY sin malgastar intentos.',
          readMinutes: 4,
          sections: [
            {
              heading: '1. Observa primero el contorno exterior y la postura',
              paragraphs: [
                'En una silueta oscura es fácil obsesionarse con el centro del cuerpo. Sin embargo, los detalles más reveladores suelen estar en la periferia: la forma de las orejas, las crestas, la curvatura de la cola o el número de patas visibles.',
                'Antes de escribir tu primer nombre, clasifica mentalmente la figura como bípeda, cuadrúpeda, alada, serpentina o flotante. Esa sola pregunta descarta cientos de especies al instante.',
              ],
            },
            {
              heading: '2. Usa los sprites retro a tu favor',
              paragraphs: [
                'Los sprites clásicos muestran poses muy distintas a las ilustraciones oficiales en HD. Si un contorno te resulta confuso en modo HD, alternar la vista dentro del juego te permite comprobar otro ángulo sin consumir un intento.',
              ],
            },
            {
              heading: '3. Aprovecha los intentos para acotar generación',
              paragraphs: [
                'Cuando dudes entre dos criaturas de aspecto parecido, prioriza la que te ayude a fijar la generación y el tipo principal. Cada fallo devuelve información útil antes de que la imagen se revele progresivamente.',
              ],
            },
          ],
        },
        {
          id: 'generaciones',
          title: 'Las 9 generaciones Pokémon explicadas: de Kanto a Paldea',
          summary:
            'Resumen claro de cómo ha crecido la Pokédex Nacional desde 1996 hasta las 1.025 especies actuales.',
          readMinutes: 5,
          sections: [
            {
              heading: 'La etapa clásica (Generaciones 1 a 3)',
              paragraphs: [
                'Kanto (1996), Johto (1999) y Hoenn (2002) sumaron las primeras 386 criaturas. En este bloque aparecieron los tipos Siniestro y Acero, la crianza, las habilidades pasivas y la mayoría de siluetas icónicas que casi todos los aficionados reconocen.',
              ],
            },
            {
              heading: 'Expansión y salto al 3D (Generaciones 4 a 6)',
              paragraphs: [
                'Sinnoh (2006) redefinió el combate físico/especial, Teselia (2010) batió el récord con 156 especies inéditas y Kalos (2013) dio el salto al 3D incorporando el tipo Hada y las Megaevoluciones.',
              ],
            },
            {
              heading: 'Era moderna y mundo abierto (Generaciones 7 a 9)',
              paragraphs: [
                'Alola (2016) popularizó las formas regionales, Galar (2019) consolidó el paso a alta definición junto con Hisui, y Paldea (2022) cerró el hito actual de 1.025 Pokémon con los Pokémon Paradoja.',
              ],
            },
          ],
        },
        {
          id: 'deduccion',
          title: 'Estrategia para acertar el quiz diario Clásico en menos intentos',
          summary:
            'Cómo elegir un buen primer intento y leer las columnas de tipo, color, etapa, altura y peso.',
          readMinutes: 4,
          sections: [
            {
              heading: 'Elige una apertura equilibrada',
              paragraphs: [
                'Un buen primer Pokémon debería situarse en la mitad de las generaciones (por ejemplo G4 o G5) y contar con doble tipo. Así, las flechas de generación te indican de inmediato si buscas una especie antigua o moderna.',
              ],
            },
            {
              heading: 'Combina las flechas de altura y peso con el color',
              paragraphs: [
                'El color suele limitar el abanico mucho más rápido de lo que parece. Si además sabes que el objetivo es más alto o más pesado que tu intento, puedes descartar evoluciones básicas en un solo vistazo.',
              ],
            },
            {
              heading: 'Cuándo apoyarte en las pistas opcionales',
              paragraphs: [
                'Debajo del buscador encontrarás tres iconos de pista opcionales (hábitat y región, categoría de la Pokédex y letra inicial junto a la descripción). Puedes activarlos cuando quieras o jugar sin ninguno para un reto mayor.',
              ],
            },
          ],
        },
      ],
      upcomingTitle: 'Próximas guías en preparación',
      upcomingItems: [
        '20 preguntas difíciles de Pokémon con explicación verificada',
        'Trivia especial de la Generación 1: detalles poco conocidos de Kanto',
        'Curiosidades reales sobre alturas, pesos y nombres en la Pokédex',
        'Cómo evolucionan las estrategias de tipo desde 1996 hasta hoy',
      ],
    };
  }

  return {
    articles: [
      {
        id: 'silhouettes',
        title: 'How to recognize Pokémon by silhouette more accurately',
        summary:
          'Practical habits for reading outlines, ears, wings, and body posture in POKEDAY Silhouette mode.',
        readMinutes: 4,
        sections: [
          {
            heading: '1. Scan the outer perimeter before the center',
            paragraphs: [
              'Dark silhouettes naturally draw your eye to the torso, yet the strongest giveaways sit along the edge: ear notches, crests, tail curves, and limb count.',
              'Classifying the shape as bipedal, quadrupedal, winged, serpentine, or floating immediately cuts out hundreds of candidates.',
            ],
          },
          {
            heading: '2. Switch between Retro and HD sprites',
            paragraphs: [
              'Classic pixel sprites often display very different silhouettes from modern HD artwork. Toggling views gives you a fresh angle without spending a guess.',
            ],
          },
          {
            heading: '3. Use early guesses to narrow generation',
            paragraphs: [
              'When torn between two similar shapes, pick the one that best anchors generation and primary type. Every clue compounds as the silhouette clears up.',
            ],
          },
        ],
      },
      {
        id: 'generations',
        title: 'All 9 Pokémon generations explained: Kanto to Paldea',
        summary:
          'A concise timeline of how the National Pokédex grew from 1996 to 1,025 species.',
        readMinutes: 5,
        sections: [
          {
            heading: 'The classic era (Generations 1–3)',
            paragraphs: [
              'Kanto (1996), Johto (1999), and Hoenn (2002) introduced the first 386 species alongside Dark/Steel types, breeding, and passive abilities.',
            ],
          },
          {
            heading: 'Expansion and 3D leap (Generations 4–6)',
            paragraphs: [
              'Sinnoh (2006) delivered the physical/special split, Unova (2010) set the record with 156 new species, and Kalos (2013) introduced 3D visuals, Fairy types, and Mega Evolution.',
            ],
          },
          {
            heading: 'Modern era and open world (Generations 7–9)',
            paragraphs: [
              'Alola (2016) debuted regional forms, Galar (2019) moved the series to HD alongside Hisui entries, and Paldea (2022) expanded the roster to 1,025 Pokémon.',
            ],
          },
        ],
      },
      {
        id: 'strategy',
        title: 'How to solve the daily Classic quiz in fewer attempts',
        summary:
          'Pick smarter opener guesses and read Type, Color, Stage, Height, and Weight feedback faster.',
        readMinutes: 4,
        sections: [
          {
            heading: 'Open near the middle generation',
            paragraphs: [
              'Starting with a dual-type Pokémon from Gen 4 or Gen 5 immediately splits the 9-generation timeline in half using the up/down arrows.',
            ],
          },
          {
            heading: 'Cross-reference height, weight, and color',
            paragraphs: [
              'Color narrows possibilities faster than most players expect. Combining it with directional height/weight arrows quickly eliminates early-stage evolutions.',
            ],
          },
          {
            heading: 'Use optional hints whenever you want',
            paragraphs: [
              'Below the search bar sit three optional hint icons (habitat & region, Pokédex category, and starting letter plus clue). Toggle any of them on when stuck, or keep all three hidden for a pure deduction challenge.',
            ],
          },
        ],
      },
    ],
    upcomingTitle: 'Upcoming editorial guides',
    upcomingItems: [
      '20 challenging Pokémon trivia questions with verified explanations',
      'Deep-dive Kanto trivia: lesser-known Generation 1 facts',
      'Pokédex records: height, weight, and naming curiosities',
      'How type balancing evolved from 1996 to Paldea',
    ],
  };
}

export function getHomeSeoContent(locale: Locale): {
  eyebrow: string;
  heading: string;
  intro: string;
  cards: { title: string; body: string }[];
  faqHeading: string;
  faqs: HomeFaqItem[];
  linksHeading: string;
  genLinksHeading: string;
} {
  if (isSpanish(locale)) {
    return {
      eyebrow: 'Guía del juego · Generaciones 1–9',
      heading: 'Qué es PokéDiario (POKEDAY) y cómo funciona el quiz Pokémon diario',
      intro:
        'PokéDiario —también conocido como POKEDAY— es un juego diario de preguntas y trivia de Pokémon gratuito en navegador que reúne las 1.025 especies oficiales desde Kanto (G1) hasta Paldea (G9). Cada medianoche se activa un nuevo reto compartido con tres modos complementarios, pistas progresivas y estadísticas guardadas en tu propio dispositivo.',
      cards: [
        {
          title: 'Cómo se juega al modo Clásico',
          body: 'Introduce cualquier Pokémon de las 9 generaciones en el buscador. Tras cada intento, la tabla compara Tipo 1, Tipo 2, Generación, Color, Etapa evolutiva, Altura y Peso con marcas verdes (exacto), ámbar (parcial) y flechas direccionales. Tienes 8 intentos diarios y 3 iconos de pista opcionales para usar solo si lo deseas.',
        },
        {
          title: 'Qué tipos de retos y preguntas encontrarás',
          body: 'Además del reto Clásico tipo Pokédle, dispones del modo Silueta (adivina el Pokémon por su contorno en sprite retro o ilustración HD) y la Trivia diaria de 5 preguntas sobre tipos, regiones, categorías, movimientos característicos y récords reales de la Pokédex.',
        },
        {
          title: 'Las 9 generaciones y el modo Práctica',
          body: 'Desde los 151 clásicos de Kanto hasta los 120 de Paldea, puedes repasar cualquier generación por separado (G1–G9) en el modo Práctica sin consumir tu partida diaria ni afectar tu racha.',
        },
        {
          title: 'Comparte tu resultado y vuelve cada día',
          body: 'Al terminar cualquier modo diario puedes copiar un resumen visual sin spoilers con tus aciertos y compartirlo con amigos. Tu historial, rachas y distribución de intentos se guardan automáticamente en localStorage sin necesidad de registro.',
        },
      ],
      faqHeading: 'Preguntas frecuentes sobre PokéDiario',
      faqs: [
        {
          question: '¿Hace falta registrarse o pagar para jugar al quiz Pokémon diario?',
          answer: 'No. Es totalmente gratuito, funciona directamente en el navegador y guarda tu progreso en localStorage en tu propio dispositivo.',
        },
        {
          question: '¿Están incluidos los Pokémon de todas las generaciones?',
          answer: 'Sí. Incluye los 1.025 Pokémon desde la generación 1 (Kanto) hasta la generación 9 (Paldea), con filtros de práctica por generación.',
        },
        {
          question: '¿Cuándo se renueva el reto diario?',
          answer: 'Cada día a medianoche (según la hora local de tu dispositivo) se desbloquean un nuevo Pokémon en Clásico, una nueva Silueta y 5 nuevas preguntas de Trivia.',
        },
        {
          question: '¿Es un juego oficial de Pokémon o Nintendo?',
          answer: 'No. Es un proyecto independiente creado por aficionados con fines lúdicos y divulgativos, sin afiliación con Nintendo, Game Freak ni The Pokémon Company.',
        },
      ],
      linksHeading: 'Explora secciones y guías',
      genLinksHeading: 'Quiz y datos por generación (G1–G9)',
    };
  }

  return {
    eyebrow: 'Field Manual · Generations 1–9',
    heading: 'What is POKEDAY and how the daily Pokémon quiz works',
    intro:
      'POKEDAY is a free browser-based daily Pokémon quiz covering all 1,025 species from Kanto (Gen 1) through Paldea (Gen 9). Every day brings a fresh shared challenge across three game modes, progressive hints, and local streak tracking.',
    cards: [
      {
        title: 'How to play Classic mode',
        body: 'Search any Pokémon across all 9 generations. Each guess compares Type 1, Type 2, Generation, Color, Evolution Stage, Height, and Weight with exact green matches, amber partial clues, and directional arrows. You get 8 daily attempts plus 3 optional hint icons you can toggle anytime.',
      },
      {
        title: 'Three daily challenge formats',
        body: 'Alongside Classic deduction, test your eyes in Silhouette mode (toggle between retro pixel sprites and HD artwork) and answer 5 daily Trivia questions covering types, regions, categories, signature moves, and Pokédex data.',
      },
      {
        title: 'All 9 generations plus Practice mode',
        body: 'From Kanto’s original 151 to Paldea’s 120 additions, switch into Practice mode anytime to drill any individual generation (G1–G9) without touching your daily streak.',
      },
      {
        title: 'Spoiler-free sharing & daily streaks',
        body: 'Copy your spoiler-free result grid right after finishing to compare scores with friends. Your streaks, win rate, and attempt history stay saved in localStorage with no account required.',
      },
    ],
    faqHeading: 'Frequently asked questions',
    faqs: [
      {
        question: 'Is POKEDAY free and does it require an account?',
        answer: 'Yes, it is completely free to play in your browser with no sign-up. Progress is stored locally on your device via localStorage.',
      },
      {
        question: 'Are all 9 Pokémon generations included?',
        answer: 'Yes. All 1,025 Pokémon from Generation 1 (Kanto) through Generation 9 (Paldea) are included, with optional per-generation practice filters.',
      },
      {
        question: 'When does the daily quiz reset?',
        answer: 'At midnight in your local timezone, unlocking a new Classic Pokémon, Silhouette target, and 5 fresh Trivia questions.',
      },
      {
        question: 'Is POKEDAY affiliated with Nintendo or The Pokémon Company?',
        answer: 'No. This is an independent fan-made project with no affiliation to Nintendo, Game Freak, or The Pokémon Company.',
      },
    ],
    linksHeading: 'Explore guides & quizzes',
    genLinksHeading: 'Explore by generation (G1–G9)',
  };
}

export function getRouteSeoMeta(route: Exclude<RouteId, 'not-found'>, locale: Locale): RouteSeoMeta {
  const es = isSpanish(locale);
  const homeCrumb = { name: es ? 'Inicio' : 'Home', path: ROUTE_PATHS.home };

  if (route === 'home') {
    return es
      ? {
          title: 'POKEDAY (PokéDiario) | Quiz Pokémon Diario Gen 1–9',
          description:
            'Juega al quiz diario de Pokémon con las 1.025 especies de las generaciones 1 a 9. Adivina en modo Clásico, Silueta y Trivia diaria gratis.',
          breadcrumbs: [homeCrumb],
        }
      : {
          title: 'POKEDAY — Daily Pokémon Quiz & Trivia (Gen 1–9)',
          description:
            'Play the free retro daily Pokémon quiz with all 1,025 species across Generations 1–9. Guess in Classic, Silhouette, and Daily Trivia modes.',
          breadcrumbs: [homeCrumb],
        };
  }

  if (route === 'quiz-pokemon') {
    return es
      ? {
          title: 'Quiz Pokémon Online Gratis | Reto Clásico y Silueta',
          description:
            'Descubre cómo funciona el quiz Pokémon diario y de práctica: compara tipos, color, etapa, altura y peso entre las 1.025 especies.',
          breadcrumbs: [homeCrumb, { name: 'Quiz Pokémon', path: ROUTE_PATHS['quiz-pokemon'] }],
          articleHeadline: 'Quiz Pokémon Diario y Modo Práctica (Gen 1–9)',
        }
      : {
          title: 'Pokémon Quiz Online | Classic & Silhouette Modes',
          description:
            'Explore how the daily and practice Pokémon quiz works: deduce any of the 1,025 species using types, color, stage, height, and weight.',
          breadcrumbs: [homeCrumb, { name: 'Pokémon Quiz', path: ROUTE_PATHS['quiz-pokemon'] }],
          articleHeadline: 'Daily & Practice Pokémon Quiz Guide',
        };
  }

  if (route === 'trivia-pokemon') {
    return es
      ? {
          title: 'Trivia Pokémon Diaria | Preguntas Gen 1–9',
          description:
            'Pon a prueba tus conocimientos en la trivia Pokémon diaria: 5 preguntas sobre tipos, regiones, categorías, movimientos y récords.',
          breadcrumbs: [homeCrumb, { name: 'Trivia Pokémon', path: ROUTE_PATHS['trivia-pokemon'] }],
          articleHeadline: 'Trivia Pokémon Diaria: Cómo funciona',
        }
      : {
          title: 'Daily Pokémon Trivia | Questions from Gen 1–9',
          description:
            'Test your Pokémon knowledge with 5 fresh daily trivia questions covering types, regions, categories, signature moves, and Pokédex stats.',
          breadcrumbs: [homeCrumb, { name: 'Pokémon Trivia', path: ROUTE_PATHS['trivia-pokemon'] }],
          articleHeadline: 'How Daily Pokémon Trivia Works',
        };
  }

  if (route === 'preguntas-pokemon') {
    return es
      ? {
          title: 'Preguntas de Pokémon con Respuestas | Generaciones 1–9',
          description:
            'Repasa 12 preguntas verificadas de Pokémon sobre regiones, tipos, récords de la Pokédex y generaciones 1 a 9 con explicación clara.',
          breadcrumbs: [homeCrumb, { name: 'Preguntas Pokémon', path: ROUTE_PATHS['preguntas-pokemon'] }],
          articleHeadline: 'Preguntas de Pokémon con Respuestas Verificadas',
        }
      : {
          title: 'Pokémon Questions & Answers | Verified Gen 1–9 Facts',
          description:
            'Review 12 verified Pokémon questions and answers covering regions, types, Pokédex records, and Generations 1 through 9.',
          breadcrumbs: [homeCrumb, { name: 'Pokémon Questions', path: ROUTE_PATHS['preguntas-pokemon'] }],
          articleHeadline: 'Verified Pokémon Questions & Answers',
        };
  }

  if (route === 'guias-pokemon') {
    return es
      ? {
          title: 'Guías Pokémon | Siluetas, Generaciones y Estrategia',
          description:
            'Lee guías prácticas para acertar siluetas, repasar las 9 generaciones desde Kanto a Paldea y resolver el quiz diario en menos intentos.',
          breadcrumbs: [homeCrumb, { name: 'Guías Pokémon', path: ROUTE_PATHS['guias-pokemon'] }],
          articleHeadline: 'Guías para Dominar el Quiz Pokémon Diario',
        }
      : {
          title: 'Pokémon Quiz Guides | Silhouettes, Gens & Strategy',
          description:
            'Read practical guides on silhouette recognition, all 9 generations from Kanto to Paldea, and faster Classic deduction strategies.',
          breadcrumbs: [homeCrumb, { name: 'Guides', path: ROUTE_PATHS['guias-pokemon'] }],
          articleHeadline: 'Guides for Mastering the Daily Pokémon Quiz',
        };
  }

  if (route.startsWith('gen-')) {
    const gen = Number(route.replace('gen-', ''));
    const ed = GENERATION_EDITOR_DATA.find((e) => e.gen === gen)!;
    const stats = computeGenerationStats(gen);
    return es
      ? {
          title: `Generación ${gen} Pokémon (${ed.regionEs}) | Quiz y Datos`,
          description: `Explora los ${stats.count} Pokémon de la generación ${gen} (${ed.regionEs}, ${ed.year}): tipos más comunes, récords y acceso directo al modo Práctica.`,
          breadcrumbs: [
            homeCrumb,
            { name: `Generación ${gen} (${ed.regionEs})`, path: ROUTE_PATHS[route] },
          ],
          articleHeadline: `Guía y Quiz de la Generación ${gen}: ${ed.regionEs}`,
        }
      : {
          title: `Pokémon Generation ${gen} (${ed.regionEn}) | Quiz & Stats`,
          description: `Explore all ${stats.count} Pokémon in Generation ${gen} (${ed.regionEn}, ${ed.year}): top types, size records, and one-click Practice mode.`,
          breadcrumbs: [
            homeCrumb,
            { name: `Gen ${gen} (${ed.regionEn})`, path: ROUTE_PATHS[route] },
          ],
          articleHeadline: `Generation ${gen} Pokémon Guide: ${ed.regionEn}`,
        };
  }

  if (route === 'sobre') {
    return es
      ? {
          title: 'Sobre POKEDAY (PokéDiario) | Proyecto Independiente',
          description:
            'Conoce el origen de POKEDAY (PokéDiario), cómo se gestionan los datos de las 9 generaciones y nuestro compromiso como proyecto fan independiente.',
          breadcrumbs: [homeCrumb, { name: 'Sobre el proyecto', path: ROUTE_PATHS.sobre }],
        }
      : {
          title: 'About POKEDAY | Independent Fan Project',
          description:
            'Learn how POKEDAY organizes all 9 Pokémon generations, keeps gameplay free with no sign-up, and operates as an independent fan project.',
          breadcrumbs: [homeCrumb, { name: 'About', path: ROUTE_PATHS.sobre }],
        };
  }

  if (route === 'contacto') {
    return es
      ? {
          title: 'Contacto | POKEDAY (PokéDiario)',
          description:
            'Canal de contacto oficial para consultas, sugerencias o corrección de datos en POKEDAY (PokéDiario).',
          breadcrumbs: [homeCrumb, { name: 'Contacto', path: ROUTE_PATHS.contacto }],
        }
      : {
          title: 'Contact | POKEDAY',
          description:
            'Official contact information for feedback, suggestions, or data corrections on POKEDAY.',
          breadcrumbs: [homeCrumb, { name: 'Contact', path: ROUTE_PATHS.contacto }],
        };
  }

  // privacidad
  return es
    ? {
        title: 'Política de Privacidad y Cookies | POKEDAY',
        description:
          'Información transparente sobre almacenamiento local, preferencias de idioma, publicidad (Adsterra) y analítica opcional con consentimiento.',
        breadcrumbs: [homeCrumb, { name: 'Privacidad', path: ROUTE_PATHS.privacidad }],
      }
    : {
        title: 'Privacy Policy & Cookies | POKEDAY',
        description:
          'Transparent details on localStorage progress, language preferences, advertising (Adsterra), and optional consent-gated analytics.',
        breadcrumbs: [homeCrumb, { name: 'Privacy', path: ROUTE_PATHS.privacidad }],
      };
}

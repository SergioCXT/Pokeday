import { Locale } from './types';

export interface Translations {
  metaTitle: string;
  metaDescription: string;
  nav: {
    classic: string;
    silhouette: string;
    wordle: string;
    trivia: string;
    stats: string;
    howToPlay: string;
  };
  common: {
    daily: string;
    practice: string;
    all: string;
    none: string;
    spriteRetro: string;
    spriteHd: string;
    audio: string;
    mute: string;
    tryBtn: string;
    finishedPlaceholder: string;
    share: string;
    copy: string;
    copied: string;
    copyFailed: string;
    resetIn: string;
    attempts: string;
    attempt: string;
    attemptPlural: string;
    day: string;
    days: string;
    today: string;
    pokemon: string;
    close: string;
    gotIt: string;
    next: string;
    other: string;
    genPrefix: string;
    noMatches: string;
    filterLabel: string;
    profile: string;
    loadingAlt: string;
    privacy: string;
    language: string;
    lightMode: string;
    darkMode: string;
  };
  classic: {
    modePracticeTag: string;
    challengeTag: string;
    titlePractice: string;
    titleDaily: string;
    subtitle: string;
    searchPlaceholder: string;
    hintHabitat: string;
    hintCategory: string;
    hintEntry: string;
    hintLocked: string;
    hintsOptional: string;
    unlocksIn: string;
    startsWith: string;
    wonBanner: string;
    lostBanner: string;
    playAnother: string;
    goToSilhouette: string;
    emptyTitle: string;
    emptyBody: string;
    colPokemon: string;
    colType1: string;
    colType2: string;
    colGen: string;
    colColor: string;
    colStage: string;
    colHeight: string;
    colWeight: string;
    shareHeader: string;
    pokemonLabel: string;
  };
  silhouette: {
    title: string;
    searchPlaceholder: string;
    nextIn: string;
    wonBanner: string;
    lostBanner: string;
    goToTrivia: string;
    cluesHeading: string;
    clueColor: string;
    clueRegion: string;
    clueTypes: string;
    clueMeasures: string;
    clueEntry: string;
    attemptsHeading: string;
    unlockAttempt: string;
    scanComplete: string;
    zoomLabel: string;
    showFull: string;
    enableZoom: string;
    shareHeader: string;
  };
  wordle: {
    title: string;
    subtitle: string;
    modeLabel: string;
    incompleteWord: string;
    lettersCount: (count: number) => string;
    realPokemonTag: string;
    hintRegion: string;
    hintTypes: string;
    hintClue: string;
    wonBanner: string;
    lostBanner: string;
    playAnother: string;
    goToTrivia: string;
    enterKey: string;
    deleteKey: string;
  };
  trivia: {
    title: string;
    answeredCount: string;
    finalScore: string;
    perfectMsg: string;
    goodMsg: string;
    keepGoingMsg: string;
    viewStats: string;
    viewSummary: string;
    correct: string;
    incorrect: string;
    questionOf: string;
    shareHeader: string;
    categories: {
      Tipos: string;
      Pokédex: string;
      Generación: string;
      Evolución: string;
      Movimientos: string;
      Medidas: string;
    };
    promptClue: (clue: string) => string;
    explClue: (name: string, idStr: string, category: string, region: string, gen: number) => string;
    promptWeakness: (name: string, types: string) => string;
    explWeakness: (attackType: string, mult: number, name: string, types: string) => string;
    promptRegion: (name: string, idStr: string) => string;
    explRegion: (name: string, region: string, gen: number) => string;
    promptCategory: (name: string) => string;
    explCategory: (name: string, category: string) => string;
    promptTallest: string;
    promptHeaviest: string;
    explTallest: (name: string, val: string, summary: string) => string;
    explHeaviest: (name: string, val: string, summary: string) => string;
  };
  stats: {
    kicker: string;
    title: string;
    copyToday: string;
    summaryCopied: string;
    currentStreak: string;
    bestStreak: string;
    classicWins: string;
    triviaAccuracy: string;
    distTitle: string;
    distSubtitle: string;
    pokedexTitle: string;
    historyTitle: string;
    historySubtitle: string;
    colDate: string;
    colClassic: string;
    colSilhouette: string;
    colWordle: string;
    colTrivia: string;
  };
  help: {
    title: string;
    introBefore: string;
    introBold: string;
    introAfter: string;
    classicTitle: string;
    classicBody: string;
    legendExact: string;
    legendPartial: string;
    legendHigher: string;
    legendLower: string;
    silhouetteTitle: string;
    silhouetteBody: string;
    wordleTitle: string;
    wordleBody: string;
    triviaTitle: string;
    triviaBody: string;
  };
  ads: {
    label: string;
    pending: string;
    footerSlot: string;
    resultSlot: string;
    missingSlot: (envName: string, clientId: string) => string;
    needsConsent: string;
    needsClient: string;
    consentText: string;
    essentialOnly: string;
    accept: string;
    prefsSaved: string;
    adsDisabled: string;
  };
  footer: {
    disclaimer: string;
  };
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  en: {
    metaTitle: 'POKEDLE — Daily Pokémon Quiz (Gen 1–9)',
    metaDescription: 'Retro daily Pokémon quiz with all 1,025 Pokémon across 9 generations: Classic, Silhouette, and Daily Trivia.',
    nav: {
      classic: 'Classic',
      silhouette: 'Silhouette',
      wordle: 'Wordle',
      trivia: 'Trivia',
      stats: 'Stats',
      howToPlay: 'How to play',
    },
    common: {
      daily: 'Daily',
      practice: 'Practice',
      all: 'All',
      none: 'None',
      spriteRetro: 'Sprite: Retro',
      spriteHd: 'Sprite: HD',
      audio: 'Audio',
      mute: 'Mute',
      tryBtn: 'Guess',
      finishedPlaceholder: 'Challenge finished',
      share: 'Share',
      copy: 'Copy',
      copied: 'Result copied to clipboard',
      copyFailed: 'Could not copy automatically',
      resetIn: 'Reset',
      attempts: 'attempts',
      attempt: 'attempt',
      attemptPlural: 'attempts',
      day: 'day',
      days: 'days',
      today: 'TODAY',
      pokemon: 'Pokémon',
      close: 'Close',
      gotIt: 'Got it',
      next: 'Next',
      other: 'Another',
      genPrefix: 'GEN',
      noMatches: 'No available matches for',
      filterLabel: 'FILTER',
      profile: 'PROFILE',
      loadingAlt: 'Pokémon',
      privacy: 'Privacy',
      language: 'Language',
      lightMode: 'Switch to light mode',
      darkMode: 'Switch to dark mode',
    },
    classic: {
      modePracticeTag: 'PRACTICE',
      challengeTag: 'DAILY',
      titlePractice: 'Classic Practice',
      titleDaily: 'Guess the Pokémon',
      subtitle: 'All 9 generations from Kanto (#0001) to Paldea (#1025). Compare types, generation, color, stage, height, and weight.',
      searchPlaceholder: 'Search all 1,025 Pokémon (name or Dex #)...',
      hintHabitat: 'Habitat & region',
      hintCategory: 'Pokédex category',
      hintEntry: 'Pokédex entry',
      hintLocked: 'Locked. Make more guesses to unlock.',
      hintsOptional: 'Hints',
      unlocksIn: 'in',
      startsWith: 'Starts with',
      wonBanner: 'CAUGHT IN',
      lostBanner: 'OUT OF ATTEMPTS',
      playAnother: 'Play another',
      goToSilhouette: 'Go to Silhouette',
      emptyTitle: 'No guesses yet',
      emptyBody: 'Start with any Pokémon from the 9 generations — like Charizard, Lucario, Dragapult, or Gholdengo — to narrow down the clues.',
      colPokemon: 'POKÉMON',
      colType1: 'TYPE 1',
      colType2: 'TYPE 2',
      colGen: 'GEN',
      colColor: 'COLOR',
      colStage: 'STAGE',
      colHeight: 'HEIGHT',
      colWeight: 'WEIGHT',
      shareHeader: 'POKEDLE',
      pokemonLabel: 'Pokémon',
    },
    silhouette: {
      title: "Who's That Pokémon?",
      searchPlaceholder: 'Guess which Pokémon is hidden...',
      nextIn: 'Next challenge in',
      wonBanner: 'Caught in',
      lostBanner: 'It was',
      goToTrivia: 'Go to Trivia',
      cluesHeading: 'SCANNER CLUES',
      clueColor: 'Main color',
      clueRegion: 'Region & generation',
      clueTypes: 'Types',
      clueMeasures: 'Size & category',
      clueEntry: 'Pokédex entry',
      attemptsHeading: 'ATTEMPTS',
      unlockAttempt: 'TRY',
      scanComplete: 'SCAN COMPLETE',
      zoomLabel: 'ZOOM',
      showFull: 'Full silhouette',
      enableZoom: 'Enable zoom',
      shareHeader: 'POKEDLE',
    },
    wordle: {
      title: 'PokéWordle',
      subtitle: 'Guess the hidden Pokémon name letter by letter in 6 attempts.',
      modeLabel: 'WORDLE',
      incompleteWord: 'Enter all letters first',
      lettersCount: (count) => `${count} letters`,
      realPokemonTag: 'Valid Pokémon',
      hintRegion: 'Region & gen',
      hintTypes: 'Types',
      hintClue: 'Pokédex clue',
      wonBanner: 'SOLVED IN',
      lostBanner: 'THE POKÉMON WAS',
      playAnother: 'Play another',
      goToTrivia: 'Go to Trivia',
      enterKey: 'ENTER',
      deleteKey: 'Delete',
    },
    trivia: {
      title: 'Daily Trivia',
      answeredCount: 'answered',
      finalScore: 'FINAL SCORE',
      perfectMsg: 'Perfect score! You know all 1,025 Pokémon across the 9 generations.',
      goodMsg: 'Great run on today’s trivia. Review the answers below or come back tomorrow.',
      keepGoingMsg: 'Solid warm-up. Check the explanations below to climb higher tomorrow.',
      viewStats: 'Stats',
      viewSummary: 'View summary',
      correct: 'CORRECT ANSWER',
      incorrect: 'INCORRECT ANSWER',
      questionOf: 'QUESTION',
      shareHeader: 'POKEDLE',
      categories: {
        Tipos: 'Types',
        Pokédex: 'Pokédex',
        Generación: 'Generation',
        Evolución: 'Evolution',
        Movimientos: 'Moves',
        Medidas: 'Size',
      },
      promptClue: (clue) => `Which Pokémon matches this Pokédex clue? “${clue}”`,
      explClue: (name, idStr, category, region, gen) =>
        `${name} (#${idStr}) is the ${category} Pokémon, introduced in ${region} (Gen ${gen}).`,
      promptWeakness: (name, types) => `Which of these types is super effective against ${name} (${types})?`,
      explWeakness: (attackType, mult, name, types) =>
        `${attackType}-type attacks deal ×${mult} damage to ${name} due to its ${types} typing.`,
      promptRegion: (name, idStr) => `Which region did ${name} (#${idStr}) debut in?`,
      explRegion: (name, region, gen) => `${name} debuted in the ${region} region (Generation ${gen}).`,
      promptCategory: (name) => `In the Pokédex, what is ${name}'s official category?`,
      explCategory: (name, category) => `${name} is classified as the “${category}” Pokémon in the National Dex.`,
      promptTallest: 'According to the Pokédex, which of these four Pokémon is the tallest?',
      promptHeaviest: 'According to the Pokédex, which of these four Pokémon is the heaviest?',
      explTallest: (name, val, summary) => `${name} stands ${val} tall (${summary}).`,
      explHeaviest: (name, val, summary) => `${name} weighs ${val} (${summary}).`,
    },
    stats: {
      kicker: 'DATABASE: 1,025 POKÉMON · SAVED LOCALLY',
      title: 'Stats',
      copyToday: 'Copy today',
      summaryCopied: 'Daily summary copied',
      currentStreak: 'Current streak',
      bestStreak: 'Best streak',
      classicWins: 'Classic wins',
      triviaAccuracy: 'Trivia accuracy',
      distTitle: 'Classic guesses',
      distSubtitle: 'Wins grouped by number of attempts.',
      pokedexTitle: 'Full Pokédex (Gen 1–9)',
      historyTitle: 'Last 14 days',
      historySubtitle: 'Daily challenges completed in this browser.',
      colDate: 'DATE',
      colClassic: 'CLASSIC',
      colSilhouette: 'SILHOUETTE',
      colWordle: 'WORDLE',
      colTrivia: 'TRIVIA',
    },
    help: {
      title: 'Manual · How to play',
      introBefore: 'POKEDLE includes all ',
      introBold: '1,025 official Pokémon',
      introAfter: ' across 9 generations (Kanto to Paldea). Four daily challenges reset every midnight.',
      classicTitle: '01. Classic (8 attempts)',
      classicBody: 'Enter a Pokémon name or Pokédex number to compare its traits against today’s target:',
      legendExact: 'Exact match',
      legendPartial: 'Swapped type',
      legendHigher: 'Target is higher',
      legendLower: 'Target is lower',
      silhouetteTitle: '02. Silhouette (6 attempts)',
      silhouetteBody: 'Identify the hidden sprite on the LCD screen. Each wrong guess zooms out and unlocks a new Pokédex clue.',
      wordleTitle: '03. Wordle (6 attempts)',
      wordleBody: 'Guess the Pokémon’s name letter by letter (4–9 letters, no accents). Green = exact spot, amber = wrong spot, gray = not in the name.',
      triviaTitle: '04. Daily Trivia (5 questions)',
      triviaBody: 'Daily questions generated from real type matchups, regions, categories, heights, weights, and Pokédex entries.',
    },
    ads: {
      label: 'ADVERTISEMENT',
      pending: 'AdSense · pending setup',
      footerSlot: 'Discreet horizontal banner (728×90 / responsive)',
      resultSlot: 'Post-round ad slot (responsive)',
      missingSlot: (envName, clientId) =>
        `Account linked (${clientId}). Add ${envName} to activate this manual ad unit.`,
      needsConsent: 'Enabled once advertising cookies are accepted.',
      needsClient: 'Add VITE_ADSENSE_CLIENT_ID and slot IDs in your environment.',
      consentText:
        'We use non-intrusive advertising (Adsterra) to keep POKEDLE free. You can accept or use essential cookies only.',
      essentialOnly: 'Essential only',
      accept: 'Accept',
      prefsSaved: 'Preferences saved',
      adsDisabled: 'Ads disabled in this browser',
    },
    footer: {
      disclaimer:
        'POKEDLE · Retro Edition · 1,025 Pokémon (Gen 1–9). Unofficial fan project; Pokémon is a trademark of Nintendo, Game Freak, and Creatures Inc.',
    },
  },

  es: {
    metaTitle: 'POKEDLE — Quiz diario de Pokémon (Gen 1–9)',
    metaDescription: 'Quiz diario retro de Pokémon con los 1.025 Pokémon de las 9 generaciones: Clásico, Silueta y Trivia diaria.',
    nav: {
      classic: 'Clásico',
      silhouette: 'Silueta',
      wordle: 'Wordle',
      trivia: 'Trivia',
      stats: 'Estadísticas',
      howToPlay: 'Cómo jugar',
    },
    common: {
      daily: 'Diario',
      practice: 'Práctica',
      all: 'Todas',
      none: 'Ninguno',
      spriteRetro: 'Sprite: Retro',
      spriteHd: 'Sprite: HD',
      audio: 'Audio',
      mute: 'Mute',
      tryBtn: 'Probar',
      finishedPlaceholder: 'Reto finalizado',
      share: 'Compartir',
      copy: 'Copiar',
      copied: 'Resultado copiado al portapapeles',
      copyFailed: 'No se pudo copiar automáticamente',
      resetIn: 'Reset',
      attempts: 'intentos',
      attempt: 'intento',
      attemptPlural: 'intentos',
      day: 'día',
      days: 'días',
      today: 'HOY',
      pokemon: 'Pokémon',
      close: 'Cerrar',
      gotIt: 'Entendido',
      next: 'Siguiente',
      other: 'Otro',
      genPrefix: 'GEN',
      noMatches: 'Sin coincidencias para',
      filterLabel: 'FILTRO',
      profile: 'PERFIL',
      loadingAlt: 'Pokémon',
      privacy: 'Privacidad',
      language: 'Idioma',
      lightMode: 'Cambiar a modo claro',
      darkMode: 'Cambiar a modo oscuro',
    },
    classic: {
      modePracticeTag: 'PRÁCTICA',
      challengeTag: 'RETO',
      titlePractice: 'Práctica Clásica',
      titleDaily: 'Adivina el Pokémon',
      subtitle: 'Las 9 generaciones completas, de Kanto (#0001) a Paldea (#1025). Compara tipos, generación, color, etapa, altura y peso.',
      searchPlaceholder: 'Buscar entre los 1.025 Pokémon (o n.º de Pokédex)...',
      hintHabitat: 'Hábitat y región',
      hintCategory: 'Categoría Pokédex',
      hintEntry: 'Entrada Pokédex',
      hintLocked: 'Bloqueado. Realiza más intentos.',
      hintsOptional: 'Pistas',
      unlocksIn: 'en',
      startsWith: 'Empieza por',
      wonBanner: 'CAPTURADO EN',
      lostBanner: 'SIN INTENTOS RESTANTES',
      playAnother: 'Jugar otro',
      goToSilhouette: 'Ir a Silueta',
      emptyTitle: 'Registro de intentos vacío',
      emptyBody: 'Escribe cualquier Pokémon de las 9 generaciones — por ejemplo Charizard, Lucario, Dragapult o Gholdengo — para empezar a descartar.',
      colPokemon: 'POKÉMON',
      colType1: 'TIPO 1',
      colType2: 'TIPO 2',
      colGen: 'GEN',
      colColor: 'COLOR',
      colStage: 'ETAPA',
      colHeight: 'ALTURA',
      colWeight: 'PESO',
      shareHeader: 'POKEDLE',
      pokemonLabel: 'Pokémon',
    },
    silhouette: {
      title: '¿Quién es este Pokémon?',
      searchPlaceholder: 'Adivina qué Pokémon se oculta...',
      nextIn: 'Siguiente reto en',
      wonBanner: 'Acertado en',
      lostBanner: 'Era',
      goToTrivia: 'Ir a Trivia',
      cluesHeading: 'PISTAS DEL ESCÁNER',
      clueColor: 'Color principal',
      clueRegion: 'Región y generación',
      clueTypes: 'Tipos',
      clueMeasures: 'Medidas y categoría',
      clueEntry: 'Pista Pokédex',
      attemptsHeading: 'INTENTOS',
      unlockAttempt: 'INT.',
      scanComplete: 'ESCANEO COMPLETO',
      zoomLabel: 'ZOOM',
      showFull: 'Silueta completa',
      enableZoom: 'Activar zoom',
      shareHeader: 'POKEDLE',
    },
    wordle: {
      title: 'PokéWordle',
      subtitle: 'Adivina el nombre del Pokémon letra a letra en 6 intentos.',
      modeLabel: 'WORDLE',
      incompleteWord: 'Completa todas las letras',
      lettersCount: (count) => `${count} letras`,
      realPokemonTag: 'Pokémon real',
      hintRegion: 'Región y gen.',
      hintTypes: 'Tipos',
      hintClue: 'Pista Pokédex',
      wonBanner: 'ADIVINADO EN',
      lostBanner: 'EL POKÉMON ERA',
      playAnother: 'Jugar otro',
      goToTrivia: 'Ir a Trivia',
      enterKey: 'ENTRAR',
      deleteKey: 'Borrar',
    },
    trivia: {
      title: 'Trivia diaria',
      answeredCount: 'respondidas',
      finalScore: 'PUNTUACIÓN FINAL',
      perfectMsg: 'Pleno absoluto. Dominas los 1.025 Pokémon de las 9 generaciones.',
      goodMsg: 'Gran partida en la trivia de hoy. Revisa las respuestas o vuelve mañana.',
      keepGoingMsg: 'Buen entrenamiento. Consulta cada ficha abajo para sumar aciertos mañana.',
      viewStats: 'Estadísticas',
      viewSummary: 'Ver resumen',
      correct: 'RESPUESTA CORRECTA',
      incorrect: 'RESPUESTA INCORRECTA',
      questionOf: 'PREGUNTA',
      shareHeader: 'POKEDLE',
      categories: {
        Tipos: 'Tipos',
        Pokédex: 'Pokédex',
        Generación: 'Generación',
        Evolución: 'Evolución',
        Movimientos: 'Movimientos',
        Medidas: 'Medidas',
      },
      promptClue: (clue) => `¿Qué Pokémon encaja con esta pista? «${clue}»`,
      explClue: (name, idStr, category, region, gen) =>
        `${name} (#${idStr}) es el Pokémon ${category}, introducido en ${region} (Gen ${gen}).`,
      promptWeakness: (name, types) => `¿Cuál de estos tipos es supereficaz contra ${name} (${types})?`,
      explWeakness: (attackType, mult, name, types) =>
        `Los ataques de tipo ${attackType} causan daño ×${mult} contra ${name} por su tipo ${types}.`,
      promptRegion: (name, idStr) => `¿En qué región debutó ${name} (#${idStr})?`,
      explRegion: (name, region, gen) => `${name} debutó en la región de ${region} (Generación ${gen}).`,
      promptCategory: (name) => `En la Pokédex, ¿cuál es la categoría oficial de ${name}?`,
      explCategory: (name, category) => `${name} está clasificado como el Pokémon «${category}» en la Pokédex nacional.`,
      promptTallest: 'Según la Pokédex, ¿cuál de estos cuatro Pokémon es el más alto?',
      promptHeaviest: 'Según la Pokédex, ¿cuál de estos cuatro Pokémon es el más pesado?',
      explTallest: (name, val, summary) => `${name} mide ${val} (${summary}).`,
      explHeaviest: (name, val, summary) => `${name} pesa ${val} (${summary}).`,
    },
    stats: {
      kicker: 'BASE DE DATOS: 1.025 POKÉMON · GUARDADO LOCAL',
      title: 'Estadísticas',
      copyToday: 'Copiar hoy',
      summaryCopied: 'Resumen diario copiado',
      currentStreak: 'Racha actual',
      bestStreak: 'Mejor racha',
      classicWins: 'Victorias Clásico',
      triviaAccuracy: 'Precisión Trivia',
      distTitle: 'Intentos en Clásico',
      distSubtitle: 'Victorias agrupadas por número de intentos.',
      pokedexTitle: 'Pokédex completa (Gen 1–9)',
      historyTitle: 'Últimos 14 días',
      historySubtitle: 'Registro de retos diarios completados.',
      colDate: 'FECHA',
      colClassic: 'CLÁSICO',
      colSilhouette: 'SILUETA',
      colWordle: 'WORDLE',
      colTrivia: 'TRIVIA',
    },
    help: {
      title: 'Manual · Cómo jugar',
      introBefore: 'POKEDLE incluye los ',
      introBold: '1.025 Pokémon oficiales',
      introAfter: ' de las 9 generaciones (Kanto a Paldea). Cada medianoche se renuevan cuatro retos diarios.',
      classicTitle: '01. Clásico (8 intentos)',
      classicBody: 'Escribe el nombre o número de Pokédex de cualquier Pokémon para comparar sus datos con el objetivo:',
      legendExact: 'Coincide exacto',
      legendPartial: 'Tipo cruzado',
      legendHigher: 'Objetivo mayor',
      legendLower: 'Objetivo menor',
      silhouetteTitle: '02. Silueta (6 intentos)',
      silhouetteBody: 'Identifica el sprite misterioso en la pantalla LCD. Cada fallo aleja el zoom y libera una nueva pista de la Pokédex.',
      wordleTitle: '03. Wordle (6 intentos)',
      wordleBody: 'Adivina el nombre del Pokémon letra a letra (4–9 letras, sin tildes). Verde = sitio exacto, ámbar = está en otra posición, gris = no aparece.',
      triviaTitle: '04. Trivia diaria (5 preguntas)',
      triviaBody: 'Preguntas generadas a diario sobre debilidades de tipo, regiones, categorías, medidas y descripciones oficiales.',
    },
    ads: {
      label: 'PUBLICIDAD',
      pending: 'AdSense · pendiente de activar',
      footerSlot: 'Banner horizontal discreto (728×90 / adaptable)',
      resultSlot: 'Bloque post-partida (adaptable)',
      missingSlot: (envName, clientId) =>
        `Cuenta vinculada (${clientId}). Añade ${envName} si usas bloques manuales.`,
      needsConsent: 'Se activará al aceptar las cookies de publicidad.',
      needsClient: 'Añade VITE_ADSENSE_CLIENT_ID y los IDs de bloque en tu entorno.',
      consentText:
        'Usamos publicidad no intrusiva (Adsterra) para mantener POKEDLE gratuito. Puedes aceptar o usar solo cookies esenciales.',
      essentialOnly: 'Solo esenciales',
      accept: 'Aceptar',
      prefsSaved: 'Preferencias guardadas',
      adsDisabled: 'Publicidad desactivada en este navegador',
    },
    footer: {
      disclaimer:
        'POKEDLE · Edición Retro · 1.025 Pokémon (Gen 1–9). Proyecto no oficial de fans; Pokémon es marca de Nintendo, Game Freak y Creatures Inc.',
    },
  },

  fr: {
    metaTitle: 'POKEDLE — Quiz Pokémon quotidien (Gén. 1–9)',
    metaDescription: 'Quiz Pokémon rétro quotidien avec les 1 025 Pokémon des 9 générations : Classique, Silhouette et Trivia.',
    nav: {
      classic: 'Classique',
      silhouette: 'Silhouette',
      wordle: 'Wordle',
      trivia: 'Trivia',
      stats: 'Stats',
      howToPlay: 'Règles',
    },
    common: {
      daily: 'Jour',
      practice: 'Libre',
      all: 'Toutes',
      none: 'Aucun',
      spriteRetro: 'Sprite : Rétro',
      spriteHd: 'Sprite : HD',
      audio: 'Audio',
      mute: 'Muet',
      tryBtn: 'Valider',
      finishedPlaceholder: 'Défi terminé',
      share: 'Partager',
      copy: 'Copier',
      copied: 'Résultat copié dans le presse-papiers',
      copyFailed: 'Impossible de copier automatiquement',
      resetIn: 'Reset',
      attempts: 'essais',
      attempt: 'essai',
      attemptPlural: 'essais',
      day: 'jour',
      days: 'jours',
      today: "AUJ.",
      pokemon: 'Pokémon',
      close: 'Fermer',
      gotIt: 'Compris',
      next: 'Suivant',
      other: 'Autre',
      genPrefix: 'GÉN.',
      noMatches: 'Aucun résultat pour',
      filterLabel: 'FILTRE',
      profile: 'PROFIL',
      loadingAlt: 'Pokémon',
      privacy: 'Confidentialité',
      language: 'Langue',
      lightMode: 'Passer en mode clair',
      darkMode: 'Passer en mode sombre',
    },
    classic: {
      modePracticeTag: 'ENTRAÎNEMENT',
      challengeTag: 'DÉFI',
      titlePractice: 'Entraînement Classique',
      titleDaily: 'Devine le Pokémon',
      subtitle: 'Les 9 générations complètes, de Kanto (#0001) à Paldea (#1025). Comparez types, génération, couleur, stade, taille et poids.',
      searchPlaceholder: 'Rechercher parmi les 1 025 Pokémon (nom ou n°)...',
      hintHabitat: 'Habitat et région',
      hintCategory: 'Catégorie Pokédex',
      hintEntry: 'Description Pokédex',
      hintLocked: 'Verrouillé. Faites encore quelques essais.',
      hintsOptional: 'Indices',
      unlocksIn: 'dans',
      startsWith: 'Commence par',
      wonBanner: 'CAPTURÉ EN',
      lostBanner: 'PLUS D’ESSAIS',
      playAnother: 'Rejouer',
      goToSilhouette: 'Aller à Silhouette',
      emptyTitle: 'Aucun essai pour l’instant',
      emptyBody: 'Commencez par un Pokémon connu — Dracaufeu, Lucario, Lanssorien ou Gromago — pour affiner vos indices.',
      colPokemon: 'POKÉMON',
      colType1: 'TYPE 1',
      colType2: 'TYPE 2',
      colGen: 'GÉN.',
      colColor: 'COULEUR',
      colStage: 'STADE',
      colHeight: 'TAILLE',
      colWeight: 'POIDS',
      shareHeader: 'POKEDLE',
      pokemonLabel: 'Pokémon',
    },
    silhouette: {
      title: 'Quel est ce Pokémon ?',
      searchPlaceholder: 'Devinez le Pokémon caché...',
      nextIn: 'Prochain défi dans',
      wonBanner: 'Trouvé en',
      lostBanner: "C'était",
      goToTrivia: 'Aller au Trivia',
      cluesHeading: 'INDICES DU SCANNER',
      clueColor: 'Couleur principale',
      clueRegion: 'Région et génération',
      clueTypes: 'Types',
      clueMeasures: 'Mesures et catégorie',
      clueEntry: 'Indice Pokédex',
      attemptsHeading: 'ESSAIS',
      unlockAttempt: 'ESSAI',
      scanComplete: 'SCAN TERMINÉ',
      zoomLabel: 'ZOOM',
      showFull: 'Silhouette entière',
      enableZoom: 'Activer le zoom',
      shareHeader: 'POKEDLE',
    },
    wordle: {
      title: 'PokéWordle',
      subtitle: 'Devinez le nom du Pokémon lettre par lettre en 6 essais.',
      modeLabel: 'WORDLE',
      incompleteWord: 'Complétez toutes les lettres',
      lettersCount: (count) => `${count} lettres`,
      realPokemonTag: 'Pokémon valide',
      hintRegion: 'Région et gén.',
      hintTypes: 'Types',
      hintClue: 'Indice Pokédex',
      wonBanner: 'TROUVÉ EN',
      lostBanner: 'LE POKÉMON ÉTAIT',
      playAnother: 'Rejouer',
      goToTrivia: 'Aller au Trivia',
      enterKey: 'ENTRÉE',
      deleteKey: 'Effacer',
    },
    trivia: {
      title: 'Trivia du jour',
      answeredCount: 'répondues',
      finalScore: 'SCORE FINAL',
      perfectMsg: 'Score parfait ! Vous maîtrisez les 1 025 Pokémon des 9 générations.',
      goodMsg: 'Belle partie aujourd’hui. Consultez les explications ou revenez demain.',
      keepGoingMsg: 'Bon entraînement. Regardez les réponses ci-dessous pour progresser.',
      viewStats: 'Stats',
      viewSummary: 'Voir le bilan',
      correct: 'BONNE RÉPONSE',
      incorrect: 'MAUVAISE RÉPONSE',
      questionOf: 'QUESTION',
      shareHeader: 'POKEDLE',
      categories: {
        Tipos: 'Types',
        Pokédex: 'Pokédex',
        Generación: 'Génération',
        Evolución: 'Évolution',
        Movimientos: 'Capacités',
        Medidas: 'Taille',
      },
      promptClue: (clue) => `Quel Pokémon correspond à cet indice ? « ${clue} »`,
      explClue: (name, idStr, category, region, gen) =>
        `${name} (#${idStr}) est le Pokémon ${category}, introduit à ${region} (Gén. ${gen}).`,
      promptWeakness: (name, types) => `Lequel de ces types est super efficace contre ${name} (${types}) ?`,
      explWeakness: (attackType, mult, name, types) =>
        `Les attaques de type ${attackType} infligent ×${mult} dégâts à ${name} (${types}).`,
      promptRegion: (name, idStr) => `Dans quelle région ${name} (#${idStr}) est-il apparu ?`,
      explRegion: (name, region, gen) => `${name} est apparu dans la région de ${region} (Génération ${gen}).`,
      promptCategory: (name) => `Dans le Pokédex, quelle est la catégorie officielle de ${name} ?`,
      explCategory: (name, category) => `${name} est classé comme le Pokémon « ${category} ».`,
      promptTallest: 'Selon le Pokédex, lequel de ces quatre Pokémon est le plus grand ?',
      promptHeaviest: 'Selon le Pokédex, lequel de ces quatre Pokémon est le plus lourd ?',
      explTallest: (name, val, summary) => `${name} mesure ${val} (${summary}).`,
      explHeaviest: (name, val, summary) => `${name} pèse ${val} (${summary}).`,
    },
    stats: {
      kicker: 'BASE : 1 025 POKÉMON · SAUVEGARDE LOCALE',
      title: 'Statistiques',
      copyToday: 'Copier',
      summaryCopied: 'Résumé du jour copié',
      currentStreak: 'Série actuelle',
      bestStreak: 'Meilleure série',
      classicWins: 'Victoires Classique',
      triviaAccuracy: 'Précision Trivia',
      distTitle: 'Essais en Classique',
      distSubtitle: 'Victoires par nombre d’essais.',
      pokedexTitle: 'Pokédex complet (Gén. 1–9)',
      historyTitle: '14 derniers jours',
      historySubtitle: 'Défis quotidiens terminés.',
      colDate: 'DATE',
      colClassic: 'CLASSIQUE',
      colSilhouette: 'SILHOUETTE',
      colWordle: 'WORDLE',
      colTrivia: 'TRIVIA',
    },
    help: {
      title: 'Manuel · Comment jouer',
      introBefore: 'POKEDLE inclut les ',
      introBold: '1 025 Pokémon officiels',
      introAfter: ' des 9 générations (de Kanto à Paldea). Quatre défis sont renouvelés chaque nuit.',
      classicTitle: '01. Classique (8 essais)',
      classicBody: 'Entrez un Pokémon pour comparer ses caractéristiques avec la cible du jour :',
      legendExact: 'Exact',
      legendPartial: 'Type inversé',
      legendHigher: 'Plus grand',
      legendLower: 'Plus petit',
      silhouetteTitle: '02. Silhouette (6 essais)',
      silhouetteBody: 'Identifiez le sprite sur l’écran LCD. Chaque erreur dézoome et révèle un nouvel indice.',
      wordleTitle: '03. Wordle (6 essais)',
      wordleBody: 'Devinez le nom du Pokémon lettre par lettre (4–9 lettres, sans accents). Vert = bonne place, ambre = présent, gris = absent.',
      triviaTitle: '04. Trivia du jour (5 questions)',
      triviaBody: 'Questions quotidiennes sur les types, régions, catégories, tailles et entrées du Pokédex.',
    },
    ads: {
      label: 'PUBLICITÉ',
      pending: 'AdSense · en attente',
      footerSlot: 'Bannière horizontale discrète (728×90 / responsive)',
      resultSlot: 'Bloc après partie (responsive)',
      missingSlot: (envName, clientId) =>
        `Compte lié (${clientId}). Ajoutez ${envName} pour activer ce bloc.`,
      needsConsent: 'Activé après acceptation des cookies publicitaires.',
      needsClient: 'Ajoutez VITE_ADSENSE_CLIENT_ID et les IDs de bloc.',
      consentText:
        'Nous affichons des publicités discrètes (Adsterra) pour garder POKEDLE gratuit.',
      essentialOnly: 'Essentiels seuls',
      accept: 'Accepter',
      prefsSaved: 'Préférences enregistrées',
      adsDisabled: 'Publicités désactivées dans ce navigateur',
    },
    footer: {
      disclaimer:
        'POKEDLE · Édition Rétro · 1 025 Pokémon (Gén. 1–9). Projet non officiel ; Pokémon appartient à Nintendo, Game Freak et Creatures Inc.',
    },
  },

  pt: {
    metaTitle: 'POKEDLE — Quiz diário de Pokémon (Ger. 1–9)',
    metaDescription: 'Quiz diário retrô de Pokémon com todos os 1.025 Pokémon das 9 gerações: Clássico, Silhueta e Trivia.',
    nav: {
      classic: 'Clássico',
      silhouette: 'Silhueta',
      wordle: 'Wordle',
      trivia: 'Trivia',
      stats: 'Stats',
      howToPlay: 'Como jogar',
    },
    common: {
      daily: 'Diário',
      practice: 'Prática',
      all: 'Todas',
      none: 'Nenhum',
      spriteRetro: 'Sprite: Retrô',
      spriteHd: 'Sprite: HD',
      audio: 'Áudio',
      mute: 'Mudo',
      tryBtn: 'Tentar',
      finishedPlaceholder: 'Desafio concluído',
      share: 'Compartilhar',
      copy: 'Copiar',
      copied: 'Resultado copiado',
      copyFailed: 'Não foi possível copiar automaticamente',
      resetIn: 'Reset',
      attempts: 'tentativas',
      attempt: 'tentativa',
      attemptPlural: 'tentativas',
      day: 'dia',
      days: 'dias',
      today: 'HOJE',
      pokemon: 'Pokémon',
      close: 'Fechar',
      gotIt: 'Entendi',
      next: 'Próxima',
      other: 'Outro',
      genPrefix: 'GER',
      noMatches: 'Nenhum resultado para',
      filterLabel: 'FILTRO',
      profile: 'PERFIL',
      loadingAlt: 'Pokémon',
      privacy: 'Privacidade',
      language: 'Idioma',
      lightMode: 'Mudar para modo claro',
      darkMode: 'Mudar para modo escuro',
    },
    classic: {
      modePracticeTag: 'PRÁTICA',
      challengeTag: 'DESAFIO',
      titlePractice: 'Prática Clássica',
      titleDaily: 'Adivinhe o Pokémon',
      subtitle: 'Todas as 9 gerações, de Kanto (#0001) a Paldea (#1025). Compare tipos, geração, cor, estágio, altura e peso.',
      searchPlaceholder: 'Buscar entre 1.025 Pokémon (nome ou n.º)...',
      hintHabitat: 'Habitat e região',
      hintCategory: 'Categoria Pokédex',
      hintEntry: 'Registro Pokédex',
      hintLocked: 'Bloqueado. Faça mais tentativas.',
      hintsOptional: 'Dicas',
      unlocksIn: 'em',
      startsWith: 'Começa com',
      wonBanner: 'CAPTURADO EM',
      lostBanner: 'SEM TENTATIVAS',
      playAnother: 'Jogar outro',
      goToSilhouette: 'Ir para Silhueta',
      emptyTitle: 'Nenhuma tentativa ainda',
      emptyBody: 'Comece com qualquer Pokémon das 9 gerações — como Charizard, Lucario, Dragapult ou Gholdengo.',
      colPokemon: 'POKÉMON',
      colType1: 'TIPO 1',
      colType2: 'TIPO 2',
      colGen: 'GER',
      colColor: 'COR',
      colStage: 'ESTÁGIO',
      colHeight: 'ALTURA',
      colWeight: 'PESO',
      shareHeader: 'POKEDLE',
      pokemonLabel: 'Pokémon',
    },
    silhouette: {
      title: 'Quem é esse Pokémon?',
      searchPlaceholder: 'Adivinhe o Pokémon escondido...',
      nextIn: 'Próximo desafio em',
      wonBanner: 'Acertou em',
      lostBanner: 'Era',
      goToTrivia: 'Ir para Trivia',
      cluesHeading: 'PISTAS DO SCANNER',
      clueColor: 'Cor principal',
      clueRegion: 'Região e geração',
      clueTypes: 'Tipos',
      clueMeasures: 'Medidas e categoria',
      clueEntry: 'Pista Pokédex',
      attemptsHeading: 'TENTATIVAS',
      unlockAttempt: 'TENT.',
      scanComplete: 'SCAN COMPLETO',
      zoomLabel: 'ZOOM',
      showFull: 'Silhueta inteira',
      enableZoom: 'Ativar zoom',
      shareHeader: 'POKEDLE',
    },
    wordle: {
      title: 'PokéWordle',
      subtitle: 'Adivinhe o nome do Pokémon letra por letra em 6 tentativas.',
      modeLabel: 'WORDLE',
      incompleteWord: 'Preencha todas as letras',
      lettersCount: (count) => `${count} letras`,
      realPokemonTag: 'Pokémon real',
      hintRegion: 'Região e ger.',
      hintTypes: 'Tipos',
      hintClue: 'Pista Pokédex',
      wonBanner: 'ACERTOU EM',
      lostBanner: 'O POKÉMON ERA',
      playAnother: 'Jogar outro',
      goToTrivia: 'Ir para Trivia',
      enterKey: 'ENTRAR',
      deleteKey: 'Apagar',
    },
    trivia: {
      title: 'Trivia diária',
      answeredCount: 'respondidas',
      finalScore: 'PONTUAÇÃO FINAL',
      perfectMsg: 'Pontuação máxima! Você conhece todos os 1.025 Pokémon.',
      goodMsg: 'Ótima rodada hoje. Revise as respostas abaixo ou volte amanhã.',
      keepGoingMsg: 'Bom treino. Confira as explicações para melhorar amanhã.',
      viewStats: 'Stats',
      viewSummary: 'Ver resumo',
      correct: 'RESPOSTA CORRETA',
      incorrect: 'RESPOSTA INCORRETA',
      questionOf: 'PERGUNTA',
      shareHeader: 'POKEDLE',
      categories: {
        Tipos: 'Tipos',
        Pokédex: 'Pokédex',
        Generación: 'Geração',
        Evolución: 'Evolução',
        Movimientos: 'Golpes',
        Medidas: 'Medidas',
      },
      promptClue: (clue) => `Qual Pokémon corresponde a esta pista? “${clue}”`,
      explClue: (name, idStr, category, region, gen) =>
        `${name} (#${idStr}) é o Pokémon ${category}, apresentado em ${region} (Ger. ${gen}).`,
      promptWeakness: (name, types) => `Qual destes tipos é supereficaz contra ${name} (${types})?`,
      explWeakness: (attackType, mult, name, types) =>
        `Ataques do tipo ${attackType} causam ×${mult} de dano contra ${name} (${types}).`,
      promptRegion: (name, idStr) => `Em qual região ${name} (#${idStr}) estreou?`,
      explRegion: (name, region, gen) => `${name} estreou na região de ${region} (Geração ${gen}).`,
      promptCategory: (name) => `Na Pokédex, qual é a categoria oficial de ${name}?`,
      explCategory: (name, category) => `${name} é classificado como o Pokémon “${category}”.`,
      promptTallest: 'Segundo a Pokédex, qual destes quatro Pokémon é o mais alto?',
      promptHeaviest: 'Segundo a Pokédex, qual destes quatro Pokémon é o mais pesado?',
      explTallest: (name, val, summary) => `${name} mede ${val} (${summary}).`,
      explHeaviest: (name, val, summary) => `${name} pesa ${val} (${summary}).`,
    },
    stats: {
      kicker: 'BASE: 1.025 POKÉMON · SALVO LOCALMENTE',
      title: 'Estatísticas',
      copyToday: 'Copiar hoje',
      summaryCopied: 'Resumo diário copiado',
      currentStreak: 'Sequência atual',
      bestStreak: 'Melhor sequência',
      classicWins: 'Vitórias Clássico',
      triviaAccuracy: 'Precisão Trivia',
      distTitle: 'Tentativas no Clássico',
      distSubtitle: 'Vitórias por número de tentativas.',
      pokedexTitle: 'Pokédex completa (Ger. 1–9)',
      historyTitle: 'Últimos 14 dias',
      historySubtitle: 'Desafios diários concluídos.',
      colDate: 'DATA',
      colClassic: 'CLÁSSICO',
      colSilhouette: 'SILHUETA',
      colWordle: 'WORDLE',
      colTrivia: 'TRIVIA',
    },
    help: {
      title: 'Manual · Como jogar',
      introBefore: 'POKEDLE inclui todos os ',
      introBold: '1.025 Pokémon oficiais',
      introAfter: ' das 9 gerações (Kanto a Paldea). Quatro desafios são renovados toda meia-noite.',
      classicTitle: '01. Clássico (8 tentativas)',
      classicBody: 'Digite o nome ou número da Pokédex para comparar os atributos com o alvo:',
      legendExact: 'Igual',
      legendPartial: 'Tipo trocado',
      legendHigher: 'Alvo maior',
      legendLower: 'Alvo menor',
      silhouetteTitle: '02. Silhueta (6 tentativas)',
      silhouetteBody: 'Identifique o sprite escondido na tela LCD. Cada erro afasta o zoom e libera uma nova pista.',
      wordleTitle: '03. Wordle (6 tentativas)',
      wordleBody: 'Adivinhe o nome do Pokémon letra por letra (4–9 letras, sem acentos). Verde = posição certa, âmbar = presente, cinza = ausente.',
      triviaTitle: '04. Trivia diária (5 perguntas)',
      triviaBody: 'Perguntas diárias sobre tipos, regiões, categorias, tamanhos e registros da Pokédex.',
    },
    ads: {
      label: 'PUBLICIDADE',
      pending: 'AdSense · aguardando ativação',
      footerSlot: 'Banner horizontal discreto (728×90 / responsivo)',
      resultSlot: 'Bloco pós-partida (responsivo)',
      missingSlot: (envName, clientId) =>
        `Conta vinculada (${clientId}). Adicione ${envName} para ativar este bloco.`,
      needsConsent: 'Ativado ao aceitar os cookies de publicidade.',
      needsClient: 'Adicione VITE_ADSENSE_CLIENT_ID e os IDs de bloco.',
      consentText:
        'Usamos publicidade discreta (Adsterra) para manter o POKEDLE gratuito.',
      essentialOnly: 'Apenas essenciais',
      accept: 'Aceitar',
      prefsSaved: 'Preferências salvas',
      adsDisabled: 'Publicidade desativada neste navegador',
    },
    footer: {
      disclaimer:
        'POKEDLE · Edição Retrô · 1.025 Pokémon (Ger. 1–9). Projeto não oficial de fãs; Pokémon é marca da Nintendo, Game Freak e Creatures Inc.',
    },
  },
};

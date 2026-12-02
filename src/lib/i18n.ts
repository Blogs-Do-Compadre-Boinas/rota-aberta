export const LANGS = ['pt', 'en', 'de', 'nl', 'es'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'pt';

export const LANG_META: Record<Lang, { label: string; short: string; htmlLang: string; locale: string }> = {
  pt: { label: 'Português', short: 'PT', htmlLang: 'pt-PT', locale: 'pt-PT' },
  en: { label: 'English', short: 'EN', htmlLang: 'en', locale: 'en-GB' },
  de: { label: 'Deutsch', short: 'DE', htmlLang: 'de', locale: 'de-DE' },
  nl: { label: 'Nederlands', short: 'NL', htmlLang: 'nl', locale: 'nl-NL' },
  es: { label: 'Español', short: 'ES', htmlLang: 'es', locale: 'es-ES' },
};

export interface Strings {
  home: string;
  articles: string;
  about: string;
  tagline: string;
  latest: string;
  allArticles: string;
  readArticle: string;
  explore: string;
  minutes: string;
  published: string;
  sources: string;
  related: string;
  backToArticles: string;
  language: string;
  featured: string;
  archiveKicker: string;
  archiveTitle: string;
  archiveIntro: string;
  noPosts: string;
  translationNote: string;
  aboutKicker: string;
  aboutTitle: string;
  aboutLead: string;
  aboutBody1: string;
  aboutBody2: string;
  valuesTitle: string;
  value1Title: string;
  value1Text: string;
  value2Title: string;
  value2Text: string;
  value3Title: string;
  value3Text: string;
  heroKicker: string;
  heroTitle: string;
  heroLead: string;
  manifestoQuote: string;
  manifestoBy: string;
  contact: string;
  brandNote: string;
  skip: string;
}

export const UI: Record<Lang, Strings> = {
  pt: {
    home: 'Início',
    articles: 'Artigos',
    about: 'Sobre',
    tagline: 'Viagens com tempo, olhos abertos e os pés na terra.',
    latest: 'Últimos artigos',
    allArticles: 'Todos os artigos',
    readArticle: 'Ler artigo',
    explore: 'Explorar o arquivo',
    minutes: 'min de leitura',
    published: 'Publicado a',
    sources: 'Fontes e notas',
    related: 'Continue a explorar',
    backToArticles: 'Voltar aos artigos',
    language: 'Idioma',
    featured: 'Em destaque',
    archiveKicker: 'Arquivo',
    archiveTitle: 'Todas as rotas',
    archiveIntro: 'Guias, ensaios e notas de viagem para quem prefere chegar devagar.',
    noPosts: 'Ainda não há artigos neste idioma.',
    translationNote: 'Este artigo também existe em',
    aboutKicker: 'Quem somos',
    aboutTitle: 'A estrada é o argumento.',
    aboutLead: 'A Rota Aberta é uma revista de viagem para quem quer ver mais do que a lista de monumentos.',
    aboutBody1:
      'Publicamos guias práticos, ensaios e notas de campo. Preferimos o comboio ao voo rápido, a rua secundária à avenida e a conversa ao roteiro fechado.',
    aboutBody2:
      'Cada artigo é preparado com tempo, verificado e escrito em português de Portugal. Quando não sabemos, dizemos que não sabemos.',
    valuesTitle: 'Como trabalhamos',
    value1Title: 'Devagar',
    value1Text: 'Menos destinos, mais tempo em cada um.',
    value2Title: 'Com os pés na terra',
    value2Text: 'Preços, horários e distâncias verificados antes de publicar.',
    value3Title: 'Sem ruído',
    value3Text: 'Sem publicidade disfarçada de conselho.',
    heroKicker: 'Revista de viagem',
    heroTitle: 'A estrada é o argumento.',
    heroLead: 'Guias, ensaios e notas de campo para viajar com tempo e atenção.',
    manifestoQuote: 'Viajar não é somar quilómetros. É chegar a um lugar e deixar que ele nos mude.',
    manifestoBy: 'Caderno de campo, Rota Aberta',
    contact: 'Contacto',
    brandNote: 'Um portal editorial da Compadre Boinas.',
    skip: 'Saltar para o conteúdo',
  },
  en: {
    home: 'Home',
    articles: 'Stories',
    about: 'About',
    tagline: 'Travel slowly, look closely, keep your feet on the ground.',
    latest: 'Latest stories',
    allArticles: 'All stories',
    readArticle: 'Read story',
    explore: 'Browse the archive',
    minutes: 'min read',
    published: 'Published',
    sources: 'Sources and notes',
    related: 'Keep exploring',
    backToArticles: 'Back to stories',
    language: 'Language',
    featured: 'Featured',
    archiveKicker: 'Archive',
    archiveTitle: 'All routes',
    archiveIntro: 'Guides, essays and travel notes for those who prefer to arrive slowly.',
    noPosts: 'No stories in this language yet.',
    translationNote: 'This story is also available in',
    aboutKicker: 'About us',
    aboutTitle: 'The road is the argument.',
    aboutLead: 'Rota Aberta is a travel journal for people who want to see more than a checklist of monuments.',
    aboutBody1:
      'We publish practical guides, essays and field notes. We prefer the train to the quick flight, the side street to the avenue and a conversation to a fixed itinerary.',
    aboutBody2:
      'Every story is prepared slowly, checked and written with care. When we do not know something, we say so.',
    valuesTitle: 'How we work',
    value1Title: 'Slowly',
    value1Text: 'Fewer destinations, more time in each.',
    value2Title: 'Feet on the ground',
    value2Text: 'Prices, timetables and distances checked before publishing.',
    value3Title: 'No noise',
    value3Text: 'No advertising disguised as advice.',
    heroKicker: 'Travel journal',
    heroTitle: 'The road is the argument.',
    heroLead: 'Guides, essays and field notes for travelling with time and attention.',
    manifestoQuote: 'Travel is not about adding up kilometres. It is about arriving somewhere and letting it change you.',
    manifestoBy: 'Field notes, Rota Aberta',
    contact: 'Contact',
    brandNote: 'An editorial portal by Compadre Boinas.',
    skip: 'Skip to content',
  },
  de: {
    home: 'Start',
    articles: 'Artikel',
    about: 'Über uns',
    tagline: 'Reisen mit Zeit, offenen Augen und beiden Füßen auf dem Boden.',
    latest: 'Neueste Artikel',
    allArticles: 'Alle Artikel',
    readArticle: 'Artikel lesen',
    explore: 'Zum Archiv',
    minutes: 'Min. Lesezeit',
    published: 'Veröffentlicht am',
    sources: 'Quellen und Notizen',
    related: 'Weiter entdecken',
    backToArticles: 'Zurück zu den Artikeln',
    language: 'Sprache',
    featured: 'Empfohlen',
    archiveKicker: 'Archiv',
    archiveTitle: 'Alle Routen',
    archiveIntro: 'Reiseführer, Essays und Notizen für alle, die lieber langsam ankommen.',
    noPosts: 'Noch keine Artikel in dieser Sprache.',
    translationNote: 'Dieser Artikel ist auch verfügbar in',
    aboutKicker: 'Über uns',
    aboutTitle: 'Die Straße ist das Argument.',
    aboutLead: 'Rota Aberta ist ein Reisemagazin für Menschen, die mehr sehen wollen als eine Liste von Sehenswürdigkeiten.',
    aboutBody1:
      'Wir veröffentlichen praktische Reiseführer, Essays und Feldnotizen. Wir ziehen den Zug dem schnellen Flug vor, die Nebenstraße der Allee und das Gespräch dem festen Programm.',
    aboutBody2:
      'Jeder Artikel wird mit Zeit vorbereitet, geprüft und sorgfältig geschrieben. Wenn wir etwas nicht wissen, sagen wir es.',
    valuesTitle: 'Wie wir arbeiten',
    value1Title: 'Langsam',
    value1Text: 'Weniger Ziele, mehr Zeit an jedem Ort.',
    value2Title: 'Mit beiden Füßen auf dem Boden',
    value2Text: 'Preise, Fahrpläne und Entfernungen vor der Veröffentlichung geprüft.',
    value3Title: 'Kein Lärm',
    value3Text: 'Keine als Rat getarnte Werbung.',
    heroKicker: 'Reisemagazin',
    heroTitle: 'Die Straße ist das Argument.',
    heroLead: 'Reiseführer, Essays und Feldnotizen für langsames, aufmerksames Reisen.',
    manifestoQuote: 'Reisen heißt nicht, Kilometer zu sammeln. Es heißt, irgendwo anzukommen und sich verändern zu lassen.',
    manifestoBy: 'Feldnotizen, Rota Aberta',
    contact: 'Kontakt',
    brandNote: 'Ein redaktionelles Portal von Compadre Boinas.',
    skip: 'Zum Inhalt springen',
  },
  nl: {
    home: 'Start',
    articles: 'Verhalen',
    about: 'Over ons',
    tagline: 'Reizen met tijd, open ogen en beide voeten op de grond.',
    latest: 'Nieuwste verhalen',
    allArticles: 'Alle verhalen',
    readArticle: 'Lees verhaal',
    explore: 'Naar het archief',
    minutes: 'min leestijd',
    published: 'Gepubliceerd op',
    sources: 'Bronnen en notities',
    related: 'Verder ontdekken',
    backToArticles: 'Terug naar verhalen',
    language: 'Taal',
    featured: 'Uitgelicht',
    archiveKicker: 'Archief',
    archiveTitle: 'Alle routes',
    archiveIntro: 'Gidsen, essays en reisnotities voor wie liever langzaam aankomt.',
    noPosts: 'Nog geen verhalen in deze taal.',
    translationNote: 'Dit verhaal is ook beschikbaar in',
    aboutKicker: 'Over ons',
    aboutTitle: 'De weg is het argument.',
    aboutLead: 'Rota Aberta is een reismagazine voor mensen die meer willen zien dan een lijst met bezienswaardigheden.',
    aboutBody1:
      'We publiceren praktische gidsen, essays en veldnotities. We verkiezen de trein boven de snelle vlucht, de zijstraat boven de laan en het gesprek boven een vast programma.',
    aboutBody2:
      'Elk verhaal wordt met tijd voorbereid, gecontroleerd en zorgvuldig geschreven. Als we iets niet weten, zeggen we dat.',
    valuesTitle: 'Hoe we werken',
    value1Title: 'Langzaam',
    value1Text: 'Minder bestemmingen, meer tijd per plek.',
    value2Title: 'Met beide voeten op de grond',
    value2Text: 'Prijzen, dienstregelingen en afstanden gecontroleerd voor publicatie.',
    value3Title: 'Geen ruis',
    value3Text: 'Geen verkooppraatje vermomd als advies.',
    heroKicker: 'Reismagazine',
    heroTitle: 'De weg is het argument.',
    heroLead: 'Gidsen, essays en veldnotities om met tijd en aandacht te reizen.',
    manifestoQuote: 'Reizen is geen kilometers optellen. Het is ergens aankomen en je erdoor laten veranderen.',
    manifestoBy: 'Veldnotities, Rota Aberta',
    contact: 'Contact',
    brandNote: 'Een redactioneel portaal van Compadre Boinas.',
    skip: 'Naar de inhoud',
  },
  es: {
    home: 'Inicio',
    articles: 'Artículos',
    about: 'Sobre nosotros',
    tagline: 'Viajar con tiempo, los ojos abiertos y los pies en la tierra.',
    latest: 'Últimos artículos',
    allArticles: 'Todos los artículos',
    readArticle: 'Leer artículo',
    explore: 'Explorar el archivo',
    minutes: 'min de lectura',
    published: 'Publicado el',
    sources: 'Fuentes y notas',
    related: 'Sigue explorando',
    backToArticles: 'Volver a los artículos',
    language: 'Idioma',
    featured: 'Destacado',
    archiveKicker: 'Archivo',
    archiveTitle: 'Todas las rutas',
    archiveIntro: 'Guías, ensayos y notas de viaje para quien prefiere llegar despacio.',
    noPosts: 'Todavía no hay artículos en este idioma.',
    translationNote: 'Este artículo también está disponible en',
    aboutKicker: 'Quiénes somos',
    aboutTitle: 'La carretera es el argumento.',
    aboutLead: 'Rota Aberta es una revista de viajes para quien quiere ver más que una lista de monumentos.',
    aboutBody1:
      'Publicamos guías prácticas, ensayos y notas de campo. Preferimos el tren al vuelo rápido, la calle secundaria a la avenida y la conversación al itinerario cerrado.',
    aboutBody2:
      'Cada artículo se prepara con tiempo, se verifica y se escribe con cuidado. Cuando no sabemos algo, lo decimos.',
    valuesTitle: 'Cómo trabajamos',
    value1Title: 'Despacio',
    value1Text: 'Menos destinos, más tiempo en cada uno.',
    value2Title: 'Con los pies en la tierra',
    value2Text: 'Precios, horarios y distancias comprobados antes de publicar.',
    value3Title: 'Sin ruido',
    value3Text: 'Sin publicidad disfrazada de consejo.',
    heroKicker: 'Revista de viajes',
    heroTitle: 'La carretera es el argumento.',
    heroLead: 'Guías, ensayos y notas de campo para viajar con tiempo y atención.',
    manifestoQuote: 'Viajar no es sumar kilómetros. Es llegar a un lugar y dejar que te cambie.',
    manifestoBy: 'Cuaderno de campo, Rota Aberta',
    contact: 'Contacto',
    brandNote: 'Un portal editorial de Compadre Boinas.',
    skip: 'Saltar al contenido',
  },
};

export function t(lang: Lang): Strings {
  return UI[lang] || UI.pt;
}

export function homePath(lang: Lang): string {
  return lang === DEFAULT_LANG ? '/' : `/${lang}/`;
}

export function articlesPath(lang: Lang): string {
  return lang === DEFAULT_LANG ? '/artigos/' : `/${lang}/artigos/`;
}

export function aboutPath(lang: Lang): string {
  return lang === DEFAULT_LANG ? '/sobre/' : `/${lang}/sobre/`;
}

export function articlePath(lang: Lang, slug: string): string {
  return lang === DEFAULT_LANG ? `/artigos/${slug}/` : `/${lang}/artigos/${slug}/`;
}

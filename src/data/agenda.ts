import { SITE } from './site.ts';

export type EventCategory = 'activitat' | 'comp-ext' | 'seminari' | 'festa' | 'masterclass';

export interface AgendaEvent {
  id: string;
  start: string;      // YYYY-MM-DD
  end: string;        // YYYY-MM-DD
  cat: EventCategory;
  featured?: boolean;
  // Títols per idioma
  name: string;
  nameEs?: string;
  nameEn?: string;
  // Lloc per idioma
  place: string;
  placeEs?: string;
  placeEn?: string;
  // Descripció per idioma (opcional, per agenda completa)
  desc?: string;
  descEs?: string;
  descEn?: string;
  // Imatge per Event schema (URL absoluta)
  image?: string;
  // Lloc real per al JSON-LD quan NO és el box (competicions externes, sopars...). Sense venue = el box.
  venue?: { name: string; locality: string; region: string; country?: string };
}

const AGENDA_REPO_RAW = 'https://raw.githubusercontent.com/jordiangladavilla-oss/lamola-tv-agenda2026/main/assets';

// =============================================================================
// FONT ÚNICA D'EVENTS
// Actualitzar NOMÉS aquest fitxer (manualment o via agent sync-agenda)
// =============================================================================

export const agendaEvents: AgendaEvent[] = [
  {
    id: 'pedraforca',
    start: '2026-05-09',
    end: '2026-05-10',
    cat: 'activitat',
    name: 'Mountain Club · Pedraforca',
    nameEs: 'Mountain Club · Pedraforca',
    nameEn: 'Mountain Club · Pedraforca',
    place: 'Camping Wecamp · Cim 2.506 m',
    placeEs: 'Camping Wecamp · Cima 2.506 m',
    placeEn: 'Wecamp Camping · Summit 2,506 m',
    desc: "L'expedició de l'any. Dos dies a la muntanya, campament al peu del Pedraforca i ascensió fins al cim.",
    descEs: 'La expedición del año. Dos días en la montaña, campamento al pie del Pedraforca y ascensión hasta la cima.',
    descEn: 'The expedition of the year. Two days in the mountains, base camp and summit ascent.',
    image: `${AGENDA_REPO_RAW}/camping-repos-del-pedraforca.jpg`
  },
  {
    id: 'run-badalona',
    start: '2026-05-24',
    end: '2026-05-24',
    cat: 'activitat',
    name: 'Run by the Beach @ Badalona',
    nameEs: 'Run by the Beach @ Badalona',
    nameEn: 'Run by the Beach @ Badalona',
    place: 'Badalona · ~12 km · Run + Brunch',
    placeEs: 'Badalona · ~12 km · Run + Brunch',
    placeEn: 'Badalona · ~12 km · Run + Brunch',
    desc: 'Run Club a primera línia de mar. Sortida matinal i brunch comunitari.',
    descEs: 'Run Club en primera línea de mar. Salida matinal y brunch comunitario.',
    descEn: 'Run Club by the sea. Morning run and community brunch.',
    image: `${AGENDA_REPO_RAW}/run%20by%20the%20beach.jpeg`
  },
  {
    id: 'beach-wod',
    start: '2026-05-31',
    end: '2026-05-31',
    cat: 'activitat',
    name: 'Beach WOD · La Mola & Ikaika',
    nameEs: 'Beach WOD · La Mola & Ikaika',
    nameEn: 'Beach WOD · La Mola & Ikaika',
    place: 'Platja · 09:00–16:00h',
    placeEs: 'Playa · 09:00–16:00h',
    placeEn: 'Beach · 09:00–16:00h',
    desc: "Jornada completa a la platja en col·laboració amb Ikaika Training Masnou.",
    descEs: 'Jornada completa en la playa en colaboración con Ikaika Training Masnou.',
    descEn: 'Full day at the beach in collaboration with Ikaika Training Masnou.',
    image: `${AGENDA_REPO_RAW}/BeachWod_5.jpg`
  },
  {
    id: 'fcl-games',
    start: '2026-06-05',
    end: '2026-06-07',
    cat: 'comp-ext',
    name: 'FCL Games · CrossFit Lynx',
    nameEs: 'FCL Games · CrossFit Lynx',
    nameEn: 'FCL Games · CrossFit Lynx',
    place: 'CrossFit Lynx · Individual',
    placeEs: 'CrossFit Lynx · Individual',
    placeEn: 'CrossFit Lynx · Individual',
    desc: 'Tres dies de competició al més alt nivell regional. Categoria individual.',
    descEs: 'Tres días de competición al más alto nivel regional. Categoría individual.',
    descEn: 'Three days of competition at the highest regional level. Individual category.'
  },
  {
    id: 'seminari-halterofilia',
    start: '2026-06-14',
    end: '2026-06-14',
    cat: 'seminari',
    name: "Seminari d'Halterofília · Alfonso",
    nameEs: 'Seminario de Halterofilia · Alfonso',
    nameEn: 'Weightlifting Seminar · Alfonso',
    place: 'La Mola · Alfonso · 50 €',
    placeEs: 'La Mola · Alfonso · 50 €',
    placeEn: 'La Mola · Alfonso · €50',
    desc: "Seminari intensiu amb Alfonso. Millora la tècnica d'arrencada i dos temps amb un dels millors coaches.",
    descEs: 'Seminario intensivo con Alfonso. Mejora la técnica de arrancada y dos tiempos con uno de los mejores coaches.',
    descEn: 'Intensive seminar with Alfonso. Improve your snatch and clean & jerk technique with one of the best coaches.',
    image: `${AGENDA_REPO_RAW}/Halteroseminari.jpg`
  },
  {
    id: 'consuegra',
    start: '2026-06-19',
    end: '2026-06-21',
    cat: 'comp-ext',
    name: 'Consuegra Throwdown · Toledo',
    nameEs: 'Consuegra Throwdown · Toledo',
    nameEn: 'Consuegra Throwdown · Toledo',
    place: 'Toledo · Parelles',
    placeEs: 'Toledo · Parejas',
    placeEn: 'Toledo · Pairs',
    desc: 'Competició de referència nacional. Tres dies de CrossFit per parelles a Toledo.',
    descEs: 'Competición de referencia nacional. Tres días de CrossFit por parejas en Toledo.',
    descEn: 'National reference competition. Three days of CrossFit pairs in Toledo.',
    image: `${AGENDA_REPO_RAW}/throwdown2026.jpeg`,
    venue: { name: 'Consuegra', locality: 'Consuegra', region: 'Castilla-La Mancha' }
  },
  {
    id: 'summer-fest',
    start: '2026-07-04',
    end: '2026-07-04',
    cat: 'festa',
    featured: true,
    name: 'La Mola Summer Fest',
    nameEs: 'La Mola Summer Fest',
    nameEn: 'La Mola Summer Fest',
    place: 'La Mola · 9:00–14:00h',
    placeEs: 'La Mola · 9:00–14:00h',
    placeEn: 'La Mola · 9:00–14:00h',
    desc: "La festa de l'estiu ha tornat. WOD, música, gresca i xerinola.",
    descEs: 'La fiesta del verano ha vuelto. WOD, música y mucha fiesta.',
    descEn: 'The summer party is back. WOD, music and a great vibe.'
  },
  {
    id: 'pool-party',
    start: '2026-07-19',
    end: '2026-07-19',
    cat: 'festa',
    name: 'La Mola Pool Party',
    nameEs: 'La Mola Pool Party',
    nameEn: 'La Mola Pool Party',
    place: 'La Mola · 10:00–20:00h',
    placeEs: 'La Mola · 10:00–20:00h',
    placeEn: 'La Mola · 10:00–20:00h',
    desc: 'WOD, piscina, BBQ, música, billar i futbolí. La festa refrescant de l\'estiu.',
    descEs: 'WOD, piscina, BBQ, música, billar y futbolín. La fiesta refrescante del verano.',
    descEn: 'WOD, pool, BBQ, music, pool table and foosball. The summer\'s coolest party.',
    image: `${AGENDA_REPO_RAW}/pool-party.jpg`
  },
  {
    id: 'sim-fitrace-1',
    start: '2026-10-06',
    end: '2026-10-06',
    cat: 'activitat',
    name: 'Simulacre Fit Race FCL · 1r',
    nameEs: 'Simulacro Fit Race FCL · 1º',
    nameEn: 'Fit Race FCL Simulation · 1st',
    place: 'La Mola · Cursa + estacions · Gratuït',
    placeEs: 'La Mola · Carrera + estaciones · Gratis',
    placeEn: 'La Mola · Race + stations · Free',
    desc: 'Primer simulacre de preparació per a la Fit Race FCL Costa Brava. Afina el ritme de cursa i les transicions.',
    descEs: 'Primer simulacro de preparación para la Fit Race FCL Costa Brava. Afina el ritmo de carrera y las transiciones.',
    descEn: 'First preparation simulation for the Fit Race FCL Costa Brava. Fine-tune race pace and transitions.',
    image: `${AGENDA_REPO_RAW}/fitrace.png`
  },
  {
    id: 'mountain-btt',
    start: '2026-09-20',
    end: '2026-09-20',
    cat: 'activitat',
    name: 'Mountain Club · Sortida BTT',
    nameEs: 'Mountain Club · Salida BTT',
    nameEn: 'Mountain Club · MTB Ride',
    place: 'Exterior · Ruta en grup',
    placeEs: 'Exterior · Ruta en grupo',
    placeEn: 'Outdoors · Group ride',
    desc: 'Sortida en bicicleta de muntanya amb el Mountain Club. Ruta en grup, ritme adaptat al grup.',
    descEs: 'Salida en bicicleta de montaña con el Mountain Club. Ruta en grupo, ritmo adaptado al grupo.',
    descEn: 'Mountain bike ride with the Mountain Club. Group route, pace adapted to the group.',
    image: `${AGENDA_REPO_RAW}/btt.jpg`
  },
  {
    id: 'sim-wodcelona',
    start: '2026-09-05',
    end: '2026-09-05',
    cat: 'activitat',
    name: 'Simulacre Wodcelona · Teams of 3',
    nameEs: 'Simulacro Wodcelona · Teams of 3',
    nameEn: 'Wodcelona Simulation · Teams of 3',
    place: 'La Mola · Teams of 3 · Gratuït',
    placeEs: 'La Mola · Teams of 3 · Gratis',
    placeEn: 'La Mola · Teams of 3 · Free',
    desc: 'Simulacre de preparació per a Wodcelona. WOD per equips de 3.',
    descEs: 'Simulacro de preparación para Wodcelona. WOD por equipos de 3.',
    descEn: 'Preparation simulation for Wodcelona. Teams of 3 WOD.'
  },
  {
    id: 'wodcelona',
    start: '2026-09-11',
    end: '2026-09-13',
    cat: 'comp-ext',
    name: 'Wodcelona · Barcelona',
    nameEs: 'Wodcelona · Barcelona',
    nameEn: 'Wodcelona · Barcelona',
    place: 'Barcelona · Indiv + Equips',
    placeEs: 'Barcelona · Indiv + Equipos',
    placeEn: 'Barcelona · Indiv + Teams',
    desc: 'La gran cita final de temporada. Wodcelona és la competició internacional de referència a Barcelona.',
    descEs: 'La gran cita final de temporada. Wodcelona es la competición internacional de referencia en Barcelona.',
    descEn: 'The big season finale. Wodcelona is the international reference competition in Barcelona.',
    image: `${AGENDA_REPO_RAW}/WODCELONA.JPG`,
    venue: { name: 'Wodcelona', locality: 'Barcelona', region: 'Catalunya' }
  },
  {
    id: 'sim-fitrace-2',
    start: '2026-10-13',
    end: '2026-10-13',
    cat: 'activitat',
    name: 'Simulacre Fit Race FCL · 2n',
    nameEs: 'Simulacro Fit Race FCL · 2º',
    nameEn: 'Fit Race FCL Simulation · 2nd',
    place: 'La Mola · Cursa + estacions · Gratuït',
    placeEs: 'La Mola · Carrera + estaciones · Gratis',
    placeEn: 'La Mola · Race + stations · Free',
    desc: 'Segon simulacre abans de la Fit Race FCL Costa Brava. Últim assaig de ritme i transicions.',
    descEs: 'Segundo simulacro antes de la Fit Race FCL Costa Brava. Último ensayo de ritmo y transiciones.',
    descEn: 'Second simulation before the Fit Race FCL Costa Brava. Final rehearsal of pace and transitions.',
    image: `${AGENDA_REPO_RAW}/fitrace.png`
  },
  {
    id: 'sim-hyrox',
    start: '2026-11-07',
    end: '2026-11-07',
    cat: 'activitat',
    name: 'Simulacre HYROX Barcelona',
    nameEs: 'Simulacro HYROX Barcelona',
    nameEn: 'HYROX Barcelona Simulation',
    place: 'La Mola · HYROX · Gratuït',
    placeEs: 'La Mola · HYROX · Gratis',
    placeEn: 'La Mola · HYROX · Free',
    desc: 'Simulacre HYROX abans de la gran cita a Barcelona. Afina el ritme de cursa i les transicions.',
    descEs: 'Simulacro HYROX antes de la gran cita en Barcelona. Afina el ritmo de carrera y las transiciones.',
    descEn: 'HYROX simulation ahead of the big event in Barcelona. Fine-tune race pace and transitions.',
    image: `${AGENDA_REPO_RAW}/hyrox-bcn.jpg`
  },
  {
    id: 'sim-costabrava-1',
    start: '2026-10-03',
    end: '2026-10-03',
    cat: 'activitat',
    name: 'Simulacre Costa Brava · Teams WOD (1r)',
    nameEs: 'Simulacro Costa Brava · Teams WOD (1º)',
    nameEn: 'Costa Brava Simulation · Teams WOD (1st)',
    place: 'La Mola · Teams WOD · Gratuït',
    placeEs: 'La Mola · Teams WOD · Gratis',
    placeEn: 'La Mola · Teams WOD · Free',
    desc: 'Primer simulacre per equips de cara a la FCL Costa Brava.',
    descEs: 'Primer simulacro por equipos de cara a la FCL Costa Brava.',
    descEn: 'First team simulation ahead of FCL Costa Brava.',
    image: `${AGENDA_REPO_RAW}/evento-costa-brava-fitness-02.jpg`
  },
  {
    id: 'sim-costabrava-2',
    start: '2026-10-10',
    end: '2026-10-10',
    cat: 'activitat',
    name: 'Simulacre Costa Brava · Teams WOD (2n)',
    nameEs: 'Simulacro Costa Brava · Teams WOD (2º)',
    nameEn: 'Costa Brava Simulation · Teams WOD (2nd)',
    place: 'La Mola · Teams WOD · Gratuït',
    placeEs: 'La Mola · Teams WOD · Gratis',
    placeEn: 'La Mola · Teams WOD · Free',
    desc: 'Segon simulacre per equips abans de la FCL Costa Brava.',
    descEs: 'Segundo simulacro por equipos antes de la FCL Costa Brava.',
    descEn: 'Second team simulation before FCL Costa Brava.',
    image: `${AGENDA_REPO_RAW}/community-1.jpg`
  },
  {
    id: 'hyrox-bcn',
    start: '2026-11-11',
    end: '2026-11-15',
    cat: 'comp-ext',
    name: 'Hyrox · Barcelona',
    nameEs: 'Hyrox · Barcelona',
    nameEn: 'Hyrox · Barcelona',
    place: 'Fira Gran Via Barcelona · Indiv + Equips',
    placeEs: 'Fira Gran Via Barcelona · Indiv + Equipos',
    placeEn: 'Fira Gran Via Barcelona · Indiv + Teams',
    desc: "Leapmotor HYROX Barcelona arriba del 12 al 15 de novembre amb quatre dies d'adrenalina i competició intensa.",
    descEs: 'Leapmotor HYROX Barcelona llega del 12 al 15 de noviembre con cuatro días de adrenalina y competición intensa.',
    descEn: 'Leapmotor HYROX Barcelona arrives from November 12 to 15 with four days of adrenaline and intense competition.',
    image: `${AGENDA_REPO_RAW}/hyrox-bcn.jpg`,
    venue: { name: 'Fira Gran Via', locality: "L'Hospitalet de Llobregat", region: 'Catalunya' }
  },
  {
    id: 'fcl-costa-brava',
    start: '2026-10-17',
    end: '2026-10-18',
    cat: 'comp-ext',
    name: 'FCL Costa Brava · La Ballena Alegre',
    nameEs: 'FCL Costa Brava · La Ballena Alegre',
    nameEn: 'FCL Costa Brava · La Ballena Alegre',
    place: 'Camping La Ballena Alegre',
    placeEs: 'Camping La Ballena Alegre',
    placeEn: 'La Ballena Alegre Camping',
    desc: "Competició exterior de tardor. Dos dies d'esport i comunitat.",
    descEs: 'Competición exterior de otoño. Dos días de deporte y comunidad.',
    descEn: 'Autumn outdoor competition. Two days of sport and community.',
    image: `${AGENDA_REPO_RAW}/evento-costa-brava-fitness-01.jpg`,
    venue: { name: 'Camping La Ballena Alegre', locality: 'Sant Pere Pescador', region: 'Catalunya' }
  },
  {
    id: 'fitrace-costa-brava',
    start: '2026-10-17',
    end: '2026-10-17',
    cat: 'comp-ext',
    name: 'Fit Race Costa Brava',
    nameEs: 'Fit Race Costa Brava',
    nameEn: 'Fit Race Costa Brava',
    place: 'Costa Brava · Inscripcions obertes',
    placeEs: 'Costa Brava · Inscripciones abiertas',
    placeEn: 'Costa Brava · Registration open',
    desc: "Cursa d'obstacles i fitness a la Costa Brava. Inscripcions obertes.",
    descEs: 'Carrera de obstáculos y fitness en la Costa Brava. Inscripciones abiertas.',
    descEn: 'Obstacle and fitness race on the Costa Brava. Registration open.',
    image: `${AGENDA_REPO_RAW}/run%20by%20the%20beach.jpeg`,
    venue: { name: 'Fit Race Costa Brava', locality: 'Costa Brava', region: 'Catalunya' }
  },
  {
    id: 'basque-txapelketa',
    start: '2026-10-30',
    end: '2026-11-01',
    cat: 'comp-ext',
    name: 'Basque Txapelketa · Bilbao',
    nameEs: 'Basque Txapelketa · Bilbao',
    nameEn: 'Basque Txapelketa · Bilbao',
    place: 'Bilbao · 30-31 Oct + 1 Nov',
    placeEs: 'Bilbao · 30-31 Oct + 1 Nov',
    placeEn: 'Bilbao · Oct 30-31 + Nov 1',
    desc: "Tres dies de competició al País Basc. Una de les cites més importants del calendari de tardor.",
    descEs: 'Tres días de competición en el País Vasco. Una de las citas más importantes del calendario de otoño.',
    descEn: 'Three days of competition in the Basque Country. One of the most important dates on the autumn calendar.',
    image: `${AGENDA_REPO_RAW}/BASQUE-TXAPELKETA.jpg`,
    venue: { name: 'Basque Txapelketa', locality: 'Bilbao', region: 'País Vasco' }
  },
  {
    id: 'por-ellas-throwdown',
    start: '2026-11-14',
    end: '2026-11-15',
    cat: 'comp-ext',
    name: 'Por Ellas Throwdown · Blanes',
    nameEs: 'Por Ellas Throwdown · Blanes',
    nameEn: 'Por Ellas Throwdown · Blanes',
    place: 'Blanes · Costa Brava · 14-15 Nov',
    placeEs: 'Blanes · Costa Brava · 14-15 Nov',
    placeEn: 'Blanes · Costa Brava · Nov 14-15',
    desc: 'Throwdown a Blanes, Costa Brava. Dos dies de competició i comunitat.',
    descEs: 'Throwdown en Blanes, Costa Brava. Dos días de competición y comunidad.',
    descEn: 'Throwdown in Blanes, Costa Brava. Two days of competition and community.',
    image: `${AGENDA_REPO_RAW}/porellas.png`,
    venue: { name: 'Por Ellas Throwdown', locality: 'Blanes', region: 'Catalunya' }
  },
  {
    id: 'second-hand-market',
    start: '2026-11-21',
    end: '2026-11-21',
    cat: 'activitat',
    name: 'Second Hand Market · La Mola',
    nameEs: 'Second Hand Market · La Mola',
    nameEn: 'Second Hand Market · La Mola',
    place: 'La Mola · Comunitat',
    placeEs: 'La Mola · Comunidad',
    placeEn: 'La Mola · Community',
    desc: 'Mercat de segona mà al box. Roba i material esportiu que ja no fas servir, amb una segona vida.',
    descEs: 'Mercado de segunda mano en el box. Ropa y material deportivo que ya no usas, con una segunda vida.',
    descEn: 'Second-hand market at the box. Clothes and training gear you no longer use, given a second life.',
    image: `${AGENDA_REPO_RAW}/market.jpeg`
  },
  {
    id: 'sim-bombers',
    start: '2026-11-22',
    end: '2026-11-22',
    cat: 'activitat',
    name: 'Simulacre Circuit Bombers',
    nameEs: 'Simulacro Circuito Bomberos',
    nameEn: 'Firefighter Circuit Simulation',
    place: 'La Mola · Opositors Bombers · Drop-in no socis 20 €',
    placeEs: 'La Mola · Opositores Bomberos · Drop-in no socios 20 €',
    placeEn: 'La Mola · Firefighter candidates · Non-member drop-in 20 €',
    desc: 'Simulacre complet i cronometrat del circuit de la prova física de Bombers. Per a opositors i per a qui vulgui posar-se a prova. Drop-in per a no socis: 20 €.',
    descEs: 'Simulacro completo y cronometrado del circuito de la prueba física de Bomberos. Para opositores y para quien quiera ponerse a prueba. Drop-in para no socios: 20 €.',
    descEn: 'Full timed simulation of the firefighter physical test circuit. For candidates and anyone who wants to test themselves. Non-member drop-in: 20 €.',
    image: `${AGENDA_REPO_RAW}/community-1.jpg`
  },
  {
    id: 'advent-challenge',
    start: '2026-12-01',
    end: '2026-12-24',
    cat: 'activitat',
    name: "The Advent Challenge",
    nameEs: "The Advent Challenge",
    nameEn: "The Advent Challenge",
    place: "La Mola · Fins al 24 de desembre",
    placeEs: "La Mola · Hasta el 24 de diciembre",
    placeEn: "La Mola · Until 24 December",
    desc: "El repte d'advent del box: de l'1 al 24 de desembre.",
    descEs: "El reto de adviento del box: del 1 al 24 de diciembre.",
    descEn: "The box advent challenge: from 1 to 24 December.",
    image: `${AGENDA_REPO_RAW}/upcoming-desembre.png`
  },
  {
    id: 'mega-wod-desembre',
    start: '2026-12-08',
    end: '2026-12-08',
    cat: 'activitat',
    name: "Mega WOD",
    nameEs: "Mega WOD",
    nameEn: "Mega WOD",
    place: "La Mola · Mega WOD",
    placeEs: "La Mola · Mega WOD",
    placeEn: "La Mola · Mega WOD",
    desc: "Mega WOD al box el dimarts 8 de desembre.",
    descEs: "Mega WOD en el box el martes 8 de diciembre.",
    descEn: "Mega WOD at the box on Tuesday 8 December.",
    image: `${AGENDA_REPO_RAW}/upcoming-desembre.png`
  },
  {
    id: 'lstrials',
    start: '2026-12-14',
    end: '2026-12-16',
    cat: 'activitat',
    name: "LSTrials",
    nameEs: "LSTrials",
    nameEn: "LSTrials",
    place: "Online · Es pot fer al box",
    placeEs: "Online · Se puede hacer en el box",
    placeEn: "Online · Can be done at the box",
    desc: "Competició online: et graves fent els WODs. Els pots fer al box, del dilluns 14 al dimecres 16 de desembre.",
    descEs: "Competición online: te grabas haciendo los WODs. Puedes hacerlos en el box, del lunes 14 al miércoles 16 de diciembre.",
    descEn: "Online competition: you film yourself doing the WODs. You can do them at the box, from Monday 14 to Wednesday 16 December.",
    image: `${AGENDA_REPO_RAW}/upcoming-desembre.png`
  },
  {
    id: 'sopar-nadal',
    start: '2026-12-19',
    end: '2026-12-19',
    cat: 'festa',
    name: 'Sopar de Nadal · Cal Reig',
    nameEs: 'Cena de Navidad · Cal Reig',
    nameEn: 'Christmas Dinner · Cal Reig',
    place: 'Cal Reig · Terrassa · 45 €',
    placeEs: 'Cal Reig · Terrassa · 45 €',
    placeEn: 'Cal Reig · Terrassa · 45 €',
    desc: 'El sopar de Nadal de la comunitat, a Cal Reig (Terrassa). Sala reservada, còctel a peu dret i tota la beguda inclosa. 45 €.',
    descEs: 'La cena de Navidad de la comunidad, en Cal Reig (Terrassa). Sala reservada, cóctel de pie y toda la bebida incluida. 45 €.',
    descEn: 'The community Christmas dinner at Cal Reig (Terrassa). Private room, standing cocktail and all drinks included. 45 €.',
    image: `${AGENDA_REPO_RAW}/sopar-nadal.jpeg`,
    venue: { name: 'Cal Reig', locality: 'Terrassa', region: 'Catalunya' }
  },
  {
    id: 'wod-tio',
    start: '2026-12-24',
    end: '2026-12-24',
    cat: 'activitat',
    name: "WOD del Tió",
    nameEs: "WOD del Tió",
    nameEn: "WOD del Tió",
    place: "La Mola · Vigília de Nadal",
    placeEs: "La Mola · Nochebuena",
    placeEn: "La Mola · Christmas Eve",
    desc: "El WOD de la vigília de Nadal al box, dedicat al Tió.",
    descEs: "El WOD de Nochebuena en el box, dedicado al Tió.",
    descEn: "The Christmas Eve WOD at the box, dedicated to the Tió.",
    image: `${AGENDA_REPO_RAW}/upcoming-desembre.png`
  },
  {
    id: '12-days-christmas',
    start: '2026-12-25',
    end: '2026-12-25',
    cat: 'activitat',
    name: '12 Days of Christmas workout',
    nameEs: '12 Days of Christmas workout',
    nameEn: '12 Days of Christmas workout',
    place: 'La Mola · WOD de Nadal',
    placeEs: 'La Mola · WOD de Navidad',
    placeEn: 'La Mola · Christmas WOD',
    desc: "El WOD clàssic de Nadal. Dotze exercicis que s'acumulen com la cançó: cada ronda hi afegeixes el següent.",
    descEs: 'El WOD clásico de Navidad. Doce ejercicios que se acumulan como la canción: cada ronda añades el siguiente.',
    descEn: 'The classic Christmas WOD. Twelve movements that build up like the song: each round adds the next one.',
    image: `${AGENDA_REPO_RAW}/christmas-wod.jpg`
  },
  {
    id: 'mega-wod-canelons',
    start: '2026-12-26',
    end: '2026-12-26',
    cat: 'activitat',
    name: "Mega WOD · All I Want Are Canelons",
    nameEs: "Mega WOD · All I Want Are Canelons",
    nameEn: "Mega WOD · All I Want Are Canelons",
    place: "La Mola · Sant Esteve",
    placeEs: "La Mola · San Esteban",
    placeEn: "La Mola · Boxing Day",
    desc: "Mega WOD de Sant Esteve al box, abans dels canelons.",
    descEs: "Mega WOD de San Esteban en el box, antes de los canelones.",
    descEn: "Boxing Day Mega WOD at the box, before the cannelloni.",
    image: `${AGENDA_REPO_RAW}/upcoming-desembre.png`
  },
  {
    id: 'ultim-wod-2026',
    start: '2026-12-31',
    end: '2026-12-31',
    cat: 'activitat',
    name: "L'Últim WOD",
    nameEs: "El último WOD",
    nameEn: "The Last WOD",
    place: "La Mola · Últim WOD del 2026",
    placeEs: "La Mola · Último WOD de 2026",
    placeEn: "La Mola · Last WOD of 2026",
    desc: "L'últim WOD de l'any al box, per tancar el 2026.",
    descEs: "El último WOD del año en el box, para cerrar 2026.",
    descEn: "The last WOD of the year at the box, to close 2026.",
    image: `${AGENDA_REPO_RAW}/upcoming-desembre.png`
  },
  {
    id: 'winter-games',
    start: '2027-01-16',
    end: '2027-01-16',
    cat: 'festa',
    featured: true,
    name: 'La Mola Winter Games',
    nameEs: 'La Mola Winter Games',
    nameEn: 'La Mola Winter Games',
    place: 'La Mola · 9:00–17:00h + after event',
    placeEs: 'La Mola · 9:00–17:00h + after event',
    placeEn: 'La Mola · 9:00–17:00h + after event',
    desc: "La competició d'hivern del box. Categories Open, Intermediate i RX en equips MM, FM i FF. De 9:00 a 17:00h, i after event.",
    descEs: 'La competición de invierno del box. Categorías Open, Intermediate y RX en equipos MM, FM y FF. De 9:00 a 17:00h, y after event.',
    descEn: 'The box winter competition. Open, Intermediate and RX categories in MM, FM and FF teams. From 9:00 to 17:00h, plus after event.',
    image: `${AGENDA_REPO_RAW}/wintergames.jpeg`
  },
  {
    id: 'fcl-festival-bcn-2027',
    start: '2027-01-22',
    end: '2027-01-24',
    cat: 'comp-ext',
    name: 'FCL Festival BCN 2027',
    nameEs: 'FCL Festival BCN 2027',
    nameEn: 'FCL Festival BCN 2027',
    place: "Vall d'Hebron · Barcelona · Teams FFF / MMM",
    placeEs: "Vall d'Hebron · Barcelona · Teams FFF / MMM",
    placeEn: "Vall d'Hebron · Barcelona · Teams FFF / MMM",
    desc: "Tres dies de competició per equips a la Vall d'Hebron, Barcelona. Inscripcions obertes fins al dilluns 4 de gener.",
    descEs: 'Tres días de competición por equipos en la Vall d’Hebron, Barcelona. Inscripciones abiertas hasta el lunes 4 de enero.',
    descEn: "Three days of team competition at Vall d'Hebron, Barcelona. Registration open until Monday 4 January.",
    image: `${AGENDA_REPO_RAW}/FclFestivalbcn.png`,
    venue: { name: "Olímpics Vall d'Hebron", locality: 'Barcelona', region: 'Catalunya' }
  },
  {
    id: 'open-27-1',
    start: '2027-02-20',
    end: '2027-02-20',
    cat: 'activitat',
    name: 'CrossFit Open 27.1',
    nameEs: 'CrossFit Open 27.1',
    nameEn: 'CrossFit Open 27.1',
    place: 'La Mola · CrossFit Open',
    placeEs: 'La Mola · CrossFit Open',
    placeEn: 'La Mola · CrossFit Open',
    desc: "Arrenca l'Open 2027. Primer workout al box, amb tota la comunitat animant.",
    descEs: 'Arranca el Open 2027. Primer workout en el box, con toda la comunidad animando.',
    descEn: 'The 2027 Open kicks off. First workout at the box, with the whole community cheering.',
    image: `${AGENDA_REPO_RAW}/Open2027.png`
  },
  {
    id: 'open-27-2',
    start: '2027-02-27',
    end: '2027-02-27',
    cat: 'activitat',
    name: 'CrossFit Open 27.2',
    nameEs: 'CrossFit Open 27.2',
    nameEn: 'CrossFit Open 27.2',
    place: 'La Mola · CrossFit Open',
    placeEs: 'La Mola · CrossFit Open',
    placeEn: 'La Mola · CrossFit Open',
    desc: "Segon workout de l'Open 2027 al box, amb tota la comunitat animant.",
    descEs: 'Segundo workout del Open 2027 en el box, con toda la comunidad animando.',
    descEn: 'Second workout of the 2027 Open at the box, with the whole community cheering.',
    image: `${AGENDA_REPO_RAW}/Open2027.png`
  },
  {
    id: 'open-27-3',
    start: '2027-03-06',
    end: '2027-03-06',
    cat: 'activitat',
    name: 'CrossFit Open 27.3',
    nameEs: 'CrossFit Open 27.3',
    nameEn: 'CrossFit Open 27.3',
    place: 'La Mola · CrossFit Open',
    placeEs: 'La Mola · CrossFit Open',
    placeEn: 'La Mola · CrossFit Open',
    desc: "Últim workout de l'Open 2027 al box. Tanquem l'Open amb tota la comunitat animant.",
    descEs: 'Último workout del Open 2027 en el box. Cerramos el Open con toda la comunidad animando.',
    descEn: 'Final workout of the 2027 Open at the box. We close the Open with the whole community cheering.',
    image: `${AGENDA_REPO_RAW}/Open2027.png`
  },
  {
    id: 'athx-madrid-2027',
    start: '2027-05-08',
    end: '2027-05-09',
    cat: 'comp-ext',
    name: 'ATHX Madrid 2027',
    nameEs: 'ATHX Madrid 2027',
    nameEn: 'ATHX Madrid 2027',
    place: 'IFEMA Madrid · Parelles MM / FF / FM',
    placeEs: 'IFEMA Madrid · Parejas MM / FF / FM',
    placeEn: 'IFEMA Madrid · Pairs MM / FF / FM',
    desc: 'Competició en parelles a IFEMA Madrid. Dos dies de competició.',
    descEs: 'Competición por parejas en IFEMA Madrid. Dos días de competición.',
    descEn: 'Pairs competition at IFEMA Madrid. Two days of competition.',
    image: `${AGENDA_REPO_RAW}/AthxMadrid.png`,
    venue: { name: 'IFEMA Madrid', locality: 'Madrid', region: 'Comunidad de Madrid' }
  }
];

// =============================================================================
// HELPERS
// =============================================================================

export const monthNames = {
  ca: ['Gener', 'Febrer', 'Març', 'Abril', 'Maig', 'Juny', 'Juliol', 'Agost', 'Setembre', 'Octubre', 'Novembre', 'Desembre'],
  es: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
};

export const monthNamesShort = {
  ca: ['Gen', 'Feb', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Oct', 'Nov', 'Des'],
  es: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
};

export const dayNames = {
  ca: ['Diumenge', 'Dilluns', 'Dimarts', 'Dimecres', 'Dijous', 'Divendres', 'Dissabte'],
  es: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
};

export const catLabels = {
  ca: { activitat: 'Activitat', 'comp-ext': 'Competició externa', seminari: 'Seminari', festa: 'Festa', masterclass: 'Masterclass' },
  es: { activitat: 'Actividad', 'comp-ext': 'Competición externa', seminari: 'Seminario', festa: 'Fiesta', masterclass: 'Masterclass' },
  en: { activitat: 'Activity', 'comp-ext': 'External competition', seminari: 'Seminar', festa: 'Party', masterclass: 'Masterclass' }
};

export type Lang = 'ca' | 'es' | 'en';

export function getEventName(event: AgendaEvent, lang: Lang): string {
  if (lang === 'es') return event.nameEs || event.name;
  if (lang === 'en') return event.nameEn || event.name;
  return event.name;
}

export function getEventPlace(event: AgendaEvent, lang: Lang): string {
  if (lang === 'es') return event.placeEs || event.place;
  if (lang === 'en') return event.placeEn || event.place;
  return event.place;
}

export function getEventDesc(event: AgendaEvent, lang: Lang): string {
  if (lang === 'es') return event.descEs || event.desc || '';
  if (lang === 'en') return event.descEn || event.desc || '';
  return event.desc || '';
}

export function formatEventDays(event: AgendaEvent): string {
  const startDate = new Date(event.start);
  const endDate = new Date(event.end);
  const startDay = startDate.getDate().toString().padStart(2, '0');
  const endDay = endDate.getDate().toString().padStart(2, '0');
  return event.start === event.end ? startDay : `${startDay}–${endDay}`;
}

export function getEventDayName(event: AgendaEvent, lang: Lang): string {
  const date = new Date(event.start);
  return dayNames[lang][date.getDay()];
}

export function getEventMonth(event: AgendaEvent, lang: Lang): string {
  const date = new Date(event.start);
  return monthNames[lang][date.getMonth()];
}

export function getEventMonthShort(event: AgendaEvent, lang: Lang): string {
  const date = new Date(event.start);
  return monthNamesShort[lang][date.getMonth()];
}

export function getEventsByMonth(lang: Lang = 'ca'): Map<string, AgendaEvent[]> {
  const months = new Map<string, AgendaEvent[]>();
  const sortedEvents = [...agendaEvents].sort((a, b) => a.start.localeCompare(b.start));

  for (const event of sortedEvents) {
    const date = new Date(event.start);
    const monthKey = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}`;
    const monthLabel = `${monthNames[lang][date.getMonth()]} ${date.getFullYear()}`;

    if (!months.has(monthLabel)) {
      months.set(monthLabel, []);
    }
    months.get(monthLabel)!.push(event);
  }
  return months;
}

export function getUpcomingEvents(count: number = 6): AgendaEvent[] {
  const today = new Date().toISOString().split('T')[0];
  return agendaEvents
    .filter(e => e.end >= today)
    .sort((a, b) => a.start.localeCompare(b.start))
    .slice(0, count);
}

export function getUpcomingEventsByMonth(lang: Lang = 'ca'): Map<string, AgendaEvent[]> {
  const today = new Date().toISOString().split('T')[0];
  const months = new Map<string, AgendaEvent[]>();
  const sortedEvents = [...agendaEvents]
    .filter(e => e.end >= today)
    .sort((a, b) => a.start.localeCompare(b.start));
  for (const event of sortedEvents) {
    const date = new Date(event.start);
    const monthLabel = `${monthNames[lang][date.getMonth()]} ${date.getFullYear()}`;
    if (!months.has(monthLabel)) months.set(monthLabel, []);
    months.get(monthLabel)!.push(event);
  }
  return months;
}

export function getPastEventsByMonth(lang: Lang = 'ca'): Map<string, AgendaEvent[]> {
  const today = new Date().toISOString().split('T')[0];
  const months = new Map<string, AgendaEvent[]>();
  const sortedEvents = [...agendaEvents]
    .filter(e => e.end < today)
    .sort((a, b) => b.start.localeCompare(a.start));
  for (const event of sortedEvents) {
    const date = new Date(event.start);
    const monthLabel = `${monthNames[lang][date.getMonth()]} ${date.getFullYear()}`;
    if (!months.has(monthLabel)) months.set(monthLabel, []);
    months.get(monthLabel)!.push(event);
  }
  return months;
}

// location del JSON-LD (SportsEvent). Sense venue: adreça completa del box.
export function eventSchemaLocation(e: Pick<AgendaEvent, 'venue'>) {
  if (e.venue) {
    return {
      '@type': 'Place',
      name: e.venue.name,
      address: { '@type': 'PostalAddress', addressLocality: e.venue.locality, addressRegion: e.venue.region, addressCountry: e.venue.country || 'ES' },
    };
  }
  const a = SITE.address;
  return {
    '@type': 'Place',
    name: SITE.name,
    address: { '@type': 'PostalAddress', streetAddress: a.street, postalCode: a.postalCode, addressLocality: a.city, addressRegion: a.region, addressCountry: a.country },
  };
}

export function getFeaturedEvent(): AgendaEvent | undefined {
  const today = new Date().toISOString().split('T')[0];
  return agendaEvents.find(e => e.featured && e.cat === 'festa' && e.end >= today);
}

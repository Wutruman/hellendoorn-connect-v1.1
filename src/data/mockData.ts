// Mock data for the Gemeente Hellendoorn Community App

export interface Announcement {
  id: string;
  title: string;
  date: string;
  category: string;
  text: string;
  image?: string;
}

export interface Post {
  id: string;
  title: string;
  description: string;
  category: 'te-koop' | 'vrijwilligers' | 'vacature' | 'fundraiser';
  image?: string;
  creatorName: string;
  creatorAvatar: string;
  date: string;
}

export interface Club {
  id: string;
  name: string;
  type: 'sport' | 'hobby';
  description: string;
  image?: string;
  members: number;
  activities: string[];
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image?: string;
  category: string;
}

export interface Company {
  id: string;
  name: string;
  category: string;
  description: string;
  logo?: string;
  openingHours: string;
  hasVacancies: boolean;
  vacancies?: string[];
}

export const announcements: Announcement[] = [
  {
    id: '1',
    title: 'Werkzaamheden Hoofdstraat',
    date: '2025-01-10',
    category: 'Verkeer',
    text: 'De Hoofdstraat wordt van 15 januari tot 1 februari afgesloten voor rioolwerkzaamheden. Omleidingsroutes zijn aangegeven.',
  },
  {
    id: '2',
    title: 'Nieuw Afvalscheidingssysteem',
    date: '2025-01-08',
    category: 'Milieu',
    text: 'Vanaf februari start het nieuwe afvalscheidingssysteem. Meer informatie volgt per brief.',
  },
  {
    id: '3',
    title: 'Gemeentehuis gesloten',
    date: '2025-01-05',
    category: 'Dienstverlening',
    text: 'Het gemeentehuis is op 20 januari gesloten i.v.m. een personeelsdag.',
  },
];

export const posts: Post[] = [
  {
    id: '1',
    title: 'Kinderfiets te koop',
    description: 'Mooie kinderfiets, 20 inch, goed onderhouden. €50,-',
    category: 'te-koop',
    creatorName: 'Maria',
    creatorAvatar: '👩',
    date: '2025-01-12',
  },
  {
    id: '2',
    title: 'Vrijwilligers gezocht voor buurtfeest',
    description: 'Help mee met organiseren van het zomerbuurtfeest! Contact: buurtvereniging@hellendoorn.nl',
    category: 'vrijwilligers',
    creatorName: 'Jan',
    creatorAvatar: '👨',
    date: '2025-01-11',
  },
  {
    id: '3',
    title: 'Vacature koerier',
    description: 'Lokaal bezorgbedrijf zoekt koerier voor 20 uur per week.',
    category: 'vacature',
    creatorName: 'Peter',
    creatorAvatar: '👔',
    date: '2025-01-10',
  },
  {
    id: '4',
    title: 'Inzamelingsactie voedselbank',
    description: 'Steun de voedselbank met houdbare producten. Inleverpunt bij gemeentehuis.',
    category: 'fundraiser',
    creatorName: 'Sophie',
    creatorAvatar: '👩‍🦰',
    date: '2025-01-09',
  },
];

export const sportClubs: Club[] = [
  {
    id: '1',
    name: 'VV Hellendoorn',
    type: 'sport',
    description: 'Voetbalvereniging met teams voor alle leeftijden',
    members: 320,
    activities: ['Voetbal', 'Jeugdteams', 'Seniorenteams'],
  },
  {
    id: '2',
    name: 'Tennisvereniging De Smash',
    type: 'sport',
    description: 'Gezellige tennisvereniging met 4 banen',
    members: 145,
    activities: ['Tennis', 'Lessen', 'Toernooien'],
  },
  {
    id: '3',
    name: 'Hardloopgroep Runners',
    type: 'sport',
    description: 'Wekelijkse groepstrainingen voor alle niveaus',
    members: 67,
    activities: ['Hardlopen', 'Trainingen', 'Wedstrijden'],
  },
];

export const hobbyClubs: Club[] = [
  {
    id: '1',
    name: 'Fotoclub Lens',
    type: 'hobby',
    description: 'Voor fotografieliefhebbers, beginners tot gevorderden',
    members: 42,
    activities: ['Fotografie', 'Workshops', 'Exposities'],
  },
  {
    id: '2',
    name: 'Boekenclub Hellendoorn',
    type: 'hobby',
    description: 'Maandelijkse bijeenkomsten om boeken te bespreken',
    members: 28,
    activities: ['Lezen', 'Discussies', 'Auteurslezingen'],
  },
  {
    id: '3',
    name: 'Koor Harmonie',
    type: 'hobby',
    description: 'Gemengd koor met wekelijkse repetities',
    members: 55,
    activities: ['Zingen', 'Optredens', 'Uitwisselingen'],
  },
];

export const events: Event[] = [
  {
    id: '1',
    title: 'Nieuwjaarsreceptie Gemeente',
    date: '2025-01-20',
    time: '14:00 - 17:00',
    location: 'Gemeentehuis',
    description: 'Jaarlijkse nieuwjaarsreceptie voor alle inwoners',
    category: 'Gemeente',
  },
  {
    id: '2',
    title: 'Wintermarkt',
    date: '2025-01-25',
    time: '10:00 - 16:00',
    location: 'Dorpsplein',
    description: 'Gezellige wintermarkt met lokale ondernemers en kraampjes',
    category: 'Evenement',
  },
  {
    id: '3',
    title: 'Sportclinic Voetbal',
    date: '2025-02-05',
    time: '13:00 - 15:00',
    location: 'Sportpark',
    description: 'Gratis voetbalclinic voor kinderen 8-12 jaar',
    category: 'Sport',
  },
  {
    id: '4',
    title: 'Themamiddag Duurzaamheid',
    date: '2025-02-10',
    time: '19:00 - 21:00',
    location: 'Bibliotheek',
    description: 'Informatieavond over duurzaam wonen en energiebesparing',
    category: 'Gemeente',
  },
];

export const companies: Company[] = [
  {
    id: '1',
    name: 'Bakkerij van Dam',
    category: 'Horeca',
    description: 'Ambachtelijke bakkerij met verse producten',
    openingHours: 'Ma-Za: 07:00-18:00, Zo: 08:00-13:00',
    hasVacancies: false,
  },
  {
    id: '2',
    name: 'Supermarkt Plus',
    category: 'Retail',
    description: 'Dagelijkse boodschappen en verse producten',
    openingHours: 'Ma-Za: 08:00-20:00, Zo: 10:00-18:00',
    hasVacancies: true,
    vacancies: ['Vakkenvuller (16 uur)', 'Kassamedewerker (20 uur)'],
  },
  {
    id: '3',
    name: 'Café De Dorpskroeg',
    category: 'Horeca',
    description: 'Gezellig dorpscafé met terras',
    openingHours: 'Ma-Do: 16:00-00:00, Vr-Zo: 12:00-01:00',
    hasVacancies: true,
    vacancies: ['Weekendhulp bediening'],
  },
  {
    id: '4',
    name: 'Kapsalon Knip & Stijl',
    category: 'Diensten',
    description: 'Moderne kapsalon voor dames en heren',
    openingHours: 'Di-Vr: 09:00-18:00, Za: 09:00-16:00',
    hasVacancies: false,
  },
  {
    id: '5',
    name: 'Fietsenmaker Hellendoorn',
    category: 'Diensten',
    description: 'Reparatie en verkoop van fietsen',
    openingHours: 'Ma-Vr: 09:00-17:30, Za: 09:00-15:00',
    hasVacancies: false,
  },
];

export const notifications = [
  {
    id: '1',
    title: 'Nieuwe aankondiging',
    message: 'Werkzaamheden Hoofdstraat zijn gepland',
    date: '2025-01-12',
    read: false,
  },
  {
    id: '2',
    title: 'Evenement binnenkort',
    message: 'Nieuwjaarsreceptie op 20 januari',
    date: '2025-01-11',
    read: false,
  },
  {
    id: '3',
    title: 'Nieuw bericht op Prikbord',
    message: 'Jan heeft een bericht geplaatst',
    date: '2025-01-11',
    read: true,
  },
];

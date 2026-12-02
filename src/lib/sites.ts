export const SITE = 'https://www.e-overzicht.nl';
export const NAME = 'E-overzicht.nl';

export interface Link { label: string; href: string }
export interface Site {
  key: string;
  naam: string;
  url: string;
  kleur: string;
  kort: string;
  intro: string;
  rubrieken: Link[];
  populair: Link[];
}

export const SITES: Site[] = [
  {
    key: 'aanmaken',
    naam: 'E-aanmaken.nl',
    url: 'https://www.e-aanmaken.nl',
    kleur: '#14304a',
    kort: 'Mail en social media',
    intro: 'Stap voor stap een e-mailadres of social media account aanmaken, inloggen bij je webmail of een account weer verwijderen. Geschreven voor iedereen, ook als je niet vaak achter de computer zit.',
    rubrieken: [
      { label: 'E-mail', href: '/mail/' },
      { label: 'Webmails', href: '/webmails/' },
      { label: 'Social media', href: '/social-media/' },
    ],
    populair: [
      { label: 'Gmail aanmaken', href: '/gmail-aanmaken/' },
      { label: 'Hotmail aanmaken', href: '/hotmail-aanmaken/' },
      { label: 'Oude Hotmail inloggen', href: '/oude-hotmail-inloggen/' },
      { label: 'KPN webmail', href: '/kpn-webmail/' },
      { label: 'Ziggo webmail', href: '/ziggo-webmail/' },
      { label: 'Instagram account verwijderen', href: '/instagram-account-verwijderen/' },
      { label: 'Facebook gehackt', href: '/facebook-gehackt/' },
      { label: 'WhatsApp op de computer', href: '/whatsapp-op-computer/' },
    ],
  },
  {
    key: 'downloaden',
    naam: 'E-downloaden.nl',
    url: 'https://www.e-downloaden.nl',
    kleur: '#1d5f3a',
    kort: "Programma's en apps",
    intro: "Waar je populaire programma's en apps veilig en officieel downloadt, wat ze kosten en hoe je ze installeert. Zonder omwegen via dubieuze downloadsites.",
    rubrieken: [
      { label: 'Browsers', href: '/browsers/' },
      { label: 'Office', href: '/office/' },
      { label: 'Social', href: '/social/' },
      { label: "Programma's", href: '/programmas/' },
      { label: 'Virusscanners', href: '/virusscanners/' },
    ],
    populair: [
      { label: 'Chrome downloaden', href: '/chrome-downloaden/' },
      { label: 'WhatsApp downloaden', href: '/whatsapp-downloaden/' },
      { label: 'Word downloaden', href: '/word-downloaden/' },
      { label: 'Adobe Reader downloaden', href: '/adobe-reader-downloaden/' },
      { label: 'VLC downloaden', href: '/vlc-downloaden/' },
      { label: 'Zoom downloaden', href: '/zoom-download/' },
      { label: 'Minecraft downloaden', href: '/minecraft-download/' },
      { label: 'Veilig downloaden: zo doe je dat', href: '/veilig-downloaden/' },
    ],
  },
  {
    key: 'datums',
    naam: 'E-datums.nl',
    url: 'https://www.e-datums.nl',
    kleur: '#7a3b12',
    kort: 'Weeknummers, vakanties en feestdagen',
    intro: 'Welke week is het, wanneer is de zomervakantie in jouw regio en op welke dag valt Pasen? Met kalenders om te printen en tools om met datums te rekenen.',
    rubrieken: [
      { label: 'Weeknummers', href: '/weeknummers/' },
      { label: 'Schoolvakanties', href: '/schoolvakanties/' },
      { label: 'Feestdagen', href: '/feestdagen/' },
      { label: 'Jaarkalenders', href: '/jaarkalenders/' },
    ],
    populair: [
      { label: 'Welke week is het?', href: '/weeknummers/' },
      { label: 'Schoolvakanties 2026-2027', href: '/schoolvakanties-2026-2027/' },
      { label: 'Feestdagen 2027', href: '/feestdagen-2027/' },
      { label: 'Kalender 2027', href: '/kalender-2027/' },
      { label: 'Aftellen naar een datum', href: '/aftellen/' },
      { label: 'Werkdagen berekenen', href: '/werkdagen-berekenen/' },
      { label: 'Dagen tussen twee datums', href: '/dagen-tussen-datums/' },
      { label: 'Zomertijd en wintertijd', href: '/zomertijd-en-wintertijd/' },
    ],
  },
  {
    key: 'verjaardagen',
    naam: 'E-verjaardagen.nl',
    url: 'https://www.e-verjaardagen.nl',
    kleur: '#7c2350',
    kort: 'Leeftijd en verjaardagen',
    intro: 'Reken je leeftijd uit tot op de dag, zie welke bekende Nederlanders vandaag jarig zijn en maak een verjaardagskalender voor op de wc.',
    rubrieken: [
      { label: 'Leeftijd berekenen', href: '/leeftijd-berekenen/' },
      { label: 'Jarig vandaag', href: '/jarig-vandaag/' },
      { label: 'Bekende Nederlanders', href: '/bekende-nederlanders/' },
    ],
    populair: [
      { label: 'Leeftijd berekenen', href: '/leeftijd-berekenen/' },
      { label: 'Hoe oud ben ik?', href: '/hoe-oud-ben-ik/' },
      { label: 'Wie is er vandaag jarig?', href: '/jarig-vandaag/' },
      { label: 'Verjaardagskalender maken', href: '/verjaardagskalender-maken/' },
      { label: 'Verjaardagen van bekende Nederlanders', href: '/bekende-nederlanders/' },
    ],
  },
];

export const abs = (s: Site, href: string) => s.url + href;

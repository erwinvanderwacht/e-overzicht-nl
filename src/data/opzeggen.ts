// Hoofdstuk 2: Opzeggen. Gegevens nagelopen op de officiële opzegpagina's op 3 december 2026.
import type { QA } from './inloggen';

export interface Opzeg {
  slug: string;
  naam: string;
  groep: 'loterij' | 'streaming' | 'telecom' | 'overig';
  kort: string;
  url: string;          // officiële opzegpagina
  urlLabel: string;
  manieren: { hoe: string; detail: string }[];
  stappen: string[];
  letop: string[];
  faq: QA[];
}

const STREAM_LETOP = [
  'Betaal je via de App Store (iPhone) of Google Play, dan zeg je op in de abonnementen van je telefoon en niet bij de dienst zelf.',
  'De app verwijderen of uitloggen is geen opzegging. Je blijft dan gewoon betalen.',
];
const STREAM_FAQ = (naam: string): QA[] => [
  { v: `Kan ik ${naam} na het opzeggen nog gebruiken?`, a: 'Meestal wel, tot het einde van de periode waarvoor je al hebt betaald. Daarna stopt je abonnement vanzelf.' },
  { v: 'Krijg ik geld terug?', a: 'Nee, voor een lopende maand krijg je meestal niets terug. Je betaalt alleen niet meer voor de volgende periode.' },
];

const streaming = (slug: string, naam: string, url: string, label: string, extra?: string): Opzeg => ({
  slug, naam, groep: 'streaming',
  kort: `Je zegt ${naam} op via de accountinstellingen op de website, onder Abonnement. Je kunt kijken tot het einde van de periode waarvoor je al hebt betaald.`,
  url, urlLabel: label,
  manieren: [
    { hoe: 'Online', detail: `Log in op ${label} in de browser, ga naar je account en kies bij Abonnement voor Opzeggen.` },
    { hoe: 'Via je telefoon', detail: 'Alleen als je via de App Store of Google Play betaalt: zeg op in de abonnementen van je telefoon.' },
  ],
  stappen: [`Log in op ${label} op een computer of in de browser van je telefoon.`, 'Open je account of profiel.', 'Kies Abonnement en daarna Opzeggen. De precieze naam van de knop verschilt soms per apparaat.', 'Bevestig de opzegging en bewaar de bevestigingsmail.'],
  letop: extra ? [extra, ...STREAM_LETOP] : STREAM_LETOP,
  faq: STREAM_FAQ(naam),
});

export const OPZEGGEN: Opzeg[] = [
  // ---------- Loterijen
  {
    slug: 'vriendenloterij', naam: 'VriendenLoterij', groep: 'loterij',
    kort: 'Je zegt de VriendenLoterij op via Mijn VriendenLoterij, door gratis te bellen naar 088 020 10 57 of met een brief. Per e-mail opzeggen kan niet.',
    url: 'https://www.vriendenloterij.nl/over-opzeggen', urlLabel: 'vriendenloterij.nl/over-opzeggen',
    manieren: [
      { hoe: 'Online', detail: 'Log in op Mijn VriendenLoterij en stop je deelname. Heb je nog geen account, dan maak je dat eerst aan.' },
      { hoe: 'Bellen', detail: '088 020 10 57 (gratis). Je opzegging wordt direct verwerkt.' },
      { hoe: 'Brief', detail: 'Stuur een brief naar de afdeling Ledenservice. Het adres staat op de opzegpagina.' },
    ],
    stappen: ['Zoek je lotnummer of klantnummer op; dat staat op je bankafschrift en in de mails.', 'Kies een manier: online, bellen of een brief.', 'Geef aan dat je je deelname wilt stoppen.', 'Controleer daarna je bankrekening of er geen nieuwe afschrijving meer volgt.'],
    letop: ['Opzeggen per e-mail wordt niet geaccepteerd.', 'Speel je met meerdere loten, geef dan aan of je alles wilt stoppen.'],
    faq: [{ v: 'Hoe snel stopt de afschrijving?', a: 'Dat hangt af van het moment van opzeggen ten opzichte van de incassodatum. Ligt die dichtbij, dan kan er nog één afschrijving volgen.' }],
  },
  {
    slug: 'postcodeloterij', naam: 'Postcode Loterij', groep: 'loterij',
    kort: 'Je zegt de Postcode Loterij op via Mijn Postcode Loterij, door te bellen naar 088 020 1050 of met een brief.',
    url: 'https://www.postcodeloterij.nl/opzeggen', urlLabel: 'postcodeloterij.nl/opzeggen',
    manieren: [
      { hoe: 'Online', detail: 'Stop je deelname via Mijn Postcode Loterij. Geen account? Maak er eerst een aan.' },
      { hoe: 'Bellen', detail: '088 020 1050. Je opzegging wordt direct verwerkt.' },
      { hoe: 'Brief', detail: 'Stuur een brief naar de klantenservice. Het adres staat op de opzegpagina.' },
    ],
    stappen: ['Houd je postcode, huisnummer en lotnummer bij de hand.', 'Kies online, bellen of een brief.', 'Zeg alle loten op die je wilt stoppen, ook Premium of Plus.', 'Bewaar de bevestiging.'],
    letop: ['Een lot hoort bij je adres. Verhuis je, geef dan je nieuwe adres door of zeg op.'],
    faq: [{ v: 'Kan ik tijdelijk stoppen?', a: 'Vraag het aan de klantenservice. Vaak kun je ook minder loten of minder trekkingen kiezen in plaats van helemaal stoppen.' }],
  },
  {
    slug: 'staatsloterij', naam: 'Staatsloterij', groep: 'loterij',
    kort: 'Een Staatsloterij-abonnement zeg je op via Mijn Staatsloterij, met het opzegformulier, door te bellen naar 070 550 08 06 of per brief.',
    url: 'https://www.staatsloterij.nl/abonnement-opzeggen', urlLabel: 'staatsloterij.nl/abonnement-opzeggen',
    manieren: [
      { hoe: 'Online', detail: 'Via Mijn Staatsloterij, of zonder inloggen met het algemene opzegformulier.' },
      { hoe: 'Bellen', detail: '070 550 08 06, maandag tot en met vrijdag van 9.00 tot 19.00 uur (gebruikelijke kosten).' },
      { hoe: 'Brief', detail: 'Klantenservice Staatsloterij, Postbus 818, 2700 AV Zoetermeer. Reken op ongeveer 10 werkdagen verwerkingstijd.' },
    ],
    stappen: ['Kies of je wilt opzeggen of alleen wijzigen, bijvoorbeeld minder loten of minder trekkingen.', 'Log in op Mijn Staatsloterij of gebruik het opzegformulier.', 'Bevestig je opzegging.'],
    letop: ['Losse loten van een verkooppunt hoef je niet op te zeggen; dit gaat alleen over een abonnement.'],
    faq: [],
  },
  // ---------- Streaming en abonnementen
  {
    slug: 'netflix', naam: 'Netflix', groep: 'streaming',
    kort: 'Je zegt Netflix op via de pagina Je lidmaatschap beheren in je account. Je kunt kijken tot het einde van je factureringsperiode.',
    url: 'https://www.netflix.com/cancelplan', urlLabel: 'netflix.com/cancelplan',
    manieren: [
      { hoe: 'Online', detail: 'Ga naar Je lidmaatschap beheren, klik op Opzeggen en daarna op Opzegging voltooien.' },
      { hoe: 'Via een partner', detail: 'Betaal je Netflix via je provider of de App Store, dan zeg je daar op.' },
    ],
    stappen: ['Log in op netflix.com.', 'Ga naar Je lidmaatschap beheren.', 'Klik op Opzeggen.', 'Klik op Opzegging voltooien. Je krijgt een bevestiging per mail.'],
    letop: ['Uitloggen of de app verwijderen is geen opzegging.', 'Zie je geen knop om op te zeggen, dan betaal je via een partner. Zeg dan daar op.'],
    faq: [{ v: 'Blijven mijn profielen bewaard?', a: 'Ja, Netflix bewaart je kijkgeschiedenis en profielen nog een tijd. Start je opnieuw, dan staan ze er weer.' }],
  },
  {
    slug: 'spotify', naam: 'Spotify Premium', groep: 'streaming',
    kort: 'Je zegt Spotify Premium op via Je abonnement beheren op je accountpagina. Daarna houd je Premium tot je volgende factuurdatum en ga je over op Spotify Free.',
    url: 'https://support.spotify.com/nl/article/cancel-premium/', urlLabel: 'support.spotify.com',
    manieren: [{ hoe: 'Online', detail: 'Ga naar Je abonnement beheren en kies Abonnement opzeggen.' }],
    stappen: ['Log in op spotify.com in de browser (niet in de app).', 'Ga naar je account en kies Je abonnement beheren.', 'Klik op Abonnement opzeggen en bevestig.'],
    letop: ['Zeg je op tijdens een gratis proefperiode, dan ga je meteen over op Free en kun je de proef niet opnieuw starten.', 'Bij Family of Duo zegt alleen de beheerder op.'],
    faq: [{ v: 'Ben ik mijn playlists kwijt?', a: 'Nee. Met een gratis account houd je je playlists en opgeslagen muziek.' }],
  },
  streaming('videoland', 'Videoland', 'https://www.videoland.com/nl/', 'videoland.com'),
  streaming('disney-plus', 'Disney+', 'https://www.disneyplus.com/nl-nl', 'disneyplus.com'),
  streaming('viaplay', 'Viaplay', 'https://viaplay.nl/', 'viaplay.nl', 'Neem je Viaplay af via je tv-provider, zeg dan op bij die provider.'),
  streaming('hbo-max', 'HBO Max', 'https://www.hbomax.com/nl/nl', 'hbomax.com', 'Heb je HBO Max via een bundel met je provider, dan zeg je op bij die provider.'),
  streaming('amazon-prime', 'Amazon Prime', 'https://www.amazon.nl/', 'amazon.nl', 'Prime Video en het Prime-lidmaatschap horen bij elkaar. Zeg je Prime op, dan stopt ook Prime Video.'),
  streaming('nlziet', 'NLZIET', 'https://www.nlziet.nl/', 'nlziet.nl'),
  streaming('skyshowtime', 'SkyShowtime', 'https://www.skyshowtime.com/nl', 'skyshowtime.com'),
  streaming('storytel', 'Storytel', 'https://www.storytel.com/nl', 'storytel.com'),
  // ---------- Telecom
  {
    slug: 'ziggo', naam: 'Ziggo', groep: 'telecom',
    kort: 'Je zegt Ziggo online op via ziggo.nl/opzeggen of je belt 088 121 28 12. Na de eerste contractperiode geldt een opzegtermijn van maximaal één maand.',
    url: 'https://www.ziggo.nl/opzeggen', urlLabel: 'ziggo.nl/opzeggen',
    manieren: [
      { hoe: 'Online', detail: 'Via ziggo.nl/opzeggen, na inloggen met je Ziggo-account.' },
      { hoe: 'Bellen', detail: '088 121 28 12 (normaal tarief).' },
    ],
    stappen: ['Kijk in Mijn Ziggo wanneer je contract afloopt.', 'Ga naar ziggo.nl/opzeggen en kies het abonnement.', 'Lever na het einde je apparatuur in volgens de instructies die je krijgt.'],
    letop: ['Stap je over naar een andere provider, dan regelt die vaak de opzegging voor je.', 'Je Ziggo-mailbox blijft na het opzeggen nog ongeveer zes maanden bestaan.'],
    faq: [{ v: 'Moet ik mijn modem terugsturen?', a: 'Ja, gehuurde apparatuur lever je in. Doe je dat niet, dan kan Ziggo kosten rekenen.' }],
  },
  {
    slug: 'kpn', naam: 'KPN', groep: 'telecom',
    kort: 'Je zegt KPN online op met het opzegformulier per product. Je logt daarvoor in met je KPN ID.',
    url: 'https://www.kpn.com/service/administratie/opzeggen', urlLabel: 'kpn.com/service/administratie/opzeggen',
    manieren: [
      { hoe: 'Online', detail: 'Kies het abonnement (Thuis, Mobiel, XS4ALL, Digitenne of Vast Bellen), log in met je KPN ID en vul het opzegformulier in.' },
      { hoe: 'Bellen', detail: 'Via de klantenservice van KPN; het nummer staat op kpn.com bij Contact.' },
    ],
    stappen: ['Ga naar de opzegpagina van KPN.', 'Kies het abonnement dat je wilt opzeggen.', 'Log in met je KPN ID.', 'Vul het opzegformulier in en bewaar de bevestiging.'],
    letop: ['Voor opzeggen na een overlijden of bij emigratie heeft KPN aparte formulieren.'],
    faq: [],
  },
  {
    slug: 'odido', naam: 'Odido', groep: 'telecom',
    kort: 'Je zegt Odido op na het einde van je contract. De einddatum zie je in Mijn Odido of de Odido App; daar kies je ook welk abonnement je opzegt.',
    url: 'https://www.odido.nl/service/abonnement/opzeggen', urlLabel: 'odido.nl/service/abonnement/opzeggen',
    manieren: [
      { hoe: 'Online', detail: 'Via de opzegpagina, per abonnement: Mobiel, Internet en/of TV of Klik&Klaar Internet.' },
      { hoe: 'Bellen', detail: 'Kom je er niet uit, bel dan de klantenservice van Odido.' },
    ],
    stappen: ['Bekijk in Mijn Odido wanneer je contract afloopt.', 'Kies op de opzegpagina het abonnement.', 'Volg de stappen en bewaar de bevestiging.'],
    letop: ['Heb je Klantvoordeel, kijk dan eerst of er een verlengaanbod is. Na opzeggen vervalt de korting.'],
    faq: [],
  },
  // ---------- Overig
  {
    slug: 'anwb', naam: 'ANWB', groep: 'overig',
    kort: 'Je zegt je ANWB-lidmaatschap op via de opzegpagina op anwb.nl. Wegenwacht en lidmaatschap kun je ook los van elkaar opzeggen.',
    url: 'https://www.anwb.nl/lidmaatschap/opzeggen', urlLabel: 'anwb.nl/lidmaatschap/opzeggen',
    manieren: [{ hoe: 'Online', detail: 'Volg de stappen op de opzegpagina van de ANWB.' }],
    stappen: ['Bepaal wat je wilt stoppen: alleen de Wegenwacht, of ook het lidmaatschap.', 'Ga naar de opzegpagina en log in.', 'Bevestig je opzegging.'],
    letop: ['Zeg je alleen de Wegenwacht op, dan kun je lid blijven voor € 17,75 per jaar en houd je je ledenvoordeel.'],
    faq: [],
  },
  {
    slug: 'basic-fit', naam: 'Basic-Fit', groep: 'overig',
    kort: 'Je zegt Basic-Fit online zelf op, of bij de oranje selfservicekiosk in een club. Tot de opzegdatum kun je je opzegging nog annuleren.',
    url: 'https://www.basic-fit.com/nl-nl/opzeggen', urlLabel: 'basic-fit.com/nl-nl/opzeggen',
    manieren: [
      { hoe: 'Online', detail: 'Via de opzegpagina op basic-fit.com.' },
      { hoe: 'In de club', detail: 'Bij de oranje selfservicekiosk.' },
    ],
    stappen: ['Ga naar de opzegpagina of naar de kiosk in een club.', 'Log in en kies Lidmaatschap opzeggen.', 'Noteer de opzegdatum die je te zien krijgt.'],
    letop: ['Twijfel je? Je kunt je lidmaatschap ook pauzeren in plaats van opzeggen.'],
    faq: [],
  },
];

export const OGROEPEN: Record<Opzeg['groep'], string> = {
  loterij: 'Loterijen', streaming: 'Streaming en abonnementen', telecom: 'Internet en telefoon', overig: 'Overig',
};

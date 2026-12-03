// Hoofdstuk 1: Inloggen. Alle links nagelopen op 3 december 2026 (officiële domeinen).
export interface QA { v: string; a: string }
export interface Inlog {
  slug: string;
  naam: string;          // zoals in de titel: "Hotmail"
  groep: 'mail' | 'overheid' | 'bank' | 'zorg' | 'energie' | 'telecom' | 'apps';
  kort: string;          // antwoord in 1 à 2 zinnen
  url: string;           // officiële inlogpagina
  urlLabel: string;
  methode: string[];     // waarmee je inlogt
  stappen: string[];
  vergeten?: { label: string; url: string };
  problemen: QA[];
  faq: QA[];
  gids?: string;         // uitgebreide gids op een e-site
}

const DIGID_PROBLEMEN: QA[] = [
  { v: 'Je DigiD werkt niet of je bent je gegevens kwijt', a: 'Vraag via digid.nl een nieuwe DigiD of herstelcode aan. Die komt per brief naar je huisadres, dus reken op een paar werkdagen.' },
  { v: 'De DigiD app geeft een foutmelding', a: 'Controleer of de app is bijgewerkt en of je internet hebt. Lukt het daarna nog niet, log dan in met sms-controle als je die hebt ingesteld.' },
];

export const INLOGGEN: Inlog[] = [
  // ---------- Mail
  {
    slug: 'hotmail', naam: 'Hotmail', groep: 'mail',
    kort: 'Hotmail heet tegenwoordig Outlook. Je logt in op outlook.live.com met je hotmail.com- of outlook.com-adres en het wachtwoord van je Microsoft-account.',
    url: 'https://outlook.live.com/', urlLabel: 'outlook.live.com',
    methode: ['E-mailadres (eindigt op @hotmail.com, @live.nl of @outlook.com)', 'Wachtwoord, of een code uit de Microsoft Authenticator-app'],
    stappen: ['Ga naar outlook.live.com en kies Aanmelden.', 'Typ je volledige Hotmail-adres en klik op Volgende.', 'Vul je wachtwoord in, of keur de melding goed in de Authenticator-app.', 'Kies of je aangemeld wilt blijven. Doe dat alleen op je eigen computer.'],
    vergeten: { label: 'Wachtwoord herstellen bij Microsoft', url: 'https://account.live.com/password/reset' },
    problemen: [
      { v: 'Microsoft zegt dat het account niet bestaat', a: 'Een account waarop je twee jaar niet hebt ingelogd, kan Microsoft verwijderen. Het adres is dan meestal niet terug te halen.' },
      { v: 'Je krijgt de beveiligingscode niet', a: 'De code gaat naar het herstel-e-mailadres of telefoonnummer dat je ooit hebt opgegeven. Kijk ook in je spammap. Heb je daar geen toegang meer toe, vul dan het herstelformulier van Microsoft in.' },
    ],
    faq: [
      { v: 'Is Hotmail hetzelfde als Outlook?', a: 'Ja. Microsoft heeft Hotmail in 2013 omgezet naar Outlook.com. Je oude Hotmail-adres blijft gewoon werken.' },
      { v: 'Kost inloggen bij Hotmail geld?', a: 'Nee, Outlook.com is gratis. Alleen extra opslag of Microsoft 365 is betaald.' },
    ],
    gids: 'https://www.e-aanmaken.nl/hotmail-inloggen/',
  },
  {
    slug: 'outlook', naam: 'Outlook', groep: 'mail',
    kort: 'Voor een privé-adres log je in op outlook.live.com. Krijg je Outlook via werk of school, dan log je in op outlook.office.com met het account van je organisatie.',
    url: 'https://outlook.live.com/', urlLabel: 'outlook.live.com',
    methode: ['Privé: je Microsoft-account (outlook.com, hotmail.com, live.nl)', 'Werk of school: het e-mailadres en wachtwoord dat je van je organisatie hebt gekregen'],
    stappen: ['Bepaal eerst welk soort account je hebt: privé of via werk of school.', 'Privé: ga naar outlook.live.com. Werk of school: ga naar outlook.office.com.', 'Vul je e-mailadres in en daarna je wachtwoord.', 'Bevestig eventueel met de Authenticator-app of een sms-code.'],
    vergeten: { label: 'Wachtwoord herstellen bij Microsoft', url: 'https://account.live.com/password/reset' },
    problemen: [
      { v: 'Je zakelijke wachtwoord werkt niet', a: 'Dat wachtwoord beheert je werkgever of school. Microsoft kan het niet voor je herstellen; neem contact op met de ICT-afdeling.' },
      { v: 'Je komt steeds op de verkeerde pagina uit', a: 'Je browser onthoudt soms je werkaccount. Open een privévenster en log opnieuw in.' },
    ],
    faq: [
      { v: 'Wat is het verschil tussen Outlook en Outlook.com?', a: 'Outlook.com is de gratis webmail. Outlook is ook de naam van het programma op je computer, waarmee je allerlei mailadressen kunt lezen.' },
    ],
  },
  {
    slug: 'gmail', naam: 'Gmail', groep: 'mail',
    kort: 'Je logt in op mail.google.com met je Gmail-adres en het wachtwoord van je Google-account. Op je telefoon gebruik je de Gmail-app.',
    url: 'https://mail.google.com/', urlLabel: 'mail.google.com',
    methode: ['Gmail-adres of telefoonnummer van je Google-account', 'Wachtwoord, passkey of bevestiging op je telefoon'],
    stappen: ['Ga naar mail.google.com.', 'Vul je e-mailadres in en klik op Volgende.', 'Vul je wachtwoord in, of gebruik de passkey of de melding op je telefoon.', 'Je inbox opent. Klaar.'],
    vergeten: { label: 'Google-account herstellen', url: 'https://accounts.google.com/signin/recovery' },
    problemen: [
      { v: 'Google vraagt om een telefoon die je niet meer hebt', a: 'Kies bij het herstellen voor Probeer een andere manier. Google kan je ook controleren via je herstel-e-mailadres.' },
      { v: 'Je account is verwijderd', a: 'Google verwijdert accounts die twee jaar niet zijn gebruikt. Daarna kun je het adres niet meer terughalen.' },
    ],
    faq: [
      { v: 'Kan ik met meerdere Gmail-accounts tegelijk inloggen?', a: 'Ja. Klik rechtsboven op je profielfoto en kies Nog een account toevoegen. Je wisselt daarna met één klik.' },
    ],
    gids: 'https://www.e-aanmaken.nl/gmail-inloggen/',
  },
  {
    slug: 'kpn-webmail', naam: 'KPN webmail', groep: 'mail',
    kort: 'Mail van KPN, XS4ALL, Telfort, Hetnet en Planet lees je via de webmail van KPN. Sinds de overstap naar KPN Mail en Cloud log je in met je KPN ID.',
    url: 'https://webmail.kpnmail.nl/', urlLabel: 'webmail.kpnmail.nl',
    methode: ['Je KPN-mailadres (ook @xs4all.nl, @hetnet.nl, @planet.nl, @telfort.nl)', 'Wachtwoord, of je KPN ID met sms-controle na de verhuizing'],
    stappen: ['Ga naar webmail.kpnmail.nl.', 'Vul je volledige e-mailadres in.', 'Vul je wachtwoord in. Is je mail verhuisd, dan log je in met je KPN ID en bevestig je met een sms-code.', 'Je mailbox opent in de browser.'],
    vergeten: { label: 'Wachtwoord vergeten bij KPN', url: 'https://inloggen.kpn.com/wachtwoord/vergeten' },
    problemen: [
      { v: 'KPN vraagt om toestemming voor een verhuizing', a: 'KPN zet alle mailboxen over naar KPN Mail en Cloud. Geef toestemming via kpn.com/emailverhuizing. Daarna log je in met je KPN ID.' },
      { v: 'Je hebt geen KPN-abonnement meer', a: 'Een basismailbox blijft vaak bestaan, maar regels verschillen per merk. Kijk op kpn.com bij Mail of bel de klantenservice.' },
    ],
    faq: [
      { v: 'Werkt mijn @hetnet.nl-adres nog?', a: 'Ja, als je het in gebruik hebt gehouden. Je logt in via dezelfde KPN-webmail.' },
    ],
    gids: 'https://www.e-aanmaken.nl/kpn-webmail/',
  },
  {
    slug: 'ziggo-mail', naam: 'Ziggo mail', groep: 'mail',
    kort: 'Je leest je @ziggo.nl- of @upcmail.nl-adres op mail.ziggo.nl. Je logt in met het mailadres en het wachtwoord dat bij die mailbox hoort.',
    url: 'https://mail.ziggo.nl/', urlLabel: 'mail.ziggo.nl',
    methode: ['Je Ziggo-mailadres (@ziggo.nl, @upcmail.nl, @casema.nl, @home.nl)', 'Het wachtwoord van die mailbox'],
    stappen: ['Ga naar mail.ziggo.nl.', 'Vul je volledige Ziggo-mailadres in.', 'Vul het wachtwoord van de mailbox in.', 'Je mailbox opent.'],
    vergeten: { label: 'Mijn Ziggo (wachtwoord van mailbox wijzigen)', url: 'https://www.ziggo.nl/mijn-ziggo' },
    problemen: [
      { v: 'Het wachtwoord van je mailbox werkt niet', a: 'Je mailwachtwoord is iets anders dan het wachtwoord van Mijn Ziggo. Log in op Mijn Ziggo en stel bij je e-mailadressen een nieuw wachtwoord in.' },
      { v: 'Je hebt opgezegd bij Ziggo', a: 'Na het opzeggen houdt Ziggo je mailbox nog ongeveer zes maanden aan. Zet belangrijke mail op tijd over.' },
    ],
    faq: [
      { v: 'Hoeveel mailadressen krijg ik bij Ziggo?', a: 'Bij een internetabonnement kun je tot zes mailadressen aanmaken in Mijn Ziggo.' },
    ],
    gids: 'https://www.e-aanmaken.nl/ziggo-webmail/',
  },
  {
    slug: 'icloud', naam: 'iCloud', groep: 'mail',
    kort: 'Je logt in op icloud.com met je Apple-account (vroeger Apple ID). Daarna zie je je mail, foto\'s, bestanden en Zoek mijn.',
    url: 'https://www.icloud.com/', urlLabel: 'icloud.com',
    methode: ['E-mailadres of telefoonnummer van je Apple-account', 'Wachtwoord, plus een code die op je iPhone, iPad of Mac verschijnt'],
    stappen: ['Ga naar icloud.com en klik op Log in.', 'Vul het e-mailadres van je Apple-account in.', 'Vul je wachtwoord in.', 'Typ de zescijferige code die op je Apple-apparaat verschijnt.'],
    vergeten: { label: 'Apple-account herstellen', url: 'https://iforgot.apple.com/' },
    problemen: [
      { v: 'Je hebt geen Apple-apparaat bij de hand voor de code', a: 'Kies Geen verificatiecode ontvangen? en laat de code naar je vertrouwde telefoonnummer sturen.' },
    ],
    faq: [
      { v: 'Kan ik iCloud gebruiken op een Windows-computer?', a: 'Ja, via icloud.com in de browser of met de app iCloud voor Windows uit de Microsoft Store.' },
    ],
  },
  {
    slug: 'yahoo-mail', naam: 'Yahoo Mail', groep: 'mail',
    kort: 'Je logt in op mail.yahoo.com met je Yahoo-adres. Yahoo werkt het liefst zonder wachtwoord, met een code of een melding in de Yahoo Mail-app.',
    url: 'https://mail.yahoo.com/', urlLabel: 'mail.yahoo.com',
    methode: ['Yahoo-mailadres of gebruikersnaam', 'Wachtwoord, code per sms of bevestiging in de app'],
    stappen: ['Ga naar mail.yahoo.com en klik op Aanmelden.', 'Vul je Yahoo-adres in.', 'Kies hoe je je wilt aanmelden: wachtwoord of code.', 'Je inbox opent.'],
    vergeten: { label: 'Hulp bij aanmelden bij Yahoo', url: 'https://login.yahoo.com/forgot' },
    problemen: [
      { v: 'Je account is gedeactiveerd', a: 'Yahoo kan accounts sluiten die twaalf maanden niet zijn gebruikt. Log daarom af en toe in.' },
    ],
    faq: [],
  },
  // ---------- Overheid
  {
    slug: 'digid', naam: 'DigiD', groep: 'overheid',
    kort: 'Met DigiD log je in bij de overheid, zorgverzekeraars en pensioenfondsen. De makkelijkste en veiligste manier is de DigiD app.',
    url: 'https://mijn.digid.nl/', urlLabel: 'mijn.digid.nl',
    methode: ['DigiD app (aanbevolen)', 'Gebruikersnaam en wachtwoord, met of zonder sms-controle', 'Je identiteitsbewijs met chip, voor extra gevoelige zaken'],
    stappen: ['Klik bij de organisatie op Inloggen met DigiD.', 'Kies je inlogmethode, bijvoorbeeld de DigiD app.', 'Bij de app: scan de QR-code of open de app op dezelfde telefoon en vul je pincode in.', 'Je komt automatisch terug bij de organisatie.'],
    vergeten: { label: 'Hulp bij DigiD', url: 'https://www.digid.nl/' },
    problemen: DIGID_PROBLEMEN,
    faq: [
      { v: 'Hoe lang is een DigiD geldig?', a: 'Gebruik je DigiD drie jaar niet, dan vervalt hij. Je moet dan een nieuwe aanvragen.' },
      { v: 'Kan iemand anders voor mij inloggen?', a: 'Nee, je DigiD is persoonlijk. Iemand kan wel namens jou zaken regelen via DigiD Machtigen.' },
    ],
  },
  {
    slug: 'mijnoverheid', naam: 'MijnOverheid', groep: 'overheid',
    kort: 'Op mijn.overheid.nl log je in met DigiD. Je leest er post van de overheid in de Berichtenbox en ziet je persoonsgegevens, voertuigen en WOZ-waarde.',
    url: 'https://mijn.overheid.nl/', urlLabel: 'mijn.overheid.nl',
    methode: ['DigiD (app, sms of identiteitsbewijs)'],
    stappen: ['Ga naar mijn.overheid.nl en klik op Inloggen.', 'Kies Inloggen met DigiD.', 'Bevestig met de DigiD app of je gebruikersnaam en sms-code.', 'Je ziet je overzicht met de Berichtenbox.'],
    problemen: DIGID_PROBLEMEN,
    faq: [
      { v: 'Krijg ik een melding als er post is?', a: 'Ja, als je in MijnOverheid een e-mailadres opgeeft. Je krijgt dan een mail zodra er een nieuw bericht in de Berichtenbox staat. De mail zelf bevat nooit links om in te loggen.' },
    ],
  },
  {
    slug: 'belastingdienst', naam: 'Mijn Belastingdienst', groep: 'overheid',
    kort: 'In Mijn Belastingdienst doe je aangifte inkomstenbelasting en zie je je gegevens. Je logt in met DigiD. Toeslagen regel je apart in Mijn toeslagen.',
    url: 'https://www.belastingdienst.nl/wps/wcm/connect/nl/home/content/inloggen-mijn-belastingdienst', urlLabel: 'belastingdienst.nl',
    methode: ['DigiD (app, sms of identiteitsbewijs)'],
    stappen: ['Ga naar de inlogpagina van Mijn Belastingdienst.', 'Klik op Inloggen met DigiD.', 'Bevestig met de DigiD app of gebruikersnaam en sms-code.', 'Je ziet je persoonlijke pagina met aangiftes en aanslagen.'],
    problemen: [...DIGID_PROBLEMEN, { v: 'Je zoekt je btw-aangifte', a: 'Btw regel je als ondernemer in Mijn Belastingdienst Zakelijk, met eHerkenning of DigiD.' }],
    faq: [
      { v: 'Kan ik de aangifte voor mijn partner doen?', a: 'Ja, met een machtiging. Je partner geeft je toestemming via DigiD Machtigen of je gebruikt de machtigingscode van de Belastingdienst.' },
    ],
  },
  {
    slug: 'toeslagen', naam: 'Mijn toeslagen', groep: 'overheid',
    kort: 'Zorgtoeslag, huurtoeslag en kinderopvangtoeslag regel je in Mijn toeslagen, op mijn.toeslagen.nl. Je logt in met DigiD.',
    url: 'https://mijn.toeslagen.nl/', urlLabel: 'mijn.toeslagen.nl',
    methode: ['DigiD (app, sms of identiteitsbewijs)'],
    stappen: ['Ga naar mijn.toeslagen.nl.', 'Log in met DigiD.', 'Kies wat je wilt doen: toeslag aanvragen, wijziging doorgeven of je beschikking bekijken.', 'Controleer je inkomen voor dit jaar. Een te laag geschat inkomen leidt later tot terugbetalen.'],
    problemen: DIGID_PROBLEMEN,
    faq: [
      { v: 'Moet ik mijn inkomen elk jaar aanpassen?', a: 'Alleen als het verandert. Geef wijzigingen zo snel mogelijk door, dan voorkom je dat je achteraf moet terugbetalen.' },
    ],
  },
  {
    slug: 'uwv', naam: 'Mijn UWV', groep: 'overheid',
    kort: 'In Mijn UWV vraag je een uitkering aan, vul je je inkomstenopgave in en download je je verzekeringsbericht. Je logt in met DigiD.',
    url: 'https://mijn.uwv.nl/', urlLabel: 'mijn.uwv.nl',
    methode: ['DigiD (app, sms of identiteitsbewijs)'],
    stappen: ['Ga naar mijn.uwv.nl.', 'Log in met DigiD.', 'Op drukke momenten kom je eerst in een digitale wachtrij. Sluit dat venster niet.', 'Je ziet je dossier, uitkeringen en berichten.'],
    problemen: [...DIGID_PROBLEMEN, { v: 'Je staat lang in de wachtrij', a: 'Aan het begin van de maand is het druk door de inkomstenopgaven. Probeer het \'s avonds of later in de maand.' }],
    faq: [
      { v: 'Waar vind ik mijn verzekeringsbericht?', a: 'In Mijn UWV onder Persoonlijke gegevens. Daar download je het als pdf, bijvoorbeeld voor een hypotheek.' },
    ],
  },
  {
    slug: 'duo', naam: 'Mijn DUO', groep: 'overheid',
    kort: 'In Mijn DUO regel je studiefinanciering, je studieschuld en je studentenreisproduct. Je logt in met DigiD.',
    url: 'https://mijn.duo.nl/', urlLabel: 'mijn.duo.nl',
    methode: ['DigiD (app, sms of identiteitsbewijs)'],
    stappen: ['Ga naar mijn.duo.nl.', 'Log in met DigiD.', 'Kies wat je wilt regelen, zoals je lening of aflossing.'],
    problemen: DIGID_PROBLEMEN,
    faq: [
      { v: 'Ik woon in het buitenland. Hoe log ik in?', a: 'Heb je geen DigiD, dan kun je bij DUO een andere manier van inloggen aanvragen. Kijk op duo.nl bij Contact.' },
    ],
  },
  {
    slug: 'svb', naam: 'Mijn SVB', groep: 'overheid',
    kort: 'Bij Mijn SVB zie je je AOW, kinderbijslag en andere regelingen van de Sociale Verzekeringsbank. Je logt in met DigiD.',
    url: 'https://www.svb.nl/nl/mijnsvb', urlLabel: 'svb.nl/mijnsvb',
    methode: ['DigiD (app, sms of identiteitsbewijs)'],
    stappen: ['Ga naar svb.nl/mijnsvb.', 'Klik op Inloggen met DigiD.', 'Bekijk je betalingen of geef een wijziging door.'],
    problemen: DIGID_PROBLEMEN,
    faq: [
      { v: 'Wanneer wordt de AOW betaald?', a: 'De betaaldatums van de AOW staan op svb.nl en in Mijn SVB.' },
    ],
  },
  {
    slug: 'rdw', naam: 'Mijn RDW', groep: 'overheid',
    kort: 'Bij Mijn RDW zie je de voertuigen op jouw naam, je rijbewijsgegevens en de APK-datums. Je logt in met DigiD.',
    url: 'https://mijn.rdw.nl/', urlLabel: 'mijn.rdw.nl',
    methode: ['DigiD (app, sms of identiteitsbewijs)'],
    stappen: ['Ga naar mijn.rdw.nl.', 'Log in met DigiD.', 'Kies Mijn voertuigen of Mijn rijbewijs.'],
    problemen: DIGID_PROBLEMEN,
    faq: [
      { v: 'Kan ik hier ook een auto overschrijven?', a: 'Overschrijven doe je bij een RDW-erkend bedrijf of een postkantoor met RDW-loket. De tenaamstellingscode die je daarvoor nodig hebt, staat op je kentekencard.' },
    ],
  },
  // ---------- Bank
  {
    slug: 'ing', naam: 'ING', groep: 'bank',
    kort: 'Je logt in op Mijn ING via mijn.ing.nl of in de ING app. In de browser bevestig je met de app of met je gebruikersnaam, wachtwoord en sms-code.',
    url: 'https://mijn.ing.nl/', urlLabel: 'mijn.ing.nl',
    methode: ['ING app met je pincode of vingerafdruk', 'Gebruikersnaam en wachtwoord, bevestigd met de app'],
    stappen: ['Typ zelf mijn.ing.nl in de adresbalk. Klik nooit op een link in een mail of sms.', 'Kies inloggen met de app en scan de QR-code, of vul je gebruikersnaam en wachtwoord in.', 'Bevestig in de ING app.', 'Je ziet je rekeningen.'],
    problemen: [
      { v: 'Je bent je gebruikersnaam of wachtwoord kwijt', a: 'Vraag die op via ing.nl bij Inloggen. Je kunt ook een nieuwe app activeren met je identiteitsbewijs.' },
      { v: 'Je krijgt een sms of mail om in te loggen', a: 'ING stuurt nooit links om in te loggen. Verwijder het bericht en meld het bij ING.' },
    ],
    faq: [],
  },
  {
    slug: 'rabobank', naam: 'Rabobank', groep: 'bank',
    kort: 'Je bankiert bij de Rabobank via de Rabo App of Rabo Online Bankieren op rabobank.nl. In de browser log je in met de app of de Rabo Scanner.',
    url: 'https://www.rabobank.nl/', urlLabel: 'rabobank.nl',
    methode: ['Rabo App met je pincode of vingerafdruk', 'Rabo Scanner met je bankpas, voor de browser'],
    stappen: ['Ga naar rabobank.nl en klik rechtsboven op Inloggen.', 'Kies inloggen met de Rabo App en scan de code, of gebruik de Rabo Scanner.', 'Bevestig in de app of met de scanner.', 'Je ziet je rekeningen.'],
    problemen: [
      { v: 'Je hebt een nieuwe telefoon', a: 'Activeer de Rabo App opnieuw. Dat kan met je oude telefoon, met de Rabo Scanner of met je identiteitsbewijs.' },
    ],
    faq: [],
  },
  {
    slug: 'abn-amro', naam: 'ABN AMRO', groep: 'bank',
    kort: 'Je logt in op Mijn ABN AMRO via abnamro.nl of in de ABN AMRO app. In de browser bevestig je met de app of met een security key.',
    url: 'https://www.abnamro.nl/mijn-abnamro/authenticatie/inloggen/', urlLabel: 'abnamro.nl',
    methode: ['ABN AMRO app met je pincode of vingerafdruk', 'Security key (vroeger e.dentifier) met je bankpas'],
    stappen: ['Ga naar abnamro.nl en klik op Inloggen.', 'Scan de QR-code met de app, of gebruik je security key.', 'Bevestig de inlog.', 'Je ziet je rekeningen.'],
    problemen: [
      { v: 'Je app werkt niet op je nieuwe telefoon', a: 'Activeer de app opnieuw met je oude telefoon, je security key of je identiteitsbewijs.' },
    ],
    faq: [],
  },
  {
    slug: 'knab', naam: 'Knab', groep: 'bank',
    kort: 'Knab is een online bank. Je logt in via persoonlijk.knab.nl of in de Knab app.',
    url: 'https://persoonlijk.knab.nl/inloggen', urlLabel: 'persoonlijk.knab.nl',
    methode: ['Knab app', 'Gebruikersnaam en wachtwoord, bevestigd met de app'],
    stappen: ['Ga naar persoonlijk.knab.nl.', 'Log in en bevestig met de Knab app.', 'Je ziet je rekeningen.'],
    problemen: [{ v: 'Je kunt niet bellen met een kantoor', a: 'Knab heeft geen kantoren. Hulp krijg je via de app, de chat of de telefoon.' }],
    faq: [],
  },
  {
    slug: 'paypal', naam: 'PayPal', groep: 'bank',
    kort: 'Je logt in op paypal.com of in de PayPal-app met je e-mailadres en wachtwoord. Vaak vraagt PayPal ook een code per sms.',
    url: 'https://www.paypal.com/nl/signin', urlLabel: 'paypal.com',
    methode: ['E-mailadres of telefoonnummer', 'Wachtwoord, plus een sms-code of passkey'],
    stappen: ['Typ zelf paypal.com in de adresbalk en klik op Inloggen.', 'Vul je e-mailadres en wachtwoord in.', 'Vul de code in die je per sms krijgt.'],
    vergeten: { label: 'Wachtwoord vergeten bij PayPal', url: 'https://www.paypal.com/authflow/password-recovery/' },
    problemen: [{ v: 'Je krijgt een mail dat je account beperkt is', a: 'Dat is vaak phishing. Klik niet op links, maar log zelf in via paypal.com. Echte meldingen zie je ook daar.' }],
    faq: [],
  },
  // ---------- Zorg
  ...([
    ['cz', 'CZ', 'https://mijn.cz.nl/', 'mijn.cz.nl'],
    ['vgz', 'VGZ', 'https://www.vgz.nl/inloggen', 'vgz.nl/inloggen'],
    ['zilveren-kruis', 'Zilveren Kruis', 'https://www.zilverenkruis.nl/consumenten/mijn-zilveren-kruis', 'zilverenkruis.nl'],
    ['menzis', 'Menzis', 'https://www.menzis.nl/mijn', 'menzis.nl/mijn'],
    ['fbto', 'FBTO zorg', 'https://mijnzorg.fbto.nl/', 'mijnzorg.fbto.nl'],
    ['dsw', 'DSW', 'https://mijn.dsw.nl/', 'mijn.dsw.nl'],
  ] as const).map(([slug, naam, url, label]): Inlog => ({
    slug, naam, groep: 'zorg',
    kort: `In de persoonlijke omgeving van ${naam} declareer je rekeningen, zie je je eigen risico en download je je zorgpas. Je logt in met DigiD.`,
    url, urlLabel: label,
    methode: ['DigiD (app of sms-controle). Zorgverzekeraars vragen minimaal DigiD met sms of de app.'],
    stappen: [`Ga naar ${label}.`, 'Klik op Inloggen met DigiD.', 'Bevestig met de DigiD app of sms-code.', 'Declareer een nota of bekijk je verbruik van het eigen risico.'],
    problemen: [
      ...DIGID_PROBLEMEN,
      { v: 'Je wilt inloggen voor je kind', a: 'Kinderen tot 18 staan op de polis van een ouder. Je ziet hun declaraties gewoon in je eigen omgeving.' },
    ],
    faq: [
      { v: 'Kan ik ook declareren met de app?', a: `Ja, ${naam} heeft een app waarin je een foto van de nota maakt. Ook daar log je in met DigiD.` },
    ],
  })),
  // ---------- Energie
  ...([
    ['vattenfall', 'Vattenfall', 'Mijn Vattenfall', 'https://www.vattenfall.nl/klantenservice/mijn-vattenfall-inloggen/', 'vattenfall.nl'],
    ['eneco', 'Eneco', 'Mijn Eneco', 'https://www.eneco.nl/mijn-eneco/', 'eneco.nl/mijn-eneco'],
    ['essent', 'Essent', 'Mijn Essent', 'https://mijn.essent.nl/', 'mijn.essent.nl'],
    ['greenchoice', 'Greenchoice', 'Mijn Greenchoice', 'https://mijn.greenchoice.nl/', 'mijn.greenchoice.nl'],
    ['energiedirect', 'Energiedirect', 'Mijn Energiedirect', 'https://mijn.energiedirect.nl/', 'mijn.energiedirect.nl'],
  ] as const).map(([slug, naam, mijn, url, label]): Inlog => ({
    slug, naam, groep: 'energie',
    kort: `In ${mijn} pas je je termijnbedrag aan, geef je meterstanden door en bekijk je je jaarafrekening. Je logt in met je e-mailadres en wachtwoord, of in de app.`,
    url, urlLabel: label,
    methode: ['E-mailadres en wachtwoord', `De app van ${naam}`],
    stappen: [`Ga naar ${label}.`, 'Vul je e-mailadres en wachtwoord in.', 'Nog geen account? Maak er een aan met je klantnummer van de welkomstbrief of jaarafrekening.', 'Kies termijnbedrag, verbruik of facturen.'],
    vergeten: { label: 'Wachtwoord vergeten (via de inlogpagina)', url },
    problemen: [
      { v: 'Je klantnummer is onbekend', a: 'Het staat op je jaarafrekening, je welkomstbrief en in de mails van je energieleverancier.' },
      { v: 'Je hebt meerdere adressen', a: 'Elk adres heeft een eigen contract. In het account kun je wisselen tussen je adressen.' },
    ],
    faq: [
      { v: 'Moet ik zelf meterstanden doorgeven?', a: 'Met een slimme meter gaat het vanzelf. Met een oude meter vraagt je leverancier je er een paar keer per jaar om.' },
    ],
  })),
  // ---------- Telecom
  {
    slug: 'mijn-ziggo', naam: 'Mijn Ziggo', groep: 'telecom',
    kort: 'In Mijn Ziggo zie je je facturen, wijzig je je pakket en beheer je je mailadressen. Je logt in met je Ziggo-account.',
    url: 'https://www.ziggo.nl/mijn-ziggo', urlLabel: 'ziggo.nl/mijn-ziggo',
    methode: ['E-mailadres en wachtwoord van je Ziggo-account', 'Of de Mijn Ziggo-app'],
    stappen: ['Ga naar ziggo.nl/mijn-ziggo.', 'Vul het e-mailadres en wachtwoord van je account in.', 'Nog geen account? Kies Registreren en houd je klantnummer bij de hand.'],
    problemen: [{ v: 'Je verwart je account met je mailbox', a: 'Het wachtwoord van Mijn Ziggo is niet hetzelfde als dat van je @ziggo.nl-mailbox. Voor je mail gebruik je mail.ziggo.nl.' }],
    faq: [],
  },
  {
    slug: 'mijn-kpn', naam: 'MijnKPN', groep: 'telecom',
    kort: 'In MijnKPN regel je je abonnementen, facturen en gegevens. Je logt in met je KPN ID op inloggen.kpn.com of in de KPN app.',
    url: 'https://inloggen.kpn.com/', urlLabel: 'inloggen.kpn.com',
    methode: ['KPN ID (e-mailadres en wachtwoord)', 'De KPN app'],
    stappen: ['Ga naar inloggen.kpn.com.', 'Vul je KPN ID en wachtwoord in.', 'Bevestig eventueel met een sms-code.'],
    vergeten: { label: 'Wachtwoord vergeten bij KPN', url: 'https://inloggen.kpn.com/wachtwoord/vergeten' },
    problemen: [],
    faq: [],
  },
  {
    slug: 'mijn-odido', naam: 'Mijn Odido', groep: 'telecom',
    kort: 'Odido is de nieuwe naam van T-Mobile. In Mijn Odido of de Odido App zie je je verbruik, facturen en de einddatum van je contract.',
    url: 'https://www.odido.nl/login', urlLabel: 'odido.nl/login',
    methode: ['E-mailadres of telefoonnummer en wachtwoord', 'De Odido App'],
    stappen: ['Ga naar odido.nl/login.', 'Log in met je gegevens.', 'Kwijt? Kies Inloggegevens opvragen.'],
    vergeten: { label: 'Inloggegevens opvragen bij Odido', url: 'https://www.odido.nl/my/inloggegevens-opvragen' },
    problemen: [],
    faq: [{ v: 'Heeft Odido ook e-mail?', a: 'Nee, Odido heeft geen eigen maildienst. De oude T-Mobile Thuis-mail is gestopt.' }],
  },
  // ---------- Apps en diensten
  ...([
    ['netflix', 'Netflix', 'https://www.netflix.com/nl/login', 'netflix.com', 'Netflix-account (e-mailadres of telefoonnummer)', 'Je kunt ook inloggen met een eenmalige code per mail of sms, zonder wachtwoord.'],
    ['videoland', 'Videoland', 'https://www.videoland.com/nl/', 'videoland.com', 'Videoland-account (e-mailadres)', 'Op je tv kun je inloggen door een code te scannen met je telefoon.'],
    ['spotify', 'Spotify', 'https://accounts.spotify.com/nl/login', 'accounts.spotify.com', 'Spotify-account, of je Google-, Apple- of Facebook-account', 'Heb je je ooit aangemeld met Google, Apple of Facebook, kies dan ook nu die knop.'],
    ['bol', 'bol', 'https://www.bol.com/nl/nl/account/login/', 'bol.com', 'bol-account (e-mailadres)', 'Bestel je vaak? Met de bol-app blijf je ingelogd en zie je meteen je bestellingen.'],
    ['marktplaats', 'Marktplaats', 'https://www.marktplaats.nl/', 'marktplaats.nl', 'Marktplaats-account (e-mailadres)', 'Marktplaats vraagt soms om je identiteit te bevestigen voordat je mag verkopen.'],
    ['linkedin', 'LinkedIn', 'https://www.linkedin.com/login', 'linkedin.com', 'LinkedIn-account (e-mailadres of telefoonnummer)', 'Je kunt ook inloggen met je Google- of Apple-account als je die hebt gekoppeld.'],
    ['facebook', 'Facebook', 'https://www.facebook.com/', 'facebook.com', 'Facebook-account (e-mailadres of telefoonnummer)', 'Zet tweestapsverificatie aan, zodat een gestolen wachtwoord niet genoeg is.'],
    ['instagram', 'Instagram', 'https://www.instagram.com/', 'instagram.com', 'Instagram-account (gebruikersnaam, e-mailadres of telefoonnummer)', 'Is je account gehackt, ga dan naar instagram.com/hacked voor de herstelstappen.'],
    ['chatgpt', 'ChatGPT', 'https://chatgpt.com/', 'chatgpt.com', 'OpenAI-account, of je Google-, Microsoft- of Apple-account', 'Je kunt ChatGPT ook beperkt gebruiken zonder in te loggen.'],
    ['onedrive', 'OneDrive', 'https://onedrive.live.com/', 'onedrive.live.com', 'Microsoft-account (hetzelfde als je Hotmail of Outlook)', 'Via werk of school log je in op office.com met je zakelijke account.'],
    ['teams', 'Microsoft Teams', 'https://teams.microsoft.com/', 'teams.microsoft.com', 'Werk- of schoolaccount, of je privé Microsoft-account', 'In de browser werkt Teams het best in Edge of Chrome; op je telefoon gebruik je de Teams-app.'],
    ['canva', 'Canva', 'https://www.canva.com/login', 'canva.com', 'Canva-account (e-mailadres, Google, Apple of Microsoft)', 'Via school krijg je vaak gratis Canva voor Onderwijs; log dan in met je schoolaccount.'],
  ] as const).map(([slug, naam, url, label, acc, tip]): Inlog => ({
    slug, naam, groep: 'apps',
    kort: `Je logt in op ${label} of in de app van ${naam}, met je ${acc.split(' (')[0]}.`,
    url, urlLabel: label,
    methode: [acc],
    stappen: [`Ga naar ${label} of open de app van ${naam}.`, 'Klik op Inloggen.', 'Vul je e-mailadres en wachtwoord in, of kies de knop van het account waarmee je je hebt aangemeld.', tip],
    problemen: [
      { v: 'Wachtwoord vergeten', a: `Klik op de inlogpagina van ${naam} op Wachtwoord vergeten. Je krijgt dan een link per mail.` },
      { v: 'Je krijgt een mail met een inloglink die je niet hebt aangevraagd', a: 'Klik er niet op. Log zelf in via de officiële site en verander je wachtwoord als je twijfelt.' },
    ],
    faq: [],
  })),
];

export const GROEPEN: Record<Inlog['groep'], string> = {
  mail: 'E-mail', overheid: 'Overheid', bank: 'Bank en betalen', zorg: 'Zorgverzekeraars', energie: 'Energie', telecom: 'Internet en telefoon', apps: 'Apps en diensten',
};

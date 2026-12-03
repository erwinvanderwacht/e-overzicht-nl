// Hoofdstuk Aanmaken. Aanmeldpagina's nagelopen op 3 december 2026.
import type { QA } from './inloggen';

export interface Aanmaak {
  slug: string; naam: string; titel: string; groep: 'mail' | 'account' | 'social';
  kort: string; url: string; urlLabel: string;
  nodig: string[]; stappen: string[]; tips: string[]; faq: QA[];
}

const MAIL_FAQ: QA[] = [
  { v: 'Kost een e-mailadres geld?', a: 'Nee, Gmail, Outlook.com, Yahoo en Proton Mail hebben een gratis versie. Je betaalt alleen voor extra opslag of een eigen domeinnaam.' },
  { v: 'Kan ik later mijn e-mailadres veranderen?', a: 'Nee, het adres zelf kun je niet aanpassen. Je kunt wel een nieuw adres aanmaken en je mail laten doorsturen.' },
];

export const AANMAKEN: Aanmaak[] = [
  {
    slug: 'email', naam: 'E-mailadres', titel: 'E-mailadres aanmaken', groep: 'mail',
    kort: 'Een gratis e-mailadres maak je in een paar minuten aan bij Gmail, Outlook.com, Yahoo of Proton Mail. Je kiest een adres, een wachtwoord en een telefoonnummer om je account te beveiligen.',
    url: 'https://signup.live.com/', urlLabel: 'bijvoorbeeld signup.live.com (Outlook)',
    nodig: ['Een telefoonnummer voor de controlecode', 'Een adres dat je kunt onthouden, bijvoorbeeld voornaam.achternaam'],
    stappen: ['Kies een aanbieder: Gmail (Google), Outlook.com (Microsoft), Yahoo of Proton Mail.', 'Ga naar de aanmeldpagina van die aanbieder.', 'Kies je nieuwe adres. Is het bezet, voeg dan een cijfer of een punt toe.', 'Kies een sterk wachtwoord en vul je telefoonnummer in voor de code.', 'Stel een herstel-e-mailadres in, zodat je er later altijd weer in komt.'],
    tips: ['Gebruik je echte naam in het adres als je het voor sollicitaties of officiële zaken gebruikt.', 'Je adres bij je internetprovider (zoals @ziggo.nl) verdwijnt als je overstapt. Een gratis adres van Gmail of Outlook blijft.'],
    faq: [
      ...MAIL_FAQ,
      { v: 'Welke gratis mail is het best?', a: 'Gmail en Outlook.com zijn het makkelijkst en werken op elke telefoon. Proton Mail is de keuze als privacy voor je voorop staat.' },
    ],
  },
  {
    slug: 'gmail', naam: 'Gmail', titel: 'Gmail-account aanmaken', groep: 'mail',
    kort: 'Een Gmail-adres maak je aan door een Google-account te maken op accounts.google.com/signup. Daarmee kun je ook YouTube, Google Drive en de Play Store gebruiken.',
    url: 'https://accounts.google.com/signup', urlLabel: 'accounts.google.com/signup',
    nodig: ['Je naam en geboortedatum', 'Een telefoonnummer voor de controle'],
    stappen: ['Ga naar accounts.google.com/signup.', 'Vul je voor- en achternaam in.', 'Vul je geboortedatum en geslacht in.', 'Kies een Gmail-adres of laat Google er een voorstellen.', 'Kies een wachtwoord en bevestig je telefoonnummer met de code.', 'Ga akkoord met de voorwaarden. Je mailbox staat klaar op mail.google.com.'],
    tips: ['Op een Android-telefoon maak je het account ook aan via Instellingen, Google, Account toevoegen.'],
    faq: MAIL_FAQ,
  },
  {
    slug: 'outlook', naam: 'Outlook / Hotmail', titel: 'Outlook- of Hotmail-adres aanmaken', groep: 'mail',
    kort: 'Een nieuw adres op @outlook.com of @hotmail.com maak je aan op signup.live.com. Je krijgt dan meteen een Microsoft-account voor Windows, OneDrive en Teams.',
    url: 'https://signup.live.com/', urlLabel: 'signup.live.com',
    nodig: ['Een telefoonnummer of bestaand e-mailadres voor de controle'],
    stappen: ['Ga naar signup.live.com.', 'Typ het adres dat je wilt en kies @outlook.com of @hotmail.com.', 'Kies een wachtwoord.', 'Vul je naam, land en geboortedatum in.', 'Los de controle op en bevestig met de code. Je mailbox staat op outlook.live.com.'],
    tips: ['Microsoft sluit een mailbox die je een jaar niet hebt gebruikt. Log dus af en toe in.'],
    faq: MAIL_FAQ,
  },
  {
    slug: 'proton-mail', naam: 'Proton Mail', titel: 'Proton Mail-account aanmaken', groep: 'mail',
    kort: 'Proton Mail is versleutelde mail uit Zwitserland. Een gratis account maak je aan op account.proton.me.',
    url: 'https://account.proton.me/mail/signup', urlLabel: 'account.proton.me',
    nodig: ['Een gebruikersnaam en wachtwoord', 'Eventueel een herstel-e-mailadres'],
    stappen: ['Ga naar account.proton.me/mail/signup.', 'Kies het gratis abonnement.', 'Kies je gebruikersnaam en wachtwoord.', 'Bewaar de herstelzin die je krijgt op een veilige plek.'],
    tips: ['Ben je je wachtwoord kwijt zonder herstelmethode, dan kan Proton je oude mail niet terughalen. Stel dus een herstelmethode in.'],
    faq: [],
  },
  {
    slug: 'yahoo-mail', naam: 'Yahoo Mail', titel: 'Yahoo Mail-account aanmaken', groep: 'mail',
    kort: 'Een gratis Yahoo-adres maak je aan op login.yahoo.com/account/create.',
    url: 'https://login.yahoo.com/account/create', urlLabel: 'login.yahoo.com',
    nodig: ['Een telefoonnummer voor de controle'],
    stappen: ['Ga naar login.yahoo.com/account/create.', 'Vul je naam in en kies een adres.', 'Kies een wachtwoord en vul je geboortedatum in.', 'Bevestig met de code die je krijgt.'],
    tips: ['Yahoo sluit accounts die twaalf maanden niet zijn gebruikt.'],
    faq: [],
  },
  {
    slug: 'apple-account', naam: 'Apple-account', titel: 'Apple-account (Apple ID) aanmaken', groep: 'account',
    kort: 'Een Apple-account, vroeger Apple ID, maak je aan op je iPhone bij het instellen of via account.apple.com. Je hebt het nodig voor de App Store, iCloud en WhatsApp-back-ups op iPhone.',
    url: 'https://account.apple.com/account', urlLabel: 'account.apple.com',
    nodig: ['Een e-mailadres', 'Een telefoonnummer voor de tweestapscontrole'],
    stappen: ['Op een iPhone: open Instellingen en tik bovenaan op Log in.', 'Kies Heb je geen Apple-account? en volg de stappen.', 'In de browser: ga naar account.apple.com en kies Maak je Apple-account aan.', 'Vul je naam, geboortedatum, e-mailadres en wachtwoord in.', 'Bevestig je e-mailadres en telefoonnummer met de codes.'],
    tips: ['Een betaalmethode is niet verplicht. Kies Geen als je alleen gratis apps wilt.'],
    faq: [{ v: 'Is Apple-account hetzelfde als Apple ID?', a: 'Ja. Apple heeft de naam Apple ID in 2025 veranderd in Apple-account. Je bestaande gegevens blijven werken.' }],
  },
  {
    slug: 'google-account', naam: 'Google-account', titel: 'Google-account aanmaken', groep: 'account',
    kort: 'Met een Google-account gebruik je Gmail, YouTube, Google Drive en de Play Store. Je maakt het aan op accounts.google.com/signup, eventueel met een bestaand e-mailadres in plaats van een nieuw Gmail-adres.',
    url: 'https://accounts.google.com/signup', urlLabel: 'accounts.google.com/signup',
    nodig: ['Je naam en geboortedatum', 'Een telefoonnummer'],
    stappen: ['Ga naar accounts.google.com/signup.', 'Vul je naam en geboortedatum in.', 'Kies een nieuw Gmail-adres, of kies Gebruik je bestaande e-mailadres.', 'Kies een wachtwoord en bevestig met de code.'],
    tips: ['Voor kinderen jonger dan 16 maak je een account aan via Google Family Link.'],
    faq: [],
  },
  {
    slug: 'microsoft-account', naam: 'Microsoft-account', titel: 'Microsoft-account aanmaken', groep: 'account',
    kort: 'Een Microsoft-account heb je nodig voor Windows, Outlook.com, OneDrive, Xbox en Teams. Je maakt het aan op signup.live.com, met een nieuw of een bestaand e-mailadres.',
    url: 'https://signup.live.com/', urlLabel: 'signup.live.com',
    nodig: ['Een e-mailadres of telefoonnummer'],
    stappen: ['Ga naar signup.live.com.', 'Gebruik je bestaande e-mailadres, of kies Een nieuw e-mailadres opvragen.', 'Kies een wachtwoord.', 'Bevestig met de code die je per mail of sms krijgt.'],
    tips: ['Heb je al Hotmail of Outlook.com? Dan heb je al een Microsoft-account.'],
    faq: [],
  },
  {
    slug: 'paypal', naam: 'PayPal', titel: 'PayPal-account aanmaken', groep: 'account',
    kort: 'Een gratis PayPal-account maak je aan op paypal.com. Je koppelt je bankrekening of creditcard, zodat je online kunt betalen zonder je bankgegevens te delen.',
    url: 'https://www.paypal.com/nl/home', urlLabel: 'paypal.com',
    nodig: ['Een e-mailadres en telefoonnummer', 'Je bankrekening (IBAN) of creditcard', 'Je adres en geboortedatum'],
    stappen: ['Typ zelf paypal.com in en kies Aanmelden.', 'Kies een privérekening.', 'Vul je e-mailadres, telefoonnummer en wachtwoord in.', 'Vul je naam, adres en geboortedatum in.', 'Koppel je bankrekening en bevestig die met de kleine overboeking die PayPal stuurt.'],
    tips: ['PayPal vraagt nooit per mail om je wachtwoord. Log altijd zelf in via paypal.com.'],
    faq: [],
  },
  {
    slug: 'samsung-account', naam: 'Samsung-account', titel: 'Samsung-account aanmaken', groep: 'account',
    kort: 'Een Samsung-account gebruik je voor Samsung Cloud, Zoek mijn mobiel en de Galaxy Store. Je maakt het aan op je Samsung-telefoon of via account.samsung.com.',
    url: 'https://account.samsung.com/', urlLabel: 'account.samsung.com',
    nodig: ['Een e-mailadres of je Google-account'],
    stappen: ['Open Instellingen op je Samsung-telefoon en tik op Samsung-account.', 'Kies Account maken, of Doorgaan met Google.', 'Vul je gegevens in en bevestig je e-mailadres.'],
    tips: ['Zet Zoek mijn mobiel aan. Dan kun je je telefoon terugvinden of op afstand wissen.'],
    faq: [],
  },
  {
    slug: 'facebook', naam: 'Facebook', titel: 'Facebook-account aanmaken', groep: 'social',
    kort: 'Een Facebook-account maak je aan op facebook.com/r.php of in de Facebook-app. Je moet minimaal 13 jaar zijn.',
    url: 'https://www.facebook.com/r.php', urlLabel: 'facebook.com',
    nodig: ['Een e-mailadres of telefoonnummer', 'Je naam en geboortedatum'],
    stappen: ['Ga naar facebook.com/r.php of open de app.', 'Vul je naam, geboortedatum en e-mailadres of telefoonnummer in.', 'Kies een wachtwoord.', 'Bevestig met de code die je krijgt.'],
    tips: ['Zet meteen tweestapsverificatie aan via Instellingen, Accountcentrum.'],
    faq: [],
  },
  {
    slug: 'instagram', naam: 'Instagram', titel: 'Instagram-account aanmaken', groep: 'social',
    kort: 'Een Instagram-account maak je aan in de Instagram-app of op instagram.com. Je moet minimaal 13 jaar zijn.',
    url: 'https://www.instagram.com/accounts/emailsignup/', urlLabel: 'instagram.com',
    nodig: ['Een e-mailadres of telefoonnummer', 'Een gebruikersnaam'],
    stappen: ['Download de app of ga naar instagram.com.', 'Kies Nieuw account maken.', 'Vul je telefoonnummer of e-mailadres in en bevestig met de code.', 'Kies een gebruikersnaam en wachtwoord.'],
    tips: ['Voor tieners zet Instagram het account standaard op privé.'],
    faq: [],
  },
  {
    slug: 'linkedin', naam: 'LinkedIn', titel: 'LinkedIn-profiel aanmaken', groep: 'social',
    kort: 'Een LinkedIn-profiel maak je aan op linkedin.com/signup. Vul daarna je werkervaring en opleiding in, zodat recruiters je vinden.',
    url: 'https://www.linkedin.com/signup', urlLabel: 'linkedin.com/signup',
    nodig: ['Een e-mailadres', 'Je werkervaring en opleiding'],
    stappen: ['Ga naar linkedin.com/signup.', 'Vul je e-mailadres en een wachtwoord in.', 'Vul je naam, functie en woonplaats in.', 'Voeg een foto en je werkervaring toe.'],
    tips: ['Een professionele foto en een duidelijke kopregel maken veel verschil.'],
    faq: [],
  },
  {
    slug: 'tiktok', naam: 'TikTok', titel: 'TikTok-account aanmaken', groep: 'social',
    kort: 'Een TikTok-account maak je aan in de app of op tiktok.com/signup. Je moet minimaal 13 jaar zijn.',
    url: 'https://www.tiktok.com/signup', urlLabel: 'tiktok.com/signup',
    nodig: ['Een telefoonnummer, e-mailadres of je Google- of Apple-account'],
    stappen: ['Open de TikTok-app en tik op Profiel.', 'Kies Aanmelden en een methode.', 'Vul je geboortedatum in.', 'Bevestig met de code en kies een gebruikersnaam.'],
    tips: ['Ouders kunnen het account van hun kind koppelen via Gezinskoppeling.'],
    faq: [],
  },
];

export const MGROEPEN: Record<Aanmaak['groep'], string> = {
  mail: 'E-mail', account: 'Accounts', social: 'Social media',
};

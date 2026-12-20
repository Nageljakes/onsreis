import type { Checklist, L10n, SupplementId } from '../types';

/* ---------------- Red flags ---------------- */

export const RED_FLAGS: { title: L10n; detail: L10n }[] = [
  {
    title: { en: 'Vaginal bleeding', af: 'Vaginale bloeding' },
    detail: { en: 'Any bleeding in later pregnancy, or heavy bleeding / clots at any stage.', af: 'Enige bloeding later in swangerskap, of swaar bloeding / klonte op enige stadium.' },
  },
  {
    title: { en: 'Severe headache or vision changes', af: 'Erge hoofpyn of sigveranderinge' },
    detail: { en: 'Headache that won’t go away, blurred vision, flashing lights, or pain under the ribs.', af: 'Hoofpyn wat nie weggaan nie, dowwe visie, flitsende ligte, of pyn onder die ribbes.' },
  },
  {
    title: { en: 'Reduced or changed baby movements', af: 'Minder of veranderde bababewegings' },
    detail: { en: 'Baby moving less than usual, or a change in pattern — don’t wait until tomorrow.', af: 'Baba beweeg minder as gewoonlik, of die patroon verander — moenie tot môre wag nie.' },
  },
  {
    title: { en: 'Fever or feeling very unwell', af: 'Koors of baie siek voel' },
    detail: { en: 'Temperature of 38 °C or higher, shivering, or burning when passing urine.', af: 'Temperatuur van 38 °C of hoër, bewerasie, of brand wanneer jy urineer.' },
  },
  {
    title: { en: 'Fluid leaking from the vagina', af: 'Vloeistof wat uit die vagina lek' },
    detail: { en: 'A gush or steady trickle of clear, green or brown fluid — your waters may have broken.', af: '’n Stroom of aanhoudende druppel helder, groen of bruin vloeistof — jou water het dalk gebreek.' },
  },
  {
    title: { en: 'Sudden swelling', af: 'Skielike swelling' },
    detail: { en: 'Sudden swelling of the face, hands or feet, especially with headache.', af: 'Skielike swelling van die gesig, hande of voete, veral met hoofpyn.' },
  },
  {
    title: { en: 'Severe tummy pain or regular tightenings before 37 weeks', af: 'Erge maagpyn of gereelde trekkings voor 37 weke' },
    detail: { en: 'Constant abdominal pain, or contractions before 37 weeks.', af: 'Aanhoudende buikpyn, of kontraksies voor 37 weke.' },
  },
  {
    title: { en: 'Fits, fainting or trouble breathing', af: 'Stuipe, floutes of moeilike asemhaling' },
    detail: { en: 'Call 112 / 10177 immediately.', af: 'Bel dadelik 112 / 10177.' },
  },
];

/* ---------------- Supplements ---------------- */

export const SUPPLEMENTS: { id: SupplementId; label: L10n; hint: L10n }[] = [
  { id: 'folic', label: { en: 'Folic acid', af: 'Foliensuur' }, hint: { en: 'Neural tube', af: 'Neurale buis' } },
  { id: 'iron', label: { en: 'Iron', af: 'Yster' }, hint: { en: 'With vitamin C', af: 'Met vitamien C' } },
  { id: 'calcium', label: { en: 'Calcium', af: 'Kalsium' }, hint: { en: 'Apart from iron', af: 'Apart van yster' } },
  { id: 'vitd', label: { en: 'Vitamin D', af: 'Vitamien D' }, hint: { en: 'Bones & mood', af: 'Bene & gemoed' } },
];

/* ---------------- Antenatal milestones (SA) ---------------- */

export const MILESTONES: { id: string; weeks: string; title: L10n; detail: L10n }[] = [
  {
    id: 'booking',
    weeks: '< 12–14',
    title: { en: 'First clinic booking visit', af: 'Eerste kliniek-inskrywingsbesoek' },
    detail: { en: 'HIV, syphilis, Hb, blood group & Rh; BP, urine, weight; MomConnect registration.', af: 'MIV, sifilis, Hb, bloedgroep & Rh; BD, urine, gewig; MomConnect-registrasie.' },
  },
  {
    id: 'dating-scan',
    weeks: '11–14',
    title: { en: 'Dating / NT scan', af: 'Daterings- / NT-sonar' },
    detail: { en: 'Confirms due date and number of babies; nuchal translucency screening where offered.', af: 'Bevestig verwagte datum en getal babas; nekdeursigtigheid-sifting waar beskikbaar.' },
  },
  {
    id: 'anatomy-scan',
    weeks: '18–22',
    title: { en: '20-week anatomy scan', af: '20-week anatomie-sonar' },
    detail: { en: "Detailed check of baby's organs, growth and placenta.", af: 'Gedetailleerde ondersoek van baba se organe, groei en plasenta.' },
  },
  {
    id: 'glucose-iron',
    weeks: '24–28',
    title: { en: 'Glucose & iron check', af: 'Glukose- & ystertoets' },
    detail: { en: 'OGTT if at risk for gestational diabetes; repeat Hb for anaemia.', af: 'OGTT indien risiko vir swangerskapsdiabetes; herhaal Hb vir bloedarmoede.' },
  },
  {
    id: 'td-vaccine',
    weeks: '20–36',
    title: { en: 'Tetanus (Td) / Tdap vaccine', af: 'Tetanus (Td) / Tdap-entstof' },
    detail: { en: 'As per your clinic schedule; Tdap ideally 27–36 weeks if available.', af: 'Volgens jou kliniekskedule; Tdap verkieslik 27–36 weke indien beskikbaar.' },
  },
  {
    id: 'hiv-repeat',
    weeks: '32–34',
    title: { en: 'Repeat HIV & syphilis tests', af: 'Herhaal MIV- & sifilistoetse' },
    detail: { en: 'Routine repeat testing in the third trimester (SA guidelines).', af: 'Roetine-herhaaltoetse in die derde trimester (SA-riglyne).' },
  },
  {
    id: 'position-check',
    weeks: '36',
    title: { en: '36-week positioning check', af: '36-week posisie-ondersoek' },
    detail: { en: "Baby's position (head down?), birth plan and where to go in labour.", af: 'Baba se posisie (kop onder?), geboorteplan en waarheen om te gaan met kraam.' },
  },
  {
    id: 'term-review',
    weeks: '40–41',
    title: { en: 'Due-date review', af: 'Verwagte-datum-oorsig' },
    detail: { en: 'Discussion about monitoring and induction if baby has not arrived.', af: 'Bespreking oor monitering en induksie as baba nog nie gekom het nie.' },
  },
];

/* ---------------- Default checklists ---------------- */

const items = (group: string | undefined, texts: string[]) =>
  texts.map((text, i) => ({ id: `${group ?? 'x'}-${i}`, text, done: false, group }));

export function defaultChecklists(lang: 'en' | 'af'): Checklist[] {
  const E = lang === 'en';
  return [
    {
      id: 'first-visit',
      title: { en: 'First state clinic visit', af: 'Eerste staatskliniekbesoek' },
      items: items(undefined, E
        ? [
            'SA ID / passport / asylum document',
            'Proof of address in Tshwane',
            'Previous clinic card or medical records',
            'List of current medication & allergies',
            'Date of last period written down',
            'Snacks, water & a jersey',
            'Pen and this app with my questions',
            'Arrive before 07:30',
            'Ask for the MomConnect facility code',
          ]
        : [
            'SA ID / paspoort / asieldokument',
            'Bewys van adres in Tshwane',
            'Vorige kliniekkaart of mediese rekords',
            'Lys van huidige medikasie & allergieë',
            'Datum van laaste maandstonde neergeskryf',
            'Peuselhappies, water & ’n trui',
            'Pen en hierdie toep met my vrae',
            'Kom voor 07:30',
            'Vra vir die MomConnect-fasiliteitskode',
          ]),
    },
    {
      id: 'hospital-bag',
      title: { en: 'Hospital bag', af: 'Hospitaaltas' },
      items: [
        ...items(E ? 'Mom' : 'Ma', E
          ? [
              'Maternity case record / clinic card',
              '2–3 front-opening nighties or big T-shirts',
              'Maternity pads (2 packs) & breast pads',
              'Comfortable, high-waisted panties',
              'Nursing bra',
              'Toiletries, lip balm, hair ties',
              'Slippers & warm socks',
              'Snacks & a water bottle with straw',
              'Phone charger (long cable)',
              'Going-home outfit',
            ]
          : [
              'Kraamrekord / kliniekkaart',
              '2–3 nagrokke wat voor oopmaak of groot T-hemde',
              'Kraamdoekies (2 pakke) & borskussinkies',
              'Gemaklike, hoë-middel onderbroeke',
              'Voedingsbra',
              'Toiletware, lipbalsem, hare-rekkies',
              'Pantoffels & warm sokkies',
              'Peuselhappies & ’n waterbottel met strooitjie',
              'Foonlaaier (lang kabel)',
              'Uitrusting om huis toe te gaan',
            ]),
        ...items('Baby', E
          ? [
              '3–4 vests & babygrows',
              'Beanie & socks',
              'Newborn nappies & wipes / cotton wool',
              '2 receiving blankets',
              'Going-home outfit',
              'Car seat installed in the car',
            ]
          : [
              '3–4 frokkies & kruipdraertjies',
              'Mussie & sokkies',
              'Pasgebore doeke & doekies / watte',
              '2 toedraaikombersies',
              'Uitrusting om huis toe te gaan',
              'Karstoeltjie in die motor geïnstalleer',
            ]),
        ...items(E ? 'Partner & documents' : 'Maat & dokumente', E
          ? [
              'Both ID documents',
              'Medical aid card & authorisation (if private)',
              'Birth preferences printed',
              'Change of clothes & toiletries for partner',
              'Coins / card for parking & vending',
              'Emergency contact list',
            ]
          : [
              'Albei ID-dokumente',
              'Mediesefondskaart & magtiging (indien privaat)',
              'Geboortevoorkeure gedruk',
              'Skoon klere & toiletware vir maat',
              'Muntstukke / kaart vir parkering & masjiene',
              'Noodkontaklys',
            ]),
      ],
    },
    {
      id: 'birth-plan',
      title: { en: 'Birth preferences', af: 'Geboortevoorkeure' },
      items: items(undefined, E
        ? [
            'Birth companion of my choice present throughout',
            'Freedom to move & choose positions in labour',
            'Pain relief preferences discussed (breathing, gas, epidural)',
            'Intermittent monitoring if low-risk',
            'Delayed cord clamping (at least 1 minute)',
            'Immediate skin-to-skin — the golden hour',
            'Breastfeed within the first hour',
            'Partner to cut the cord (if wished)',
            'Vitamin K & eye care for baby explained',
            'If caesarean: skin-to-skin in theatre if possible',
          ]
        : [
            'Geboortemaat van my keuse heeltyd teenwoordig',
            'Vryheid om te beweeg & posisies te kies tydens kraam',
            'Pynverligting-voorkeure bespreek (asemhaling, gas, epidurale)',
            'Intermitterende monitering indien laerisiko',
            'Vertraagde naelstring-afklemming (minstens 1 minuut)',
            'Onmiddellike vel-teen-vel — die goue uur',
            'Borsvoed binne die eerste uur',
            'Maat sny die naelstring (indien gewens)',
            'Vitamien K & oogsorg vir baba verduidelik',
            'As keisersnee: vel-teen-vel in teater indien moontlik',
          ]),
    },
  ];
}

/* ---------------- Journal prompts & encouragement ---------------- */

export const JOURNAL_PROMPTS: L10n[] = [
  { en: 'First reaction to the news', af: 'Eerste reaksie op die nuus' },
  { en: 'Cravings this week', af: 'Drange hierdie week' },
  { en: 'A note to little sunflower', af: '’n Briefie aan klein sonneblom' },
  { en: 'How my body feels today', af: 'Hoe my liggaam vandag voel' },
  { en: 'What I hope baby inherits from us', af: 'Wat ek hoop baba van ons erf' },
  { en: 'The first flutter I felt', af: 'Die eerste fladdering wat ek gevoel het' },
  { en: 'Names we are dreaming about', af: 'Name waaroor ons droom' },
  { en: 'Something that made me laugh this week', af: 'Iets wat my hierdie week laat lag het' },
  { en: 'What I am grateful for', af: 'Waarvoor ek dankbaar is' },
  { en: 'My worries, written down and set aside', af: 'My bekommernisse, neergeskryf en eenkant gesit' },
  { en: 'The nursery / baby corner plans', af: 'Planne vir die kamer / babahoekie' },
  { en: 'What I want to remember about this season', af: 'Wat ek oor hierdie seisoen wil onthou' },
];

export const ENCOURAGEMENTS: L10n[] = [
  { en: 'You are growing a whole person. Resting is productive.', af: 'Jy laat ’n hele mens groei. Rus is produktief.' },
  { en: 'Sunflowers turn towards the light — be gentle with yourself and do the same today.', af: 'Sonneblomme draai na die lig — wees sag met jouself en doen vandag dieselfde.' },
  { en: 'Every glass of water, every vitamin, every nap is an act of love.', af: 'Elke glas water, elke vitamien, elke slapie is ’n daad van liefde.' },
  { en: 'There is no perfect pregnancy. There is only yours, and it is beautiful.', af: 'Daar is geen perfekte swangerskap nie. Daar is net joune, en dit is pragtig.' },
  { en: 'Ask for help. Strong roots need good soil.', af: 'Vra vir hulp. Sterk wortels het goeie grond nodig.' },
  { en: 'Your questions matter. Write them down and ask them at your next visit.', af: 'Jou vrae maak saak. Skryf dit neer en vra dit by jou volgende besoek.' },
  { en: 'Little sunflower can hear your voice from about 18 weeks — say hello.', af: 'Klein sonneblom kan jou stem hoor vanaf omtrent 18 weke — sê hallo.' },
  { en: 'Slow days still count. Growth is quiet.', af: 'Stadige dae tel ook. Groei is stil.' },
  { en: 'Trust your instincts — you know your body and your baby best.', af: 'Vertrou jou instink — jy ken jou liggaam en jou baba die beste.' },
  { en: 'Breathe in for four, out for six. You are doing wonderfully.', af: 'Asem in vir vier, uit vir ses. Jy doen wonderlik.' },
];

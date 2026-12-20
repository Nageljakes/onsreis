import type { L10n, ResearchId, Trimester } from '../types';

export type SourceOrg = 'WHO' | 'ACOG' | 'RCOG' | 'SA NDoH' | 'PubMed' | 'NCBI';

export interface Source {
  org: SourceOrg;
  label: string;
  url: string;
}

export interface ResearchTopic {
  id: ResearchId;
  trimester: Trimester;
  weeks: string;
  title: L10n;
  summary: L10n;
  points: { en: string[]; af: string[] };
  sources: Source[];
}

const pubmed = (q: string) => `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(q)}`;

const WHO_ANC: Source = {
  org: 'WHO',
  label: 'WHO recommendations on antenatal care for a positive pregnancy experience (2016)',
  url: 'https://www.who.int/publications/i/item/9789241549912',
};
const SA_GUIDE: Source = {
  org: 'SA NDoH',
  label: 'National Integrated Maternal and Perinatal Care Guidelines for South Africa (2024)',
  url: 'https://knowledgehub.health.gov.za/elibrary/national-integrated-maternal-and-perinatal-care-guidelines-south-africa',
};
const SA_BANC: Source = {
  org: 'SA NDoH',
  label: 'Basic Antenatal Care (BANC) Plus Handbook',
  url: 'https://www.health.gov.za/wp-content/uploads/2023/05/BANC-Plus-Handbook-Feb-2017-with-NDoH-logo.pdf',
};

export const RESEARCH: ResearchTopic[] = [
  {
    id: 'folic-acid',
    trimester: 1,
    weeks: '0–12',
    title: { en: 'Folic acid & neural tube closure', af: 'Foliensuur & sluiting van die neurale buis' },
    summary: {
      en: "The neural tube — which becomes baby's brain and spinal cord — closes by about day 28 after conception (around week 6). Daily folic acid before and in early pregnancy markedly lowers the risk of neural tube defects such as spina bifida.",
      af: 'Die neurale buis — wat baba se brein en rugmurg word — sluit teen omtrent dag 28 na bevrugting (rondom week 6). Daaglikse foliensuur voor en vroeg in die swangerskap verlaag die risiko van neurale buisdefekte soos spina bifida aansienlik.',
    },
    points: {
      en: [
        'WHO recommends 400 µg (0.4 mg) folic acid daily, ideally from before conception until 12 weeks.',
        'South African clinics routinely provide iron + folic acid for the whole pregnancy.',
        'A higher dose (usually 5 mg) may be advised after a previous NTD-affected pregnancy, with epilepsy medication, diabetes or obesity — ask your clinic.',
        'Leafy greens, legumes and fortified maize meal and bread add folate, but do not replace the supplement.',
      ],
      af: [
        'Die WGO beveel daagliks 400 µg (0,4 mg) foliensuur aan, verkieslik van voor bevrugting tot 12 weke.',
        'Suid-Afrikaanse klinieke verskaf roetineweg yster + foliensuur vir die hele swangerskap.',
        '’n Hoër dosis (gewoonlik 5 mg) kan aanbeveel word na ’n vorige swangerskap met ’n NBD, met epilepsiemedikasie, diabetes of vetsug — vra jou kliniek.',
        'Blaargroente, peulgewasse en verrykte mieliemeel en brood voeg folaat by, maar vervang nie die aanvulling nie.',
      ],
    },
    sources: [
      {
        org: 'WHO',
        label: 'WHO eLENA: Periconceptional folic acid supplementation',
        url: 'https://www.who.int/tools/elena/interventions/folate-periconceptional',
      },
      { org: 'PubMed', label: 'PubMed: folic acid supplementation & neural tube defects (systematic reviews)', url: pubmed('periconceptional folic acid neural tube defects systematic review') },
      SA_GUIDE,
    ],
  },
  {
    id: 'nausea',
    trimester: 1,
    weeks: '5–16',
    title: { en: 'First-trimester nausea & vomiting', af: 'Naarheid en braking in die eerste trimester' },
    summary: {
      en: 'Up to 80% of pregnant women have some nausea, usually peaking at 8–12 weeks and easing by 16–20 weeks. A small number develop hyperemesis gravidarum, which needs medical treatment.',
      af: 'Tot 80% van swanger vroue ervaar ’n mate van naarheid, gewoonlik op sy ergste by 8–12 weke en dit bedaar teen 16–20 weke. ’n Klein groep ontwikkel hiperemesis gravidarum, wat mediese behandeling nodig het.',
    },
    points: {
      en: [
        'Small, frequent, bland meals; dry crackers before getting up; avoid an empty stomach.',
        'Ginger, and vitamin B6 (pyridoxine) are supported by evidence for mild symptoms (WHO, ACOG).',
        'Sip fluids between rather than with meals; cold drinks or ice lollies can help in Pretoria heat.',
        'Seek care if you cannot keep fluids down for 24 hours, pass very little dark urine, feel faint or lose weight — these suggest hyperemesis.',
      ],
      af: [
        'Klein, gereelde, ligte maaltye; droë beskuitjies voor jy opstaan; vermy ’n leë maag.',
        'Gemmer en vitamien B6 (piridoksien) word deur bewyse ondersteun vir ligte simptome (WGO, ACOG).',
        'Drink vloeistof tussen eerder as saam met etes; koue drankies of ysstokkies help in die Pretoria-hitte.',
        'Soek hulp as jy vir 24 uur geen vloeistof kan inhou nie, baie min donker urine het, flou voel of gewig verloor — dit dui op hiperemesis.',
      ],
    },
    sources: [
      {
        org: 'ACOG',
        label: 'ACOG FAQ: Morning sickness — nausea and vomiting of pregnancy',
        url: 'https://www.acog.org/womens-health/faqs/morning-sickness-nausea-and-vomiting-of-pregnancy',
      },
      {
        org: 'RCOG',
        label: 'RCOG: Pregnancy sickness and hyperemesis gravidarum',
        url: 'https://www.rcog.org.uk/for-the-public/browse-our-patient-information/pregnancy-sickness-nausea-and-vomiting-of-pregnancy-and-hyperemesis-gravidarum/',
      },
      WHO_ANC,
      { org: 'PubMed', label: 'PubMed: interventions for nausea and vomiting in early pregnancy', url: pubmed('interventions nausea vomiting early pregnancy cochrane') },
    ],
  },
  {
    id: 'booking-visit',
    trimester: 1,
    weeks: '< 14',
    title: { en: 'Booking visit & BANC Plus', af: 'Inskrywingsbesoek & BANC Plus' },
    summary: {
      en: 'South Africa follows the WHO 8-contact antenatal model (BANC Plus). Booking before 14 weeks lets your clinic date the pregnancy, screen for HIV, syphilis, anaemia and blood group, and register you on MomConnect.',
      af: 'Suid-Afrika volg die WGO se 8-kontak voorgeboortemodel (BANC Plus). Inskrywing voor 14 weke laat jou kliniek toe om die swangerskap te dateer, vir MIV, sifilis, bloedarmoede en bloedgroep te toets, en jou op MomConnect te registreer.',
    },
    points: {
      en: [
        'Contacts are planned at roughly <12–14, 20, 26, 30, 34, 36, 38 and 40 weeks.',
        'Booking bloods usually include HIV, syphilis (RPR), haemoglobin, blood group & Rhesus.',
        'Blood pressure, urine and weight are checked at every visit.',
        'Bring your clinic card (maternity case record) to every appointment.',
      ],
      af: [
        'Kontakte word ongeveer by <12–14, 20, 26, 30, 34, 36, 38 en 40 weke beplan.',
        'Inskrywingsbloed sluit gewoonlik MIV, sifilis (RPR), hemoglobien, bloedgroep & Rhesus in.',
        'Bloeddruk, urine en gewig word by elke besoek nagegaan.',
        'Bring jou kliniekkaart (kraamrekord) na elke afspraak.',
      ],
    },
    sources: [SA_BANC, WHO_ANC, SA_GUIDE],
  },
  {
    id: 'anatomy-scan',
    trimester: 2,
    weeks: '18–22',
    title: { en: 'The 20-week anatomy scan', af: 'Die 20-week anatomie-sonar' },
    summary: {
      en: "A detailed ultrasound between 18 and 22 weeks checks baby's growth, organs, spine, heart, limbs, placenta position and fluid. WHO recommends at least one ultrasound before 24 weeks to date the pregnancy and detect anomalies and multiple pregnancies.",
      af: "’n Gedetailleerde sonar tussen 18 en 22 weke kyk na baba se groei, organe, ruggraat, hart, ledemate, plasentaposisie en vloeistof. Die WGO beveel minstens een sonar voor 24 weke aan om die swangerskap te dateer en afwykings en meerlinge op te spoor.",
    },
    points: {
      en: [
        'In the public sector, scans are done where available or by referral; private sonar is an option for comparison.',
        'A low-lying placenta at 20 weeks usually moves up; a repeat scan around 32 weeks is common.',
        'Ask for a printout or photo — it makes a lovely journal entry.',
        'Most scans are reassuring; if something needs a closer look, you will be referred (e.g. to Steve Biko Fetal Medicine).',
      ],
      af: [
        'In die openbare sektor word sonars gedoen waar beskikbaar of deur verwysing; privaat sonar is ’n opsie ter vergelyking.',
        '’n Laagliggende plasenta by 20 weke skuif gewoonlik op; ’n herhaalsonar rondom 32 weke is algemeen.',
        'Vra vir ’n drukstuk of foto — dit maak ’n pragtige joernaalinskrywing.',
        'Die meeste sonars is gerusstellend; as iets nader bekyk moet word, word jy verwys (bv. na Steve Biko Fetale Geneeskunde).',
      ],
    },
    sources: [
      { org: 'ACOG', label: 'ACOG FAQ: Ultrasound exams', url: 'https://www.acog.org/womens-health/faqs/ultrasound-exams' },
      WHO_ANC,
      { org: 'PubMed', label: 'PubMed: second-trimester anomaly scan detection rates', url: pubmed('second trimester ultrasound anomaly scan detection') },
    ],
  },
  {
    id: 'gdm-ogtt',
    trimester: 2,
    weeks: '24–28',
    title: { en: 'Gestational diabetes & the OGTT', af: 'Swangerskapsdiabetes & die OGTT' },
    summary: {
      en: 'Gestational diabetes (GDM) is raised blood sugar first found in pregnancy. Screening with a 75 g oral glucose tolerance test (OGTT) is usually done at 24–28 weeks, especially if you have risk factors.',
      af: 'Swangerskapsdiabetes (GDM) is verhoogde bloedsuiker wat vir die eerste keer in swangerskap gevind word. Sifting met ’n 75 g orale glukosetoleransietoets (OGTT) word gewoonlik by 24–28 weke gedoen, veral as jy risikofaktore het.',
    },
    points: {
      en: [
        'Risk factors: BMI ≥ 30, previous GDM or big baby (≥ 4 kg), family history of diabetes, glucose in urine, polycystic ovaries.',
        'WHO 2013 diagnostic thresholds: fasting ≥ 5.1, 1-hour ≥ 10.0 or 2-hour ≥ 8.5 mmol/L.',
        'Fast overnight (water only) and bring something to read — the test takes about 2 hours.',
        'Most GDM is managed with diet and activity; some women need metformin or insulin.',
      ],
      af: [
        'Risikofaktore: BMI ≥ 30, vorige GDM of groot baba (≥ 4 kg), familiegeskiedenis van diabetes, glukose in urine, polisistiese eierstokke.',
        'WGO 2013 diagnostiese drempels: vastend ≥ 5,1, 1-uur ≥ 10,0 of 2-uur ≥ 8,5 mmol/L.',
        'Vas oornag (slegs water) en bring iets om te lees — die toets duur omtrent 2 uur.',
        'Die meeste GDM word met dieet en oefening bestuur; sommige vroue het metformien of insulien nodig.',
      ],
    },
    sources: [
      {
        org: 'WHO',
        label: 'WHO: Diagnostic criteria for hyperglycaemia first detected in pregnancy (2013)',
        url: 'https://www.who.int/publications/i/item/WHO-NMH-MND-13.2',
      },
      { org: 'ACOG', label: 'ACOG FAQ: Gestational diabetes', url: 'https://www.acog.org/womens-health/faqs/gestational-diabetes' },
      { org: 'PubMed', label: 'PubMed: HAPO study — hyperglycaemia and adverse pregnancy outcomes', url: pubmed('HAPO study hyperglycemia adverse pregnancy outcomes') },
    ],
  },
  {
    id: 'preeclampsia',
    trimester: 3,
    weeks: '20+',
    title: { en: 'Pre-eclampsia & blood pressure warning signs', af: 'Pre-eklampsie & bloeddruk-waarskuwingstekens' },
    summary: {
      en: "Hypertensive disorders are a leading cause of maternal deaths in South Africa (Saving Mothers reports). Pre-eclampsia — high blood pressure with protein in the urine or organ effects after 20 weeks — can develop quickly, which is why BP and urine are checked at every visit.",
      af: 'Hipertensiewe versteurings is ’n hoofoorsaak van moedersterftes in Suid-Afrika (Saving Mothers-verslae). Pre-eklampsie — hoë bloeddruk met proteïen in die urine of orgaaneffekte na 20 weke — kan vinnig ontwikkel, daarom word BD en urine by elke besoek nagegaan.',
    },
    points: {
      en: [
        'BP of 140/90 or higher is raised; 160/110 or higher is severe and urgent.',
        'Warning signs: severe headache, blurred vision or flashing lights, pain under the ribs (right side), sudden swelling of face or hands, vomiting after 20 weeks.',
        'WHO and SA guidelines recommend calcium supplementation in pregnancy to lower pre-eclampsia risk; low-dose aspirin is given to women at high risk.',
        'If you have warning signs, go to a maternity unit the same day — do not wait for your next appointment.',
      ],
      af: [
        'BD van 140/90 of hoër is verhoog; 160/110 of hoër is ernstig en dringend.',
        'Waarskuwingstekens: erge hoofpyn, dowwe visie of flitsende ligte, pyn onder die ribbes (regs), skielike swelling van gesig of hande, braking na 20 weke.',
        'WGO- en SA-riglyne beveel kalsiumaanvulling in swangerskap aan om pre-eklampsierisiko te verlaag; lae-dosis aspirien word aan hoërisiko-vroue gegee.',
        'As jy waarskuwingstekens het, gaan dieselfde dag na ’n kraamafdeling — moenie vir jou volgende afspraak wag nie.',
      ],
    },
    sources: [
      { org: 'WHO', label: 'WHO fact sheet: Pre-eclampsia', url: 'https://www.who.int/news-room/fact-sheets/detail/pre-eclampsia' },
      {
        org: 'WHO',
        label: 'WHO eLENA: Calcium supplementation during pregnancy',
        url: 'https://www.who.int/tools/elena/interventions/calcium-pregnancy',
      },
      {
        org: 'ACOG',
        label: 'ACOG FAQ: Preeclampsia and high blood pressure during pregnancy',
        url: 'https://www.acog.org/womens-health/faqs/preeclampsia-and-high-blood-pressure-during-pregnancy',
      },
      SA_GUIDE,
    ],
  },
  {
    id: 'anaemia',
    trimester: 2,
    weeks: '24–32',
    title: { en: 'Iron-deficiency anaemia', af: 'Ystertekort-bloedarmoede' },
    summary: {
      en: 'Blood volume rises by about 45% in pregnancy, so iron needs increase sharply. Anaemia (Hb below 11 g/dL) causes tiredness and breathlessness and raises the risk of preterm birth and complications if bleeding occurs at birth.',
      af: 'Bloedvolume styg met omtrent 45% in swangerskap, dus styg ysterbehoeftes skerp. Bloedarmoede (Hb onder 11 g/dL) veroorsaak moegheid en kortasem en verhoog die risiko van vroeggeboorte en komplikasies as daar bloeding by geboorte is.',
    },
    points: {
      en: [
        'WHO recommends daily iron (30–60 mg elemental) with folic acid throughout pregnancy.',
        'Hb is checked at booking and again around 28 weeks in SA clinics.',
        'Take iron with vitamin C (orange juice, naartjie) and away from tea, coffee and calcium tablets.',
        'Iron can cause constipation and dark stools — fibre, water and movement help.',
      ],
      af: [
        'Die WGO beveel daaglikse yster (30–60 mg elementêr) saam met foliensuur deur die hele swangerskap aan.',
        'Hb word by inskrywing en weer rondom 28 weke in SA-klinieke nagegaan.',
        'Neem yster saam met vitamien C (lemoensap, nartjie) en weg van tee, koffie en kalsiumtablette.',
        'Yster kan hardlywigheid en donker stoelgang veroorsaak — vesel, water en beweging help.',
      ],
    },
    sources: [
      {
        org: 'WHO',
        label: 'WHO eLENA: Daily iron and folic acid supplementation during pregnancy',
        url: 'https://www.who.int/tools/elena/interventions/daily-iron-pregnancy',
      },
      { org: 'WHO', label: 'WHO fact sheet: Anaemia', url: 'https://www.who.int/news-room/fact-sheets/detail/anaemia' },
      { org: 'PubMed', label: 'PubMed: daily oral iron supplementation during pregnancy', url: pubmed('daily oral iron supplementation during pregnancy cochrane') },
    ],
  },
  {
    id: 'td-vaccine',
    trimester: 2,
    weeks: '20–36',
    title: { en: 'Tetanus (Td) & vaccines in pregnancy', af: 'Tetanus (Td) & entstof in swangerskap' },
    summary: {
      en: 'Vaccinating in pregnancy protects both you and your newborn. South African clinics give tetanus–diphtheria (Td) according to your vaccination history; private practices may offer Tdap (adds whooping cough protection), ideally between 27 and 36 weeks, plus the seasonal flu vaccine.',
      af: 'Inenting in swangerskap beskerm jou en jou pasgeborene. Suid-Afrikaanse klinieke gee tetanus–difterie (Td) volgens jou inentingsgeskiedenis; privaat praktyke kan Tdap aanbied (voeg kinkhoesbeskerming by), verkieslik tussen 27 en 36 weke, plus die seisoenale griepentstof.',
    },
    points: {
      en: [
        'Antibodies cross the placenta and protect baby in the first months before their own vaccines.',
        'Bring your Road-to-Health / vaccination record if you have one.',
        'Flu vaccine is safe in any trimester and recommended during flu season (roughly April–August in SA).',
        'Mild arm soreness is common and passes in a day or two.',
      ],
      af: [
        'Teenliggaampies gaan deur die plasenta en beskerm baba in die eerste maande voor hul eie inentings.',
        'Bring jou Road-to-Health-/inentingsrekord as jy een het.',
        'Griepentstof is veilig in enige trimester en word aanbeveel tydens griepseisoen (ongeveer April–Augustus in SA).',
        'Ligte seer arm is algemeen en gaan oor binne ’n dag of twee.',
      ],
    },
    sources: [
      { org: 'WHO', label: 'WHO fact sheet: Tetanus', url: 'https://www.who.int/news-room/fact-sheets/detail/tetanus' },
      WHO_ANC,
      { org: 'PubMed', label: 'PubMed: maternal pertussis vaccination & infant protection', url: pubmed('maternal pertussis vaccination infant protection effectiveness') },
    ],
  },
  {
    id: 'fetal-movements',
    trimester: 3,
    weeks: '28–40',
    title: { en: "Baby's movements", af: 'Baba se bewegings' },
    summary: {
      en: 'A reduction or change in your baby’s usual movements can be an early sign that baby is unwell. There is no "normal number" — what matters is your baby’s own pattern. Babies do not move less towards the end of pregnancy.',
      af: '’n Afname of verandering in jou baba se gewone bewegings kan ’n vroeë teken wees dat baba nie wel is nie. Daar is geen "normale getal" nie — wat saak maak, is jou baba se eie patroon. Babas beweeg nie minder teen die einde van swangerskap nie.',
    },
    points: {
      en: [
        'Get to know the pattern from about 24–28 weeks: kicks, rolls, swishes.',
        'If movements slow down or change, contact your maternity unit immediately — day or night.',
        'Do not rely on a home Doppler or app to reassure yourself.',
        'Going to sleep on your side (not your back) from 28 weeks is linked with lower stillbirth risk.',
      ],
      af: [
        'Leer die patroon ken vanaf omtrent 24–28 weke: skoppe, rolle, swaaie.',
        'As bewegings stadiger raak of verander, kontak dadelik jou kraamafdeling — dag of nag.',
        'Moenie op ’n tuis-Doppler of toep staatmaak om jouself gerus te stel nie.',
        'Om vanaf 28 weke op jou sy (nie jou rug nie) te gaan slaap, word verbind met ’n laer risiko van stilgeboorte.',
      ],
    },
    sources: [
      {
        org: 'RCOG',
        label: "RCOG: Your baby's movements in pregnancy",
        url: 'https://www.rcog.org.uk/for-the-public/browse-our-patient-information/your-babys-movements-in-pregnancy/',
      },
      { org: 'PubMed', label: 'PubMed: maternal going-to-sleep position & stillbirth', url: pubmed('maternal going to sleep position stillbirth') },
      SA_GUIDE,
    ],
  },
  {
    id: 'golden-hour',
    trimester: 3,
    weeks: 'Birth',
    title: { en: 'Skin-to-skin & the golden hour', af: 'Vel-teen-vel & die goue uur' },
    summary: {
      en: 'Placing your baby naked on your bare chest straight after birth — the "golden hour" — steadies baby’s temperature, breathing and blood sugar, and helps breastfeeding begin. WHO recommends uninterrupted skin-to-skin and breastfeeding within the first hour for all well babies.',
      af: 'Om jou baba direk na geboorte kaal op jou bors te plaas — die "goue uur" — stabiliseer baba se temperatuur, asemhaling en bloedsuiker, en help borsvoeding begin. Die WGO beveel ononderbroke vel-teen-vel en borsvoeding binne die eerste uur vir alle gesonde babas aan.',
    },
    points: {
      en: [
        'Add it to your birth preferences and tell staff on arrival.',
        'Delayed cord clamping (at least 1 minute) is recommended for healthy babies.',
        'After a caesarean, skin-to-skin is often still possible in theatre or recovery — ask; a partner can also do skin-to-skin.',
        'Weighing and routine checks can usually wait until after the first feed.',
      ],
      af: [
        'Voeg dit by jou geboortevoorkeure en sê vir personeel wanneer jy aankom.',
        'Vertraagde afklemming van die naelstring (minstens 1 minuut) word vir gesonde babas aanbeveel.',
        'Na ’n keisersnee is vel-teen-vel dikwels steeds moontlik in teater of herstel — vra; ’n maat kan ook vel-teen-vel doen.',
        'Weeg en roetine-ondersoeke kan gewoonlik wag tot na die eerste voeding.',
      ],
    },
    sources: [
      {
        org: 'WHO',
        label: 'WHO eLENA: Early initiation of breastfeeding',
        url: 'https://www.who.int/tools/elena/interventions/early-breastfeeding',
      },
      {
        org: 'WHO',
        label: 'WHO recommendations: Intrapartum care for a positive childbirth experience (2018)',
        url: 'https://www.who.int/publications/i/item/9789241550215',
      },
      { org: 'PubMed', label: 'PubMed: early skin-to-skin contact for mothers and newborns', url: pubmed('early skin-to-skin contact mothers healthy newborn infants cochrane') },
    ],
  },
];

export const RESEARCH_BY_ID: Record<ResearchId, ResearchTopic> = Object.fromEntries(
  RESEARCH.map((r) => [r.id, r]),
) as Record<ResearchId, ResearchTopic>;

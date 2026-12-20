/**
 * Week-by-week pregnancy content for Sunbloom (weeks 4–40).
 *
 * Bilingual (English / Afrikaans). Sizes are relatable South African
 * produce comparisons. Lengths are crown–rump (crl) until week 19 and
 * crown–heel (ch) from week 20, which is why the length "jumps" at 20.
 *
 * Content is general, evidence-informed education and is never a
 * substitute for advice from Claudia's clinic sister, midwife or doctor.
 */
import type { WeekData } from '../types';

export const WEEKS: WeekData[] = [
  {
    week: 4,
    size: { en: "Poppy seed", af: "Papawersaadjie" },
    art: 'poppySeed',
    lengthCm: 0.2,
    weightG: 0,
    measure: 'crl',
    baby: {
      en: "Your baby is a tiny ball of cells called a blastocyst, which is now burrowing into the lining of your uterus. The outer cells are beginning to form the placenta, while the inner cells will become your baby. The early layers that give rise to every organ are already organising themselves.",
      af: "Jou baba is 'n klein bondeltjie selle, 'n blastosist, wat hom nou in die wand van jou baarmoeder innestel. Die buitenste selle begin die plasenta vorm, terwyl die binneste selle jou baba sal word. Die vroeë sellae waaruit elke orgaan sal ontwikkel, is reeds besig om hulself te orden.",
    },
    body: {
      en: "Implantation triggers the pregnancy hormone hCG, which is what a home pregnancy test detects. Some women notice light spotting, mild cramping, tender breasts or unusual tiredness, while others feel nothing at all yet. Your period is likely due around now, so a missed period may be the first sign.",
      af: "Die innesteling laat die swangerskapshormoon hCG styg, en dit is wat 'n tuis-swangerskapstoets optel. Party vroue merk 'n bietjie ligte bloeding, effense krampe, teer borste of ongewone moegheid op, terwyl ander nog niks voel nie. Jou maandstonde is waarskynlik nou te wagte, so 'n uitgebleide maandstonde kan die eerste teken wees.",
    },
    tip: {
      en: "Start (or keep taking) a daily folic acid supplement and set a phone reminder so it becomes part of your morning routine.",
      af: "Begin met 'n daaglikse foliensuuraanvulling (of hou aan daarmee) en stel 'n herinnering op jou foon sodat dit deel van jou oggendroetine word.",
    },
    clinical: {
      en: "The WHO 2016 antenatal care recommendations advise daily folic acid (400 µg) with iron to help prevent neural tube defects, ideally from before conception until at least 12 weeks. South African guidelines also recommend routine supplementation, so your clinic or pharmacist can advise on the right product and dose. Severe one-sided abdominal pain or heavy bleeding should always be checked promptly.",
      af: "Die WGO se 2016-aanbevelings vir voorgeboortesorg beveel daaglikse foliensuur (400 µg) saam met yster aan om neurale buisdefekte te help voorkom, verkieslik van voor bevrugting tot ten minste 12 weke. Suid-Afrikaanse riglyne beveel ook roetine-aanvulling aan, so jou kliniek of apteker kan jou oor die regte produk en dosis adviseer. Erge eensydige maagpyn of swaar bloeding moet altyd dadelik nagegaan word.",
    },
    research: ['folic-acid'],
  },
  {
    week: 5,
    size: { en: "Sunflower seed", af: "Sonneblomsaadjie" },
    art: 'sunflowerSeed',
    lengthCm: 0.3,
    weightG: 0,
    measure: 'crl',
    baby: {
      en: "The neural tube, which will become your baby's brain and spinal cord, is forming and begins to close this week and next. A simple heart tube is developing and will soon start to beat. Your baby is now called an embryo, and tiny buds of tissue that will form the major organs are taking shape.",
      af: "Die neurale buis, wat jou baba se brein en rugmurg sal word, vorm nou en begin hierdie week en volgende week toegaan. 'n Eenvoudige hartbuisie ontwikkel en sal binnekort begin klop. Jou baba word nou 'n embrio genoem, en klein weefselknoppies wat die belangrikste organe sal vorm, neem gestalte.",
    },
    body: {
      en: "Rising hCG and progesterone can bring tiredness, breast tenderness and needing the toilet more often. Some women notice early nausea or a heightened sense of smell. These changes are a normal sign that your body is busy supporting the pregnancy.",
      af: "Stygende vlakke van hCG en progesteroon kan moegheid, teer borste en meer gereelde toiletbesoeke meebring. Party vroue merk vroeë naarheid of 'n skerper reuksin op. Hierdie veranderinge is 'n normale teken dat jou liggaam hard werk om die swangerskap te ondersteun.",
    },
    tip: {
      en: "Rest when you can — a 20-minute lie-down after work can make a real difference to early-pregnancy fatigue.",
      af: "Rus wanneer jy kan — om 20 minute ná werk te gaan lê, kan 'n groot verskil aan vroeë swangerskapsmoegheid maak.",
    },
    clinical: {
      en: "Now is a good time to book your first antenatal visit; the WHO and South Africa's BANC Plus model recommend a first contact before 12 weeks. You can also register on MomConnect (dial *134*550*2#), the free National Department of Health service that sends stage-based messages. Avoid alcohol and smoking, and check any medicines with a pharmacist or doctor.",
      af: "Dit is 'n goeie tyd om jou eerste voorgeboortebesoek te bespreek; die WGO en Suid-Afrika se BANC Plus-model beveel 'n eerste besoek voor 12 weke aan. Jy kan ook op MomConnect registreer (skakel *134*550*2#), die gratis diens van die Nasionale Departement van Gesondheid wat boodskappe volgens jou stadium stuur. Vermy alkohol en rook, en vra 'n apteker of dokter oor enige medisyne wat jy gebruik.",
    },
    research: ['folic-acid'],
  },
  {
    week: 6,
    size: { en: "Sweet pea", af: "Ertjie" },
    art: 'pea',
    lengthCm: 0.6,
    weightG: 0,
    measure: 'crl',
    baby: {
      en: "Your baby's heart is now beating, and on an early vaginal sonar a flicker may sometimes be seen. The neural tube has usually closed, and small buds that will become arms and legs are appearing. Features such as the eyes, ears and jaw are starting to form.",
      af: "Jou baba se hartjie klop nou, en op 'n vroeë vaginale sonar kan 'n flikkering soms gesien word. Die neurale buis het gewoonlik reeds toegegaan, en klein knoppies wat arms en bene sal word, verskyn. Kenmerke soos die oë, ore en kakebeen begin vorm.",
    },
    body: {
      en: "Nausea often begins around now and, despite the name 'morning sickness', can happen at any time of day. You may feel very tired, emotional or bloated as progesterone slows digestion. Your uterus is growing, though your tummy will not show for a while yet.",
      af: "Naarheid begin dikwels omtrent nou en kan, ondanks die naam 'oggendnaarheid', op enige tyd van die dag voorkom. Jy voel dalk baie moeg, emosioneel of opgeblaas omdat progesteroon jou spysvertering vertraag. Jou baarmoeder groei, hoewel jou maag nog 'n ruk lank nie sal wys nie.",
    },
    tip: {
      en: "Eat small, frequent snacks such as dry crackers or Marie biscuits — an empty stomach often makes nausea worse.",
      af: "Eet klein, gereelde peuselhappies soos droë beskuitjies of Marie-koekies — 'n leë maag maak naarheid dikwels erger.",
    },
    clinical: {
      en: "The WHO 2016 recommendations support ginger, chamomile, vitamin B6 and acupressure for nausea, based on preference and availability. Contact your clinic or doctor if you cannot keep fluids down for 24 hours, are losing weight or feel dizzy, as this may be hyperemesis gravidarum, which is treatable. Keep taking folic acid daily.",
      af: "Die WGO se 2016-aanbevelings ondersteun gemmer, kamille, vitamien B6 en akkupressuur vir naarheid, na gelang van voorkeur en beskikbaarheid. Kontak jou kliniek of dokter as jy vir 24 uur geen vloeistof kan inhou nie, gewig verloor of duiselig voel, want dit kan hyperemesis gravidarum wees, wat behandel kan word. Hou aan om daagliks foliensuur te neem.",
    },
    research: ['folic-acid', 'nausea'],
  },
  {
    week: 7,
    size: { en: "Blueberry", af: "Bloubessie" },
    art: 'blueberry',
    lengthCm: 1.0,
    weightG: 0,
    measure: 'crl',
    baby: {
      en: "Your baby's brain is growing rapidly and the early structures of the face are forming. The arm buds are lengthening and paddle-like hands are appearing. The kidneys, liver and digestive tract are beginning to develop.",
      af: "Jou baba se brein groei vinnig en die vroeë strukture van die gesiggie vorm. Die armknoppies word langer en spaanagtige handjies verskyn. Die niere, lewer en spysverteringskanaal begin ontwikkel.",
    },
    body: {
      en: "Your blood volume has started to increase, which can make you feel warmer and more thirsty than usual. Breast changes, including darker areolas and visible veins, are common. Mood swings are normal as hormone levels climb quickly.",
      af: "Jou bloedvolume het begin toeneem, wat jou warmer en dorstiger as gewoonlik kan laat voel. Borsveranderinge, soos donkerder tepelhowe en sigbare are, is algemeen. Gemoedskommelinge is normaal omdat hormoonvlakke vinnig styg.",
    },
    tip: {
      en: "Keep a water bottle with you through the warm Pretoria days and sip regularly; a slice of lemon or ginger may help with nausea too.",
      af: "Hou 'n waterbottel by jou in die warm Pretoriase dae en neem gereeld 'n slukkie; 'n skyfie suurlemoen of gemmer kan ook teen naarheid help.",
    },
    clinical: {
      en: "At your booking visit in South Africa, you will be offered routine tests including HIV, syphilis, blood group and Rhesus factor, and haemoglobin (Hb). These tests are standard for everyone and help your care team support you early. Write down your questions beforehand so nothing gets forgotten.",
      af: "By jou eerste besoek in Suid-Afrika sal roetinetoetse aangebied word, insluitend vir MIV, sifilis, bloedgroep en Rhesusfaktor, asook hemoglobien (Hb). Hierdie toetse is standaard vir almal en help jou sorgspan om jou vroeg te ondersteun. Skryf jou vrae vooraf neer sodat jy niks vergeet nie.",
    },
    research: ['folic-acid', 'nausea'],
  },
  {
    week: 8,
    size: { en: "Raspberry", af: "Framboos" },
    art: 'raspberry',
    lengthCm: 1.6,
    weightG: 1,
    measure: 'crl',
    baby: {
      en: "Your baby's fingers and toes are beginning to form, though they are still webbed. The heart is developing its four chambers and beats fast, around 150 to 170 times a minute. Tiny spontaneous movements have started, although you will not feel them for many weeks.",
      af: "Jou baba se vingers en tone begin vorm, al is hulle nog met vliesies aan mekaar verbind. Die hart ontwikkel sy vier kamers en klop vinnig, omtrent 150 tot 170 keer per minuut. Klein spontane bewegings het begin, al sal jy dit nog vir baie weke nie voel nie.",
    },
    body: {
      en: "Your uterus is now about the size of an orange and may press on your bladder. Some women notice mild cramping or pulling as the uterus grows, and a heightened sense of smell and food aversions are common. Constipation can begin as progesterone relaxes the bowel.",
      af: "Jou baarmoeder is nou omtrent so groot soos 'n lemoen en kan op jou blaas druk. Party vroue voel effense krampe of 'n trekgevoel soos die baarmoeder groei, en 'n skerper reuksin en 'n afkeer van sekere kos is algemeen. Hardlywigheid kan begin omdat progesteroon die ingewande verslap.",
    },
    tip: {
      en: "Add fibre with oats, fruit and vegetables, and drink plenty of water to keep things moving comfortably.",
      af: "Eet meer vesel soos hawermout, vrugte en groente, en drink baie water om jou spysvertering gemaklik aan die gang te hou.",
    },
    clinical: {
      en: "Under BANC Plus, your first antenatal contact ideally happens before 12 weeks, when your clinic sister or doctor will take a history, check your blood pressure and arrange booking bloods. An early sonar, if available, can confirm your dates and how many babies are growing. Keep your Maternity Case Record with you at every visit.",
      af: "Volgens BANC Plus vind jou eerste voorgeboortebesoek verkieslik voor 12 weke plaas, wanneer die kliniekssuster of dokter jou geskiedenis sal neem, jou bloeddruk sal meet en bloedtoetse sal reël. 'n Vroeë sonar, indien beskikbaar, kan jou datums bevestig en wys hoeveel babas groei. Hou jou Maternity Case Record (swangerskaprekord) by elke besoek by jou.",
    },
    research: ['folic-acid', 'nausea', 'booking-visit'],
  },
  {
    week: 9,
    size: { en: "Grape", af: "Druiwekorrel" },
    art: 'grape',
    lengthCm: 2.3,
    weightG: 2,
    measure: 'crl',
    baby: {
      en: "The embryonic tail has disappeared and your baby looks increasingly human, with a recognisable head, eyelids and outer ears. Tiny muscles are developing, allowing your baby to make small jerky movements. The placenta is maturing and will soon take over hormone production.",
      af: "Die embrionale stertjie het verdwyn en jou baba lyk al hoe meer menslik, met 'n herkenbare kop, ooglede en buiteore. Klein spiertjies ontwikkel, sodat jou baba klein rukkerige bewegings kan maak. Die plasenta word sterker en sal binnekort die produksie van hormone oorneem.",
    },
    body: {
      en: "Pregnancy hormones are rising towards their peak, so nausea and fatigue may feel at their strongest. Your waistline might feel slightly thicker and your bras tighter. Feeling a little weepy or anxious is common and usually settles as the weeks pass.",
      af: "Swangerskapshormone styg nou na 'n hoogtepunt, so naarheid en moegheid kan op hul ergste voel. Jou middellyf voel dalk effens dikker en jou bra's stywer. Om 'n bietjie huilerig of angstig te voel, is algemeen en gaan gewoonlik oor soos die weke verbygaan.",
    },
    tip: {
      en: "Invest in a soft, supportive bra without underwire — your breasts will thank you for the extra comfort.",
      af: "Koop 'n sagte, ondersteunende bra sonder draad — jou borste sal die ekstra gemak waardeer.",
    },
    clinical: {
      en: "The WHO recommends iron and folic acid supplementation throughout pregnancy to reduce the risk of maternal anaemia, and South African guidelines include iron, folic acid and calcium for all pregnant women. If iron upsets your stomach, take it with food or at night and mention it at your next visit. Talk to your clinic sister about any medicines, herbal remedies or supplements you use.",
      af: "Die WGO beveel yster- en foliensuuraanvulling deur die hele swangerskap aan om die risiko van bloedarmoede te verlaag, en Suid-Afrikaanse riglyne sluit yster, foliensuur en kalsium vir alle swanger vroue in. As yster jou maag ontstel, neem dit saam met kos of saans en noem dit by jou volgende besoek. Gesels met die kliniekssuster oor enige medisyne, kruieremedies of aanvullings wat jy gebruik.",
    },
    research: ['folic-acid', 'nausea', 'booking-visit'],
  },
  {
    week: 10,
    size: { en: "Strawberry", af: "Aarbei" },
    art: 'strawberry',
    lengthCm: 3.1,
    weightG: 4,
    measure: 'crl',
    baby: {
      en: "This is a milestone week: your baby moves from the embryonic period to the fetal period, with all the major organs formed and now growing and maturing. Fingers and toes have separated and tiny nails are starting to grow. Tooth buds are forming beneath the gums.",
      af: "Dit is 'n mylpaalweek: jou baba beweeg van die embrionale na die fetale fase, met al die belangrikste organe gevorm wat nou verder groei en ryp word. Die vingers en tone is nou los van mekaar en klein vingernaels begin groei. Tandknoppies vorm onder die tandvleis.",
    },
    body: {
      en: "Your blood volume keeps rising, and the veins on your breasts and tummy may look more visible. Some women notice increased vaginal discharge, which is normal if it is thin, white and mild-smelling. Your clothes may start to feel snug around the waist.",
      af: "Jou bloedvolume neem steeds toe, en die are op jou borste en maag lyk dalk meer sigbaar. Party vroue merk meer vaginale afskeiding op, wat normaal is as dit dun, wit en met 'n ligte reuk is. Jou klere voel dalk al nouer om die middel.",
    },
    tip: {
      en: "Swap tight waistbands for stretchy pants, or loop a hair elastic through your jeans buttonhole for a little extra room.",
      af: "Ruil stywe broeke vir rekbares om, of haak 'n hare-rekkie deur die knoopsgat van jou jeans vir 'n bietjie ekstra ruimte.",
    },
    clinical: {
      en: "Between 11 and 14 weeks you may be offered a nuchal translucency (NT) scan, often combined with a blood test, to screen for chromosomal conditions and confirm your due date. In South Africa this is commonly done in private care and at some public facilities; your clinic or doctor can explain what is available to you. Screening is optional, and the choice is yours.",
      af: "Tussen 11 en 14 weke kan 'n nekdeursigtigheidsonar (NT-sonar), dikwels saam met 'n bloedtoets, aangebied word om vir chromosomale toestande te sif en jou verwagte datum te bevestig. In Suid-Afrika word dit algemeen in privaat sorg en by sommige openbare fasiliteite gedoen; jou kliniek of dokter kan verduidelik wat vir jou beskikbaar is. Sifting is opsioneel en die keuse is joune.",
    },
    research: ['folic-acid', 'nausea', 'booking-visit'],
  },
  {
    week: 11,
    size: { en: "Fig", af: "Vy" },
    art: 'fig',
    lengthCm: 4.1,
    weightG: 7,
    measure: 'crl',
    baby: {
      en: "Your baby's head still makes up about half of their length, but the body is catching up quickly. Hair follicles are forming and the diaphragm is developing, so your baby may even start to hiccup. Your baby can open and close their fists and kick, all without you feeling a thing.",
      af: "Jou baba se kop is steeds omtrent die helfte van sy lengte, maar die lyfie haal vinnig in. Haarfollikels vorm en die diafragma ontwikkel, so jou baba kan selfs begin hik. Jou baba kan die vuisies oop- en toemaak en skop, sonder dat jy iets daarvan voel.",
    },
    body: {
      en: "Some women find that nausea starts to ease from now, while for others it continues a little longer. You may notice your skin changing, with either a glow or some breakouts. Mild headaches can occur as your circulation adapts.",
      af: "Party vroue vind dat naarheid van nou af begin afneem, terwyl dit by ander nog 'n rukkie aanhou. Jy merk dalk veranderinge aan jou vel, met óf 'n gloed óf 'n paar puisies. Ligte hoofpyne kan voorkom terwyl jou bloedsomloop aanpas.",
    },
    tip: {
      en: "For headaches, rest in a cool room, drink water and eat regularly; paracetamol is generally considered safe, but check with your pharmacist first.",
      af: "Vir hoofpyn, rus in 'n koel kamer, drink water en eet gereeld; parasetamol word oor die algemeen as veilig beskou, maar vra eers jou apteker.",
    },
    clinical: {
      en: "If you have not yet booked, aim to attend your first antenatal visit before 12 weeks, as the WHO and the SA BANC Plus guidelines recommend. Early booking allows timely screening for HIV, syphilis, anaemia and blood pressure problems, as well as an early sonar for accurate dating. Keep taking iron and folic acid every day.",
      af: "As jy nog nie bespreek het nie, probeer om jou eerste voorgeboortebesoek voor 12 weke by te woon, soos die WGO en die SA BANC Plus-riglyne aanbeveel. Vroeë bespreking maak tydige sifting vir MIV, sifilis, bloedarmoede en bloeddrukprobleme moontlik, asook 'n vroeë sonar om jou datums akkuraat te bepaal. Hou aan om elke dag yster en foliensuur te neem.",
    },
    research: ['folic-acid', 'nausea', 'booking-visit'],
  },
  {
    week: 12,
    size: { en: "Lime", af: "Lemmetjie" },
    art: 'lime',
    lengthCm: 5.4,
    weightG: 14,
    measure: 'crl',
    baby: {
      en: "Your baby's reflexes are developing, and they may curl their fingers, squint or make sucking movements. The intestines, which grew partly into the umbilical cord, are moving back into the abdomen. The kidneys have started producing urine.",
      af: "Jou baba se reflekse ontwikkel, en hy of sy kan die vingertjies krul, die oë toeknyp of suigbewegings maak. Die ingewande, wat gedeeltelik in die naelstring ingegroei het, skuif nou terug in die buikholte. Die niere het begin om urine te produseer.",
    },
    body: {
      en: "Your uterus is rising above your pubic bone, and your doctor may be able to feel it by pressing gently on your lower tummy. Many women feel their energy beginning to return. Lightheadedness when standing up quickly is common because pregnancy hormones relax your blood vessels.",
      af: "Jou baarmoeder styg nou bo jou skaambeen uit, en jou dokter kan dit dalk voel deur saggies op jou onderbuik te druk. Baie vroue voel hoe hul energie begin terugkeer. Ligtheid in die kop wanneer jy vinnig opstaan, is algemeen omdat swangerskapshormone jou bloedvate laat verslap.",
    },
    tip: {
      en: "Stand up slowly, especially after lying down, and keep a snack handy to steady your blood sugar.",
      af: "Staan stadig op, veral as jy gelê het, en hou 'n peuselhappie byderhand om jou bloedsuiker stabiel te hou.",
    },
    clinical: {
      en: "The WHO recommends one ultrasound scan before 24 weeks to estimate gestational age, detect multiple pregnancies and check the placenta; a dating sonar around now is ideal. This also marks the end of the key folic acid window for preventing neural tube defects, although iron and folic acid supplementation continues throughout pregnancy. Ask about the Td vaccine schedule at your visit.",
      af: "Die WGO beveel een sonar voor 24 weke aan om die swangerskapsduur te bepaal, meerlingswangerskappe op te spoor en die plasenta na te gaan; 'n dateringsonar omtrent nou is ideaal. Dit is ook die einde van die belangrikste foliensuurtydperk om neurale buisdefekte te voorkom, hoewel yster- en foliensuuraanvulling deur die hele swangerskap voortgaan. Vra by jou besoek oor die skedule vir die Td-inenting.",
    },
    research: ['folic-acid', 'nausea', 'booking-visit'],
  },
  {
    week: 13,
    size: { en: "Lemon", af: "Suurlemoen" },
    art: 'lemon',
    lengthCm: 7.4,
    weightG: 23,
    measure: 'crl',
    baby: {
      en: "Your baby's vocal cords are forming, and tiny bones are hardening in the arms and legs. Unique fingerprints are beginning to develop on the fingertips. Your baby can bring a hand to the mouth and may even suck a thumb.",
      af: "Jou baba se stembande vorm, en klein beentjies in die arms en bene begin verhard. Unieke vingerafdrukke begin op die vingerpunte ontwikkel. Jou baba kan 'n handjie na die mond bring en selfs aan 'n duim suig.",
    },
    body: {
      en: "You are nearing the end of the first trimester, and the risk of miscarriage is much lower from here. Nausea and tiredness often ease, and your appetite may return. A small bump may begin to show, especially if this is not your first pregnancy.",
      af: "Jy is amper aan die einde van die eerste trimester, en die risiko van 'n miskraam is van nou af baie laer. Naarheid en moegheid neem dikwels af, en jou eetlus keer dalk terug. 'n Klein maagie kan begin wys, veral as dit nie jou eerste swangerskap is nie.",
    },
    tip: {
      en: "Take a weekly bump photo in the same spot and light — it is a lovely record to look back on.",
      af: "Neem elke week 'n foto van jou maag op dieselfde plek en in dieselfde lig — dit is 'n pragtige herinnering om later na te kyk.",
    },
    clinical: {
      en: "If you are not yet booked, it is still very worthwhile to attend now; antenatal care gives you access to screening and supplements. Your booking blood results (HIV, syphilis, blood group and Rh, Hb) should be discussed with you, and in South Africa HIV testing is repeated later in pregnancy. Ask if anything is unclear — it is your right to understand your results.",
      af: "As jy nog nie bespreek het nie, is dit steeds baie die moeite werd om nou te gaan; voorgeboortesorg gee jou toegang tot sifting en aanvullings. Die uitslae van jou eerste bloedtoetse (MIV, sifilis, bloedgroep en Rh, Hb) moet met jou bespreek word, en in Suid-Afrika word MIV-toetse later in die swangerskap herhaal. Vra as iets onduidelik is — dit is jou reg om jou uitslae te verstaan.",
    },
    research: ['booking-visit'],
  },
  {
    week: 14,
    size: { en: "Naartjie", af: "Nartjie" },
    art: 'naartjie',
    lengthCm: 8.7,
    weightG: 43,
    measure: 'crl',
    baby: {
      en: "Welcome to the second trimester! Your baby's neck is getting longer and the head is becoming more upright. Fine, soft hair called lanugo is beginning to cover the skin, and your baby can make facial expressions such as frowning.",
      af: "Welkom in die tweede trimester! Jou baba se nek word langer en die kop staan meer regop. Fyn, sagte donshaartjies, wat lanugo genoem word, begin die vel bedek, en jou baba kan gesigsuitdrukkings maak, soos frons.",
    },
    body: {
      en: "Many women feel a welcome return of energy in the second trimester. Your gums may bleed more easily when brushing because of hormonal changes and increased blood flow. A dark line down your tummy, the linea nigra, may begin to appear.",
      af: "Baie vroue ervaar 'n welkome terugkeer van energie in die tweede trimester. Jou tandvleis kan makliker bloei wanneer jy tande borsel weens hormoonveranderinge en verhoogde bloedvloei. 'n Donker lyn teen jou maag af, die linea nigra, kan begin verskyn.",
    },
    tip: {
      en: "Use a soft toothbrush, floss gently and book a dental check-up — dental care is safe and recommended in pregnancy.",
      af: "Gebruik 'n sagte tandeborsel, gebruik tandevlos saggies en bespreek 'n tandheelkundige ondersoek — tandsorg is veilig en word tydens swangerskap aanbeveel.",
    },
    clinical: {
      en: "South African guidelines recommend daily calcium supplementation in pregnancy to lower the risk of preeclampsia, alongside iron and folic acid. Take calcium and iron at different times of day, ideally a few hours apart, as calcium can reduce iron absorption. Continue to attend each scheduled BANC Plus contact.",
      af: "Suid-Afrikaanse riglyne beveel daaglikse kalsiumaanvulling tydens swangerskap aan om die risiko van pre-eklampsie te verlaag, saam met yster en foliensuur. Neem kalsium en yster op verskillende tye van die dag, verkieslik 'n paar uur uitmekaar, want kalsium kan ysteropname verminder. Woon steeds elke geskeduleerde BANC Plus-besoek by.",
    },
    research: ['booking-visit'],
  },
  {
    week: 15,
    size: { en: "Apple", af: "Appel" },
    art: 'apple',
    lengthCm: 10.1,
    weightG: 70,
    measure: 'crl',
    baby: {
      en: "Your baby's skeleton is continuing to harden, and the bones are now clearly visible on a sonar. The ears are moving into their final position, and the eyes, though still closed, are beginning to sense light through the lids. Your baby is moving a lot — wriggling, stretching and turning somersaults.",
      af: "Jou baba se skelet word al hoe harder, en die bene is nou duidelik op 'n sonar sigbaar. Die ore skuif na hul finale posisie, en die oë, hoewel nog toe, begin lig deur die ooglede waarneem. Jou baba beweeg baie — kronkel, strek en slaan bollemakiesie.",
    },
    body: {
      en: "Increased blood volume may cause a stuffy nose or occasional nosebleeds, known as pregnancy rhinitis. Your appetite may grow as nausea fades. Some women feel a growing sense of connection as the pregnancy becomes more real.",
      af: "Die verhoogde bloedvolume kan 'n toe neus of af en toe 'n neusbloeding veroorsaak, wat swangerskaprinitis genoem word. Jou eetlus kan toeneem soos die naarheid verdwyn. Party vroue voel 'n groeiende band met hul baba soos die swangerskap meer werklik word.",
    },
    tip: {
      en: "A saline nasal spray and a bowl of water in your bedroom can ease a blocked nose, especially in dry Highveld weather.",
      af: "'n Soutwater-neussproei en 'n bak water in jou slaapkamer kan 'n toe neus verlig, veral in die droë Hoëveldse weer.",
    },
    clinical: {
      en: "A balanced diet with protein, whole grains, fruit, vegetables and dairy supports your baby's growth; the WHO advises healthy eating and staying physically active during pregnancy. Avoid unpasteurised dairy, raw or undercooked meat and eggs, and limit caffeine to about 200 mg a day (roughly two cups of coffee). Your next routine BANC Plus contact is usually around 20 weeks.",
      af: "'n Gebalanseerde dieet met proteïen, volgraan, vrugte, groente en suiwel ondersteun jou baba se groei; die WGO beveel gesonde eetgewoontes en fisiese aktiwiteit tydens swangerskap aan. Vermy ongepasteuriseerde suiwel, rou of halfgaar vleis en eiers, en beperk kafeïen tot omtrent 200 mg per dag (sowat twee koppies koffie). Jou volgende roetine BANC Plus-besoek is gewoonlik omtrent 20 weke.",
    },
  },
  {
    week: 16,
    size: { en: "Avocado", af: "Avokado" },
    art: 'avocado',
    lengthCm: 11.6,
    weightG: 100,
    measure: 'crl',
    baby: {
      en: "Your baby's facial muscles are developing, and the eyes can make slow side-to-side movements behind the closed lids. The nervous system is connecting more and more with the muscles, so movements are becoming better coordinated. Toenails are growing, and the umbilical cord is thickening to carry more nutrients.",
      af: "Jou baba se gesigspiere ontwikkel, en die oë kan stadig van kant tot kant agter die geslote ooglede beweeg. Die senuweestelsel verbind al hoe meer met die spiere, sodat bewegings beter gekoördineer raak. Toonnaels groei, en die naelstring word dikker om meer voedingstowwe te vervoer.",
    },
    body: {
      en: "Some women, especially those who have been pregnant before, notice the first flutters of movement from around now. Your bump is becoming more noticeable as the uterus grows towards your belly button. Backache can start as your posture shifts.",
      af: "Party vroue, veral dié wat al voorheen swanger was, voel van nou af die eerste fladderende bewegings. Jou maag word meer opvallend soos die baarmoeder na jou naeltjie toe groei. Rugpyn kan begin soos jou postuur verander.",
    },
    tip: {
      en: "Wear low, supportive shoes and bend your knees when lifting to protect your back.",
      af: "Dra lae, ondersteunende skoene en buig jou knieë wanneer jy iets optel om jou rug te beskerm.",
    },
    clinical: {
      en: "The WHO recommends regular physical activity in pregnancy, and ACOG suggests about 150 minutes of moderate exercise a week, such as walking or swimming, if your pregnancy is uncomplicated. Avoid contact sports and activities with a risk of falling, and stop if you feel pain, dizziness or notice bleeding. In Pretoria's heat, exercise in the cool early morning or evening.",
      af: "Die WGO beveel gereelde fisiese aktiwiteit tydens swangerskap aan, en ACOG stel ongeveer 150 minute matige oefening per week voor, soos stap of swem, as jou swangerskap ongekompliseerd is. Vermy kontaksport en aktiwiteite waar jy kan val, en hou op as jy pyn of duiseligheid ervaar of bloeding opmerk. In Pretoria se hitte is dit beter om in die koel oggend of aand te oefen.",
    },
  },
  {
    week: 17,
    size: { en: "Pomegranate", af: "Granaat" },
    art: 'pomegranate',
    lengthCm: 13.0,
    weightG: 140,
    measure: 'crl',
    baby: {
      en: "Your baby is starting to build fat stores under the skin, which will help with temperature control after birth. The skeleton is changing from soft cartilage to bone, and the umbilical cord is growing stronger. Sweat glands are developing.",
      af: "Jou baba begin vetreserwes onder die vel opbou, wat ná geboorte sal help om die liggaamstemperatuur te reguleer. Die skelet verander van sagte kraakbeen na been, en die naelstring word sterker. Sweetkliere ontwikkel.",
    },
    body: {
      en: "Your growing uterus may cause sharp, brief twinges on either side of your lower tummy, known as round ligament pain. Your heart is working harder, pumping more blood with each beat. You may feel warmer than usual and sweat more easily.",
      af: "Jou groeiende baarmoeder kan skerp, kortstondige steke aan weerskante van jou onderbuik veroorsaak, wat rondeligamentpyn genoem word. Jou hart werk harder en pomp met elke slag meer bloed. Jy voel dalk warmer as gewoonlik en sweet makliker.",
    },
    tip: {
      en: "Move slowly when changing position, and try bending your knees towards your tummy to ease round ligament twinges.",
      af: "Beweeg stadig wanneer jy van posisie verander, en probeer om jou knieë na jou maag toe te buig om rondeligamentsteke te verlig.",
    },
    clinical: {
      en: "Your detailed anatomy scan is usually done between 18 and 22 weeks, so now is a good time to book it if it has not been arranged yet. Ask your doctor or clinic whether it will be done at a hospital, a sonar practice or your antenatal clinic. Any sharp pain that does not settle with rest, or pain with bleeding or fever, should be checked.",
      af: "Jou gedetailleerde anatomiese sonar word gewoonlik tussen 18 en 22 weke gedoen, so dit is nou 'n goeie tyd om dit te bespreek as dit nog nie gereël is nie. Vra jou dokter of kliniek of dit by 'n hospitaal, 'n sonarpraktyk of jou voorgeboortekliniek gedoen sal word. Enige skerp pyn wat nie met rus bedaar nie, of pyn met bloeding of koors, moet nagegaan word.",
    },
    research: ['anatomy-scan'],
  },
  {
    week: 18,
    size: { en: "Bell pepper", af: "Soetrissie" },
    art: 'bellPepper',
    lengthCm: 14.2,
    weightG: 190,
    measure: 'crl',
    baby: {
      en: "Your baby's ears are now in position and the tiny bones of the inner ear are hardening, so your baby may soon begin to hear sounds such as your heartbeat and voice. Nerves are being coated in myelin, a protective layer that speeds up messages. Your baby yawns, hiccups and stretches.",
      af: "Jou baba se ore is nou op hul plek en die klein beentjies van die binneoor verhard, sodat jou baba binnekort klanke soos jou hartklop en stem kan begin hoor. Senuwees word met miëlien bedek, 'n beskermende laag wat boodskappe vinniger laat beweeg. Jou baba gaap, hik en strek.",
    },
    body: {
      en: "Many first-time mothers feel the first gentle flutters, often described as bubbles or butterflies, between 18 and 22 weeks. Your appetite may be strong, and your blood pressure is often slightly lower than usual in mid-pregnancy. Your feet may begin to swell, particularly on hot days.",
      af: "Baie vroue wat vir die eerste keer swanger is, voel die eerste sagte fladderinge, wat dikwels soos borreltjies of skoenlappers beskryf word, tussen 18 en 22 weke. Jou eetlus is dalk sterk, en jou bloeddruk is in die middel van die swangerskap dikwels effens laer as gewoonlik. Jou voete kan begin swel, veral op warm dae.",
    },
    tip: {
      en: "Put your feet up for a few minutes several times a day, and choose loose, breathable cotton clothing in the heat.",
      af: "Sit jou voete 'n paar keer per dag vir 'n paar minute hoog, en kies los katoenklere wat goed asemhaal in die hitte.",
    },
    clinical: {
      en: "The anatomy scan between 18 and 22 weeks checks your baby's organs and growth, the position of the placenta and the amount of amniotic fluid; ACOG and RCOG both recommend this mid-pregnancy scan. Most scans are reassuring, and if anything needs follow-up your team will explain the next steps. You can usually find out the sex at this scan if you wish.",
      af: "Die anatomiese sonar tussen 18 en 22 weke kyk na jou baba se organe en groei, die posisie van die plasenta en die hoeveelheid vrugwater; ACOG en RCOG beveel albei hierdie sonar in die middel van die swangerskap aan. Die meeste sonars is gerusstellend, en as iets opvolg nodig het, sal jou span die volgende stappe verduidelik. Jy kan gewoonlik by hierdie sonar uitvind of dit 'n seuntjie of dogtertjie is, as jy wil.",
    },
    research: ['anatomy-scan'],
  },
  {
    week: 19,
    size: { en: "Mango", af: "Mango" },
    art: 'mango',
    lengthCm: 15.3,
    weightG: 240,
    measure: 'crl',
    baby: {
      en: "A protective, creamy coating called vernix caseosa is forming on your baby's skin to shield it from the amniotic fluid. The senses are developing fast, as the areas of the brain for smell, taste, hearing, sight and touch mature. If your baby is a girl, her ovaries already contain millions of eggs.",
      af: "'n Beskermende, romerige laag wat vernix caseosa genoem word, vorm op jou baba se vel om dit teen die vrugwater te beskerm. Die sintuie ontwikkel vinnig namate die dele van die brein vir reuk, smaak, gehoor, sig en aanraking ryper word. As jou baba 'n dogtertjie is, bevat haar eierstokke reeds miljoene eierselle.",
    },
    body: {
      en: "You may notice skin changes, such as darker patches on the face (melasma) or a more visible linea nigra. Leg cramps, especially at night, are common from mid-pregnancy. Your centre of gravity is shifting as your bump grows.",
      af: "Jy merk dalk veranderinge aan jou vel, soos donkerder kolle op die gesig (melasma) of 'n meer sigbare linea nigra. Beenkrampe, veral snags, is algemeen vanaf die middel van die swangerskap. Jou swaartepunt verskuif soos jou maag groei.",
    },
    tip: {
      en: "Wear a wide-brimmed hat and SPF 30+ sunscreen outdoors, as sunlight can darken pregnancy pigmentation.",
      af: "Dra 'n hoed met 'n breë rand en SPF 30+-sonskerm buite, want sonlig kan swangerskapspigmentasie donkerder maak.",
    },
    clinical: {
      en: "For leg cramps, the WHO 2016 recommendations note that magnesium, calcium or non-drug options such as stretching can be used, depending on preference. Gently stretching your calf by flexing your foot towards you often helps in the moment. Keep taking your calcium supplement as advised by your clinic.",
      af: "Vir beenkrampe noem die WGO se 2016-aanbevelings dat magnesium, kalsium of nie-medikamentele opsies soos strekoefeninge gebruik kan word, na gelang van voorkeur. Om jou kuit saggies te strek deur jou voet na jou toe te buig, help dikwels op die oomblik self. Hou aan om jou kalsiumaanvulling te neem soos jou kliniek aanbeveel.",
    },
    research: ['anatomy-scan'],
  },
  {
    week: 20,
    size: { en: "Banana", af: "Piesang" },
    art: 'banana',
    lengthCm: 25.6,
    weightG: 300,
    measure: 'ch',
    baby: {
      en: "Halfway there! From this week your baby is measured from head to heel, which is why the length seems to jump. Your baby is swallowing amniotic fluid, which helps the digestive system practise, and meconium (the first stool) is starting to form in the bowel. Many babies can now hear muffled sounds from outside.",
      af: "Halfpad! Van hierdie week af word jou baba van kop tot hakskeen gemeet, daarom lyk dit of die lengte skielik spring. Jou baba sluk vrugwater, wat die spysverteringstelsel help oefen, en mekonium (die eerste stoelgang) begin in die ingewande vorm. Baie babas kan nou gedempte klanke van buite af hoor.",
    },
    body: {
      en: "The top of your uterus has reached about the level of your belly button. You will likely feel your baby's movements more clearly, though the pattern is still irregular. Some women notice mild, painless tightenings of the uterus called Braxton Hicks contractions.",
      af: "Die bokant van jou baarmoeder is nou omtrent op die hoogte van jou naeltjie. Jy sal jou baba se bewegings waarskynlik duideliker voel, al is die patroon nog onreëlmatig. Party vroue merk ligte, pynlose stywerwordings van die baarmoeder op, wat Braxton Hicks-kontraksies genoem word.",
    },
    tip: {
      en: "Talk, sing or read to your baby — your voice is one of the first sounds your baby will learn to recognise.",
      af: "Praat, sing of lees vir jou baba — jou stem is een van die eerste klanke wat jou baba sal leer herken.",
    },
    clinical: {
      en: "Under BANC Plus, a routine contact usually takes place around 20 weeks, including blood pressure, a urine test and measuring your symphysis-fundal height to monitor growth. From 20 weeks preeclampsia becomes possible, so learn the warning signs: a severe headache, blurred vision or flashing lights, pain under the ribs, or sudden swelling of the face and hands. If you notice any of these, contact your clinic or go to hospital the same day.",
      af: "Volgens BANC Plus vind 'n roetinebesoek gewoonlik omtrent 20 weke plaas, met bloeddrukmeting, 'n urinetoets en die meting van jou simfise-fundushoogte om groei te monitor. Vanaf 20 weke kan pre-eklampsie voorkom, so leer die waarskuwingstekens: erge hoofpyn, dowwe sig of flitsende ligte, pyn onder die ribbes, of skielike swelling van die gesig en hande. As jy enige hiervan opmerk, kontak jou kliniek of gaan dieselfde dag hospitaal toe.",
    },
    research: ['anatomy-scan', 'preeclampsia'],
  },
  {
    week: 21,
    size: { en: "Carrot", af: "Wortel" },
    art: 'carrot',
    lengthCm: 26.7,
    weightG: 360,
    measure: 'ch',
    baby: {
      en: "Your baby's movements are becoming stronger and more frequent, and you may notice periods of activity and rest. The eyebrows and eyelids are fully formed, and the bone marrow has begun producing blood cells. Taste buds are developing, and your baby can taste flavours from your diet in the amniotic fluid.",
      af: "Jou baba se bewegings word sterker en meer gereeld, en jy merk dalk tye van aktiwiteit en rus op. Die wenkbroue en ooglede is volledig gevorm, en die beenmurg het begin om bloedselle te maak. Smaakknoppies ontwikkel, en jou baba kan geure van jou kos in die vrugwater proe.",
    },
    body: {
      en: "Increased vaginal discharge is normal, but itching, a strong smell or a change in colour may signal an infection worth checking. Varicose veins in the legs or vulva can appear as blood volume rises. You may feel more breathless as your growing uterus presses upward.",
      af: "Meer vaginale afskeiding is normaal, maar jeuk, 'n sterk reuk of 'n kleurverandering kan op 'n infeksie dui wat nagegaan moet word. Spatare in die bene of vulva kan verskyn soos die bloedvolume toeneem. Jy voel dalk meer uitasem soos jou groeiende baarmoeder opwaarts druk.",
    },
    tip: {
      en: "Avoid standing in one position for long, and try support stockings and raising your legs to ease varicose veins.",
      af: "Vermy om lank op een plek te staan, en probeer steunkouse en om jou bene hoog te sit om spatare te verlig.",
    },
    clinical: {
      en: "If your anatomy scan is still to come, it is generally best done before 22 weeks. The WHO 2016 guidance suggests compression stockings, leg elevation and water immersion for varicose veins and oedema. Your clinic sister will check your blood pressure and urine at every visit, so keep the preeclampsia warning signs in mind.",
      af: "As jou anatomiese sonar nog moet kom, word dit oor die algemeen verkieslik voor 22 weke gedoen. Die WGO se 2016-riglyne stel steunkouse, om die bene hoog te sit en onderdompeling in water voor vir spatare en edeem. Die kliniekssuster sal by elke besoek jou bloeddruk en urine nagaan, so hou die waarskuwingstekens van pre-eklampsie in gedagte.",
    },
    research: ['anatomy-scan', 'preeclampsia'],
  },
  {
    week: 22,
    size: { en: "Baby marrow", af: "Murgpampoentjie" },
    art: 'courgette',
    lengthCm: 27.8,
    weightG: 430,
    measure: 'ch',
    baby: {
      en: "Your baby looks like a miniature newborn, though still lean, with lips, eyelids and eyebrows clearly defined. The sense of touch is developing, and your baby may stroke their face or grasp the umbilical cord. The pancreas, an important organ for producing hormones such as insulin, is developing steadily.",
      af: "Jou baba lyk soos 'n klein pasgeborene, al is hy of sy nog maer, met duidelike lippies, ooglede en wenkbroue. Die tassin ontwikkel, en jou baba streel dalk oor die gesiggie of gryp die naelstring vas. Die pankreas, 'n belangrike orgaan wat hormone soos insulien vervaardig, ontwikkel geleidelik.",
    },
    body: {
      en: "Stretch marks may begin to appear on your tummy, hips or breasts as your skin stretches. Your belly button may start to flatten or pop out. Heartburn is common as progesterone relaxes the valve at the top of the stomach.",
      af: "Rekmerke kan op jou maag, heupe of borste begin verskyn soos jou vel rek. Jou naeltjie kan plat word of begin uitsteek. Sooibrand is algemeen omdat progesteroon die klep bo-aan die maag verslap.",
    },
    tip: {
      en: "Eat smaller meals, avoid lying down within two hours of eating, and raise the head of your bed slightly to ease heartburn.",
      af: "Eet kleiner maaltye, vermy om binne twee uur ná ete te gaan lê, en lig die koppenent van jou bed effens om sooibrand te verlig.",
    },
    clinical: {
      en: "The WHO 2016 recommendations advise diet and lifestyle changes as first-line care for heartburn, with antacids if symptoms persist. Some antacids can reduce iron absorption, so take them at a different time from your iron tablet. Report severe pain under the ribs, especially with a headache, as this can be a sign of preeclampsia rather than heartburn.",
      af: "Die WGO se 2016-aanbevelings stel dieet- en leefstylveranderinge voor as die eerste stap vir sooibrand, met teensuurmiddels as die simptome aanhou. Sommige teensuurmiddels kan ysteropname verminder, so neem dit op 'n ander tyd as jou ystertablet. Rapporteer erge pyn onder die ribbes, veral saam met hoofpyn, want dit kan eerder 'n teken van pre-eklampsie as sooibrand wees.",
    },
    research: ['anatomy-scan', 'preeclampsia'],
  },
  {
    week: 23,
    size: { en: "Mealie (corn cob)", af: "Mielie" },
    art: 'mealie',
    lengthCm: 28.9,
    weightG: 501,
    measure: 'ch',
    baby: {
      en: "Your baby's hearing is improving, and loud sounds may make your baby startle or move. Blood vessels in the lungs are developing in preparation for breathing. Your baby is gaining weight steadily, and the skin, though still wrinkly, is becoming less translucent.",
      af: "Jou baba se gehoor verbeter, en harde geluide kan jou baba laat skrik of beweeg. Bloedvate in die longe ontwikkel ter voorbereiding vir asemhaling. Jou baba tel geleidelik gewig op, en die vel, hoewel nog plooierig, word minder deurskynend.",
    },
    body: {
      en: "You might notice swollen ankles and feet towards the end of the day, especially in hot weather. Your body is producing more blood and fluid, which is normal. Some women experience mild back or pelvic discomfort as ligaments soften.",
      af: "Jy merk dalk dat jou enkels en voete teen die einde van die dag geswel is, veral in warm weer. Jou liggaam maak meer bloed en vloeistof aan, wat normaal is. Party vroue ervaar ligte rug- of bekkenongemak soos die ligamente sagter word.",
    },
    tip: {
      en: "On hot Pretoria afternoons, a cool footbath and resting on your left side can help ease swollen ankles.",
      af: "Op warm Pretoriase middae kan 'n koel voetbad en om op jou linkersy te rus, help om geswelde enkels te verlig.",
    },
    clinical: {
      en: "Gradual swelling of the feet and ankles is common, but sudden swelling of the face or hands, or swelling with a headache or visual changes, needs same-day assessment for preeclampsia. The blood pressure check at each visit is one of the most important parts of antenatal care. If you have a home blood pressure monitor, you can log readings in the app to share with your clinic.",
      af: "Geleidelike swelling van die voete en enkels is algemeen, maar skielike swelling van die gesig of hande, of swelling saam met hoofpyn of sigveranderinge, moet dieselfde dag vir pre-eklampsie nagegaan word. Die meting van jou bloeddruk by elke besoek is een van die belangrikste dele van voorgeboortesorg. As jy 'n bloeddrukmeter tuis het, kan jy jou lesings in die toep aanteken om met jou kliniek te deel.",
    },
    research: ['preeclampsia'],
  },
  {
    week: 24,
    size: { en: "Spanspek", af: "Spanspek" },
    art: 'spanspek',
    lengthCm: 30.0,
    weightG: 600,
    measure: 'ch',
    baby: {
      en: "Your baby has reached an important milestone: with specialised neonatal intensive care, babies born from around now have a chance of survival. The lungs are developing branches and the cells that will produce surfactant, which helps the air sacs stay open. Your baby's face is almost fully formed, with eyelashes and eyebrows.",
      af: "Jou baba het 'n belangrike mylpaal bereik: met gespesialiseerde neonatale intensiewe sorg het babas wat van omtrent nou af gebore word, 'n kans om te oorleef. Die longe ontwikkel vertakkings en die selle wat surfaktant sal produseer, wat die lugsakkies help oop bly. Jou baba se gesiggie is amper volledig gevorm, met wimpers en wenkbroue.",
    },
    body: {
      en: "Your uterus is now a few centimetres above your belly button. The skin over your tummy may feel itchy as it stretches. Some women find it harder to sleep comfortably as the bump grows.",
      af: "Jou baarmoeder is nou 'n paar sentimeter bo jou naeltjie. Die vel oor jou maag kan jeuk soos dit rek. Party vroue sukkel om gemaklik te slaap soos die maag groei.",
    },
    tip: {
      en: "Moisturise your tummy daily with a fragrance-free cream or oil to soothe itchy, stretching skin.",
      af: "Smeer jou maag daagliks met 'n reukvrye room of olie om jeukerige, rekkende vel te kalmeer.",
    },
    clinical: {
      en: "ACOG recommends screening for gestational diabetes between 24 and 28 weeks, usually with a glucose challenge test or an oral glucose tolerance test (OGTT). In South Africa, testing is often offered based on risk factors such as a high BMI, a family history of diabetes or a previous large baby, so ask your clinic or doctor whether it is advised for you. Intense itching of the palms and soles, especially at night, should be reported, as it can point to a liver condition called obstetric cholestasis.",
      af: "ACOG beveel aan dat daar tussen 24 en 28 weke vir swangerskapsdiabetes getoets word, gewoonlik met 'n glukose-uitdagingstoets of 'n orale glukosetoleransietoets (OGTT). In Suid-Afrika word die toets dikwels op grond van risikofaktore aangebied, soos 'n hoë BMI, diabetes in die familie of 'n vorige groot baba, so vra jou kliniek of dokter of dit vir jou aanbeveel word. Hewige jeuk aan die handpalms en voetsole, veral snags, moet gerapporteer word, want dit kan op 'n lewertoestand, obstetriese cholestase, dui.",
    },
    research: ['gdm-ogtt', 'preeclampsia'],
  },
  {
    week: 25,
    size: { en: "Cauliflower", af: "Blomkool" },
    art: 'cauliflower',
    lengthCm: 34.6,
    weightG: 660,
    measure: 'ch',
    baby: {
      en: "Your baby is filling out as fat builds up, and the skin is becoming smoother. The nostrils, which were plugged, are starting to open, and your baby practises breathing movements with amniotic fluid. Your baby may respond to your voice and touch with movements.",
      af: "Jou baba word voller soos vet opbou, en die vel word gladder. Die neusgaatjies, wat toe was, begin oopgaan, en jou baba oefen asemhalingsbewegings met vrugwater. Jou baba reageer dalk met bewegings op jou stem en aanraking.",
    },
    body: {
      en: "Your hair may look thicker and shinier because less is shed during pregnancy. Constipation, haemorrhoids or heartburn may bother you as digestion slows and your uterus presses on surrounding organs. Tingling or numbness in the hands, called carpal tunnel syndrome, can occur because of fluid retention.",
      af: "Jou hare lyk dalk dikker en blinker omdat minder hare tydens swangerskap uitval. Hardlywigheid, aambeie of sooibrand kan jou pla soos jou spysvertering vertraag en jou baarmoeder op die omliggende organe druk. Tinteling of gevoelloosheid in die hande, wat karpaletonnelsindroom genoem word, kan weens vogophoping voorkom.",
    },
    tip: {
      en: "Gently shake out your hands and avoid sleeping with your wrists bent; a wrist splint at night can ease carpal tunnel tingling.",
      af: "Skud jou hande saggies uit en vermy om met gebuigde polse te slaap; 'n polsspalk snags kan die tinteling van karpaletonnel verlig.",
    },
    clinical: {
      en: "If you have been referred for an OGTT, you will usually fast overnight, then have blood taken before and two hours after a sugary drink. Gestational diabetes is common and very manageable with diet, activity and sometimes medication. Your next BANC Plus contact is usually around 26 weeks.",
      af: "As jy vir 'n OGTT verwys is, sal jy gewoonlik oornag vas, en dan word bloed getrek voor en twee uur ná 'n soet drankie. Swangerskapsdiabetes is algemeen en kan baie goed met dieet, aktiwiteit en soms medikasie beheer word. Jou volgende BANC Plus-besoek is gewoonlik omtrent 26 weke.",
    },
    research: ['gdm-ogtt', 'preeclampsia'],
  },
  {
    week: 26,
    size: { en: "Head of lettuce", af: "Kop blaarslaai" },
    art: 'lettuce',
    lengthCm: 35.6,
    weightG: 760,
    measure: 'ch',
    baby: {
      en: "Your baby's eyes are beginning to open after being sealed shut for months, and your baby can now blink. Brain activity linked to hearing and sight is increasing, and your baby may respond to a light shone on your tummy. The lungs continue to develop and produce surfactant.",
      af: "Jou baba se oë begin oopgaan nadat dit maande lank toe was, en jou baba kan nou al met die oë knip. Breinaktiwiteit wat met gehoor en sig verband hou, neem toe, en jou baba reageer dalk op 'n lig wat op jou maag skyn. Die longe ontwikkel verder en produseer surfaktant.",
    },
    body: {
      en: "Sleep may become more challenging as you search for a comfortable position. You may notice your feet growing as ligaments relax. Braxton Hicks tightenings may become more noticeable, especially when you are active or have not had enough to drink.",
      af: "Slaap raak dalk moeiliker terwyl jy 'n gemaklike posisie probeer vind. Jy merk dalk dat jou voete groter word soos ligamente verslap. Braxton Hicks-stywerwordings kan meer opvallend raak, veral as jy aktief is of te min gedrink het.",
    },
    tip: {
      en: "Try a pregnancy pillow, or a regular pillow between your knees and under your bump, to support side-sleeping.",
      af: "Probeer 'n swangerskapkussing, of 'n gewone kussing tussen jou knieë en onder jou maag, om gemaklik op jou sy te slaap.",
    },
    clinical: {
      en: "Under BANC Plus there is usually a contact around 26 weeks to check your blood pressure, your baby's growth and your general wellbeing. In South Africa the Td (tetanus-diphtheria) vaccine is given in pregnancy through the national immunisation programme, and some private practices also offer Tdap for whooping cough protection between about 26 and 36 weeks; ask which is right for you. Haemoglobin is often rechecked in the third trimester to screen for anaemia.",
      af: "Volgens BANC Plus is daar gewoonlik 'n besoek omtrent 26 weke om jou bloeddruk, die baba se groei en jou algemene welstand na te gaan. In Suid-Afrika word die Td-inenting (tetanus-difterie) deur die nasionale immuniseringsprogram tydens swangerskap gegee, en sommige privaat praktyke bied ook Tdap tussen ongeveer 26 en 36 weke aan vir beskerming teen kinkhoes; vra watter een vir jou geskik is. Hemoglobien word dikwels in die derde trimester weer getoets om vir bloedarmoede te sif.",
    },
    research: ['gdm-ogtt', 'anaemia', 'td-vaccine', 'preeclampsia'],
  },
  {
    week: 27,
    size: { en: "English cucumber", af: "Engelse komkommer" },
    art: 'cucumber',
    lengthCm: 36.6,
    weightG: 875,
    measure: 'ch',
    baby: {
      en: "This is the last week of the second trimester. Your baby's brain is very active, and sleep and wake cycles are becoming more regular. Your baby may get hiccups, which you can feel as small, rhythmic jerks.",
      af: "Dit is die laaste week van die tweede trimester. Jou baba se brein is baie aktief, en slaap- en wakkersiklusse raak meer gereeld. Jou baba kry dalk die hik, wat jy as klein, ritmiese rukkies kan voel.",
    },
    body: {
      en: "You may feel more tired again as the third trimester approaches and your body works harder. Backache, leg cramps and restless legs are common. Your blood volume is now much higher than before pregnancy, which puts extra demand on your iron stores.",
      af: "Jy voel dalk weer moeër soos die derde trimester nader en jou liggaam harder werk. Rugpyn, beenkrampe en rustelose bene is algemeen. Jou bloedvolume is nou baie hoër as voor jou swangerskap, wat ekstra druk op jou ysterreserwes plaas.",
    },
    tip: {
      en: "Take your iron tablet with a glass of orange juice or vitamin C-rich fruit, and avoid tea or coffee for an hour either side of it.",
      af: "Neem jou ystertablet met 'n glas lemoensap of vrugte ryk aan vitamien C, en vermy tee of koffie 'n uur voor en ná die tablet.",
    },
    clinical: {
      en: "The WHO defines anaemia in pregnancy as a haemoglobin level below 11 g/dL, and it can cause tiredness, breathlessness and dizziness. South African guidelines recommend checking Hb at booking and again later in pregnancy, with treatment if levels are low. Tell your clinic sister if you feel unusually exhausted or short of breath.",
      af: "Die WGO definieer bloedarmoede tydens swangerskap as 'n hemoglobienvlak laer as 11 g/dL, en dit kan moegheid, kortasem en duiseligheid veroorsaak. Suid-Afrikaanse riglyne beveel aan dat Hb by die eerste besoek en weer later in die swangerskap getoets word, met behandeling as die vlakke laag is. Sê vir die kliniekssuster as jy buitengewoon uitgeput of kortasem voel.",
    },
    research: ['gdm-ogtt', 'anaemia', 'td-vaccine', 'preeclampsia'],
  },
  {
    week: 28,
    size: { en: "Brinjal", af: "Eiervrug" },
    art: 'brinjal',
    lengthCm: 37.6,
    weightG: 1005,
    measure: 'ch',
    baby: {
      en: "Welcome to the third trimester! Your baby can open and close their eyes, has eyelashes, and may turn towards a bright light. The brain is developing rapidly, and your baby spends much of the time asleep, including in REM sleep, the stage associated with dreaming.",
      af: "Welkom in die derde trimester! Jou baba kan die oë oop- en toemaak, het wimpers en draai dalk na 'n helder lig toe. Die brein ontwikkel vinnig, en jou baba slaap baie, insluitend REM-slaap, die fase wat met drome verband hou.",
    },
    body: {
      en: "You may feel more uncomfortable as your bump grows, with backache, heartburn and frequent trips to the toilet. Shortness of breath is common as your uterus pushes up against your diaphragm. It is normal to feel a mix of excitement and nervousness about the birth.",
      af: "Jy voel dalk meer ongemaklik soos jou maag groei, met rugpyn, sooibrand en gereelde toiletbesoeke. Kortasem is algemeen omdat jou baarmoeder teen jou diafragma opdruk. Dit is normaal om 'n mengsel van opgewondenheid en senuweeagtigheid oor die geboorte te voel.",
    },
    tip: {
      en: "From now on, go to sleep on your side rather than your back — if you wake up on your back, that is fine; simply turn over.",
      af: "Gaan van nou af op jou sy slaap eerder as op jou rug — as jy op jou rug wakker word, is dit heeltemal in orde; draai net om.",
    },
    clinical: {
      en: "From 28 weeks, get to know your baby's usual pattern of movements; RCOG advises contacting your maternity unit the same day if movements slow down or change, rather than waiting. Research supports going to sleep on your side from 28 weeks to lower the risk of stillbirth. If you are Rh-negative, your doctor may discuss anti-D around now, and your Hb and blood pressure will be checked.",
      af: "Vanaf 28 weke is dit belangrik om jou baba se gewone bewegingspatroon te leer ken; RCOG beveel aan dat jy jou kraameenheid dieselfde dag kontak as die bewegings afneem of verander, eerder as om te wag. Navorsing ondersteun om vanaf 28 weke op jou sy aan die slaap te raak om die risiko van 'n stilgeboorte te verlaag. As jy Rh-negatief is, kan jou dokter omtrent nou anti-D met jou bespreek, en jou Hb en bloeddruk sal nagegaan word.",
    },
    research: ['gdm-ogtt', 'anaemia', 'td-vaccine', 'preeclampsia', 'fetal-movements'],
  },
  {
    week: 29,
    size: { en: "Butternut", af: "Botterskorsie" },
    art: 'butternut',
    lengthCm: 38.6,
    weightG: 1153,
    measure: 'ch',
    baby: {
      en: "Your baby's muscles and lungs are continuing to mature, and the head is growing to make room for the developing brain. Kicks and jabs may feel stronger and more pronounced now. Your baby's bones are fully developed but still soft and flexible.",
      af: "Jou baba se spiere en longe word verder ryp, en die kop groei om plek te maak vir die ontwikkelende brein. Skoppe en stampe voel nou dalk sterker en duideliker. Jou baba se bene is volledig ontwikkel, maar steeds sag en buigsaam.",
    },
    body: {
      en: "You may feel hot more easily, as pregnancy raises your metabolic rate. Constipation and haemorrhoids are common as your uterus presses on your bowel. Some women begin to leak small amounts of colostrum, the first milk.",
      af: "Jy kry dalk makliker warm, omdat swangerskap jou metabolisme versnel. Hardlywigheid en aambeie is algemeen omdat jou baarmoeder op jou ingewande druk. Party vroue begin klein hoeveelhede kolostrum, die eerste melk, lek.",
    },
    tip: {
      en: "Stay cool in the summer heat with a damp cloth on your neck, light cotton clothes and frequent sips of water.",
      af: "Bly koel in die somerhitte met 'n klam lappie op jou nek, ligte katoenklere en gereelde slukkies water.",
    },
    clinical: {
      en: "Keep an eye on your baby's movements every day; there is no set number of kicks to count, but any reduction or change in your baby's usual pattern should be checked the same day. Continue taking iron and calcium as advised, as anaemia can develop in the third trimester. The preeclampsia warning signs — severe headache, visual changes, upper abdominal pain or sudden swelling — remain important to know.",
      af: "Hou elke dag jou baba se bewegings dop; daar is nie 'n vasgestelde aantal skoppe om te tel nie, maar enige afname of verandering in jou baba se gewone patroon moet dieselfde dag nagegaan word. Neem steeds yster en kalsium soos aanbeveel, want bloedarmoede kan in die derde trimester ontwikkel. Die waarskuwingstekens van pre-eklampsie — erge hoofpyn, sigveranderinge, pyn in die bobuik of skielike swelling — bly belangrik om te ken.",
    },
    research: ['anaemia', 'td-vaccine', 'preeclampsia', 'fetal-movements'],
  },
  {
    week: 30,
    size: { en: "Cabbage", af: "Kool" },
    art: 'cabbage',
    lengthCm: 39.9,
    weightG: 1319,
    measure: 'ch',
    baby: {
      en: "Your baby's brain is growing rapidly and developing its characteristic folds, allowing for more complex functions. The lanugo hair is starting to disappear as a layer of fat takes over temperature control. The bone marrow has now fully taken over red blood cell production.",
      af: "Jou baba se brein groei vinnig en ontwikkel sy kenmerkende voue, wat meer komplekse funksies moontlik maak. Die lanugo-haartjies begin verdwyn soos 'n vetlagie help om die liggaamstemperatuur te reguleer. Die beenmurg het nou die produksie van rooibloedselle heeltemal oorgeneem.",
    },
    body: {
      en: "Your uterus is now well above your belly button, and you may feel breathless or have trouble sleeping. Mood swings and fatigue may return, much like in early pregnancy. Pelvic discomfort can occur as your joints loosen in preparation for birth.",
      af: "Jou baarmoeder is nou ver bo jou naeltjie, en jy voel dalk kortasem of sukkel om te slaap. Gemoedskommelinge en moegheid kan terugkeer, net soos vroeg in die swangerskap. Bekkenongemak kan voorkom soos jou gewrigte losser word ter voorbereiding vir die geboorte.",
    },
    tip: {
      en: "Start a list of questions for your birth plan, such as pain relief options and who you would like with you.",
      af: "Begin 'n lys vrae vir jou geboorteplan, soos opsies vir pynverligting en wie jy graag by jou wil hê.",
    },
    clinical: {
      en: "Under BANC Plus there is usually a contact around 30 weeks to check blood pressure, urine, fundal height and your baby's heartbeat. This is a good time to discuss where you plan to give birth and to register at the hospital or facility if needed. Pelvic girdle pain is common, and the WHO suggests exercise, physiotherapy and support belts as options.",
      af: "Volgens BANC Plus is daar gewoonlik 'n besoek omtrent 30 weke om bloeddruk, urine, fundushoogte en die baba se hartklop na te gaan. Dit is 'n goeie tyd om te bespreek waar jy beplan om geboorte te gee en om jou, indien nodig, by die hospitaal of fasiliteit te registreer. Bekkengordelpyn is algemeen, en die WGO stel oefening, fisioterapie en steungordels as opsies voor.",
    },
    research: ['anaemia', 'td-vaccine', 'preeclampsia', 'fetal-movements'],
  },
  {
    week: 31,
    size: { en: "Coconut", af: "Klapper" },
    art: 'coconut',
    lengthCm: 41.1,
    weightG: 1502,
    measure: 'ch',
    baby: {
      en: "Your baby can turn their head from side to side, and all five senses are working. The connections between nerve cells are multiplying rapidly. Your baby is gaining weight quickly, around 200 g a week from now on.",
      af: "Jou baba kan die kop van kant tot kant draai, en al vyf sintuie werk. Die verbindings tussen senuweeselle vermeerder vinnig. Jou baba tel nou vinnig gewig op, omtrent 200 g per week van nou af.",
    },
    body: {
      en: "You might notice Braxton Hicks contractions more often; they are usually irregular and ease with rest or a change of position. Leaking a little urine when you laugh or sneeze is common as your baby presses on your bladder. Your breasts may continue to grow in preparation for feeding.",
      af: "Jy merk dalk Braxton Hicks-kontraksies meer gereeld op; hulle is gewoonlik onreëlmatig en bedaar met rus of 'n posisieverandering. Om 'n bietjie urine te lek wanneer jy lag of nies, is algemeen omdat jou baba op jou blaas druk. Jou borste kan verder groei ter voorbereiding vir borsvoeding.",
    },
    tip: {
      en: "Practise pelvic floor exercises daily: squeeze as if stopping the flow of urine, hold for a few seconds and release, repeating ten times.",
      af: "Doen daagliks bekkenbodemoefeninge: trek saam asof jy die vloei van urine wil stop, hou vir 'n paar sekondes en ontspan, en herhaal tien keer.",
    },
    clinical: {
      en: "NICE and RCOG guidance support pelvic floor muscle training in pregnancy to reduce urinary leakage. Regular, painful contractions before 37 weeks, fluid leaking from the vagina or bleeding should be assessed straight away, as these can be signs of preterm labour. If you are unsure, it is always better to call your clinic or maternity unit.",
      af: "Riglyne van NICE en RCOG ondersteun bekkenbodemoefeninge tydens swangerskap om urinelekkasie te verminder. Gereelde, pynlike kontraksies voor 37 weke, vloeistof wat uit die vagina lek of bloeding moet dadelik nagegaan word, want dit kan tekens van voortydige kraam wees. As jy onseker is, is dit altyd beter om jou kliniek of kraameenheid te bel.",
    },
    research: ['anaemia', 'td-vaccine', 'preeclampsia', 'fetal-movements'],
  },
  {
    week: 32,
    size: { en: "Bunch of bananas", af: "Tros piesangs" },
    art: 'bananaBunch',
    lengthCm: 42.4,
    weightG: 1702,
    measure: 'ch',
    baby: {
      en: "Your baby is practising breathing movements, swallowing and sucking — skills that will be needed after birth. The fingernails and toenails have fully grown, and the skin is becoming soft and smooth. Many babies are already lying head down by now; others will turn in the coming weeks.",
      af: "Jou baba oefen asemhalingsbewegings, sluk en suig — vaardighede wat ná geboorte nodig sal wees. Die vingernaels en toonnaels is volgroeid, en die vel word sag en glad. Baie babas lê teen hierdie tyd al met die kop na onder; ander sal in die komende weke draai.",
    },
    body: {
      en: "Your blood volume is now close to its peak, around 40 to 50% higher than before pregnancy. You may feel more breathless, and heartburn can be at its worst as your uterus reaches high under your ribs. Sleep may be broken by toilet trips and the search for a comfortable position.",
      af: "Jou bloedvolume is nou amper op sy hoogste, omtrent 40 tot 50% hoër as voor swangerskap. Jy voel dalk meer kortasem, en sooibrand kan nou op sy ergste wees omdat jou baarmoeder hoog onder jou ribbes reik. Slaap word dalk onderbreek deur toiletbesoeke en die soeke na 'n gemaklike posisie.",
    },
    tip: {
      en: "Start packing your hospital bag, including your Maternity Case Record, ID, baby clothes, nappies and comfortable nightwear.",
      af: "Begin jou hospitaalsak pak, insluitend jou Maternity Case Record, ID-dokument, babaklere, doeke en gemaklike nagklere.",
    },
    clinical: {
      en: "Your baby's growth is checked by measuring your symphysis-fundal height, and if growth seems small or large you may be referred for a sonar. In South Africa, repeat HIV testing is often done in the third trimester if it is due. Continue to report any reduced movements, preeclampsia symptoms or leaking fluid promptly.",
      af: "Die baba se groei word nagegaan deur jou simfise-fundushoogte te meet, en as die groei klein of groot lyk, kan jy vir 'n sonar verwys word. In Suid-Afrika word 'n herhaalde MIV-toets dikwels in die derde trimester gedoen as dit nodig is. Rapporteer steeds enige verminderde bewegings, simptome van pre-eklampsie of lekkende vloeistof dadelik.",
    },
    research: ['anaemia', 'td-vaccine', 'preeclampsia', 'fetal-movements'],
  },
  {
    week: 33,
    size: { en: "Pineapple", af: "Pynappel" },
    art: 'pineapple',
    lengthCm: 43.7,
    weightG: 1918,
    measure: 'ch',
    baby: {
      en: "Your baby's bones are hardening, but the skull plates remain soft and separate so that the head can mould during birth. The immune system is developing as antibodies pass from you through the placenta. Your baby has less room, so movements may feel more like rolls and stretches than kicks.",
      af: "Jou baba se bene verhard, maar die skedelplate bly sag en apart sodat die kop tydens geboorte kan vorm. Die immuunstelsel ontwikkel soos teenliggaampies van jou deur die plasenta na jou baba oorgaan. Jou baba het minder plek, so bewegings voel dalk meer soos rol en strek as skoppe.",
    },
    body: {
      en: "Pressure on your pelvis and lower back is common as your baby grows heavier. You may notice swelling in your feet and ankles, particularly after standing. Feeling clumsy is normal as your balance changes.",
      af: "Druk op jou bekken en onderrug is algemeen soos jou baba swaarder word. Jy merk dalk swelling in jou voete en enkels, veral nadat jy lank gestaan het. Om lomp te voel is normaal omdat jou balans verander.",
    },
    tip: {
      en: "Swimming, or simply floating in a pool, takes the weight off your joints and is wonderfully cooling on hot days.",
      af: "Om te swem, of net in 'n swembad te dryf, neem die gewig van jou gewrigte af en is heerlik verkoelend op warm dae.",
    },
    clinical: {
      en: "Movements should continue right up to and during labour; babies do not move less towards the end of pregnancy, although the type of movement changes. If you notice reduced movements, contact your clinic or maternity unit the same day. Your next BANC Plus contact is usually around 34 weeks.",
      af: "Bewegings behoort tot by en selfs tydens kraam voort te gaan; babas beweeg nie minder teen die einde van die swangerskap nie, al verander die soort beweging. As jy verminderde bewegings opmerk, kontak jou kliniek of kraameenheid dieselfde dag. Jou volgende BANC Plus-besoek is gewoonlik omtrent 34 weke.",
    },
    research: ['td-vaccine', 'preeclampsia', 'fetal-movements'],
  },
  {
    week: 34,
    size: { en: "Bunch of spinach", af: "Bos spinasie" },
    art: 'chard',
    lengthCm: 45.0,
    weightG: 2146,
    measure: 'ch',
    baby: {
      en: "Your baby's central nervous system and lungs are continuing to mature. The vernix coating is thickening, and most of the lanugo hair has gone. Babies born at this stage usually do well, though they may need some extra help.",
      af: "Jou baba se sentrale senuweestelsel en longe word verder ryp. Die vernix-laag word dikker, en die meeste lanugo-haartjies het verdwyn. Babas wat op hierdie stadium gebore word, vaar gewoonlik goed, al het hulle dalk 'n bietjie ekstra hulp nodig.",
    },
    body: {
      en: "You may feel very tired as your body carries the extra weight. Your vision may become slightly blurry because of fluid changes, but sudden visual changes with a headache should always be checked. Braxton Hicks contractions may feel stronger.",
      af: "Jy voel dalk baie moeg omdat jou liggaam die ekstra gewig dra. Jou sig kan effens dof raak weens veranderinge in vogvlakke, maar skielike sigveranderinge met hoofpyn moet altyd nagegaan word. Braxton Hicks-kontraksies voel dalk sterker.",
    },
    tip: {
      en: "From 34 weeks, gentle perineal massage a few times a week may help reduce the chance of tearing during a first vaginal birth.",
      af: "Vanaf 34 weke kan sagte perineummassering 'n paar keer per week help om die kans op skeuring tydens 'n eerste vaginale geboorte te verminder.",
    },
    clinical: {
      en: "Under BANC Plus there is usually a contact around 34 weeks, with checks of your blood pressure, urine, and your baby's growth and position. RCOG notes evidence that antenatal perineal massage from 34 weeks can reduce perineal trauma in first births. Preeclampsia can develop late in pregnancy, so continue to watch for headaches, visual disturbances and upper abdominal pain.",
      af: "Volgens BANC Plus is daar gewoonlik 'n besoek omtrent 34 weke, waartydens jou bloeddruk, urine en die baba se groei en posisie nagegaan word. RCOG wys op bewyse dat perineummassering vanaf 34 weke perineale besering by eerste geboortes kan verminder. Pre-eklampsie kan laat in die swangerskap ontwikkel, so hou steeds 'n ogie oor hoofpyn, sigversteurings en pyn in die bobuik.",
    },
    research: ['td-vaccine', 'preeclampsia', 'fetal-movements'],
  },
  {
    week: 35,
    size: { en: "Honeydew melon", af: "Heuningspanspek" },
    art: 'honeydew',
    lengthCm: 46.2,
    weightG: 2383,
    measure: 'ch',
    baby: {
      en: "Your baby's kidneys are fully developed, and the liver can process some waste products. Most of the basic physical development is complete; the coming weeks are mainly about gaining weight. Your baby's movements may feel more like squirms and pushes now that space is limited.",
      af: "Jou baba se niere is volledig ontwikkel, en die lewer kan sekere afvalprodukte verwerk. Die meeste basiese fisiese ontwikkeling is voltooi; die komende weke gaan hoofsaaklik oor gewigstoename. Jou baba se bewegings voel nou dalk meer soos kronkel en stoot, aangesien die ruimte beperk is.",
    },
    body: {
      en: "Your uterus is now right up under your ribcage, which can make breathing and big meals uncomfortable. You may need to wee very often. Some women feel pelvic pressure or sharp twinges low down as the baby moves lower.",
      af: "Jou baarmoeder is nou heel bo teen jou ribbekas, wat asemhaling en groot maaltye ongemaklik kan maak. Jy moet dalk baie gereeld toilet toe gaan. Party vroue voel bekkendruk of skerp steke laag af soos die baba laer sak.",
    },
    tip: {
      en: "Install the baby car seat now and practise fastening it, so you are ready for the drive home from hospital.",
      af: "Installeer nou die baba se karstoeltjie en oefen om dit vas te maak, sodat jy gereed is vir die rit huis toe van die hospitaal af.",
    },
    clinical: {
      en: "Discuss your birth preferences with your midwife or doctor, including pain relief, birth positions and who will support you. ACOG recommends group B streptococcus (GBS) screening at 36 to 37 weeks; in South Africa practice varies, with many private practices offering a swab and public facilities using a risk-based approach. Keep tracking your baby's movements daily.",
      af: "Bespreek jou geboortevoorkeure met jou vroedvrou of dokter, insluitend pynverligting, geboorteposisies en wie jou sal ondersteun. ACOG beveel sifting vir groep B-streptokokke (GBS) teen 36 tot 37 weke aan; in Suid-Afrika verskil die praktyk, met baie privaat praktyke wat 'n deppertoets aanbied en openbare fasiliteite wat 'n risikogebaseerde benadering volg. Hou steeds daagliks jou baba se bewegings dop.",
    },
    research: ['td-vaccine', 'preeclampsia', 'fetal-movements'],
  },
  {
    week: 36,
    size: { en: "Papaya", af: "Papaja" },
    art: 'papaya',
    lengthCm: 47.4,
    weightG: 2622,
    measure: 'ch',
    baby: {
      en: "Most babies are now head down in preparation for birth. Your baby's lungs are nearly mature, and the digestive system is ready to work, though it has not yet processed any food. The skull bones remain soft and flexible to help your baby pass through the birth canal.",
      af: "Die meeste babas lê nou met die kop na onder ter voorbereiding vir die geboorte. Jou baba se longe is amper ryp, en die spysverteringstelsel is gereed om te werk, al het dit nog geen kos verwerk nie. Die skedelbene bly sag en buigsaam om jou baba te help om deur die geboortekanaal te beweeg.",
    },
    body: {
      en: "If this is your first baby, your baby may 'drop' or engage into your pelvis, which can make breathing easier but adds pressure on your bladder. You may notice more vaginal discharge. Walking may feel more like waddling as your pelvis loosens.",
      af: "As dit jou eerste baba is, kan jou baba nou 'sak' of in jou bekken indaal, wat asemhaling makliker kan maak maar meer druk op jou blaas plaas. Jy merk dalk meer vaginale afskeiding op. Stap voel dalk meer soos waggel soos jou bekken losser word.",
    },
    tip: {
      en: "Save your clinic, hospital and partner's numbers as phone favourites, and plan your route to the hospital, with a backup for peak-hour traffic.",
      af: "Stoor jou kliniek, hospitaal en jou maat se nommers as gunstelinge op jou foon, en beplan jou roete na die hospitaal, met 'n alternatief vir spitsverkeer.",
    },
    clinical: {
      en: "At around 36 weeks your midwife or doctor will check your baby's position; if your baby is breech, external cephalic version (ECV) may be discussed, as ACOG and RCOG recommend offering it from about 36 to 37 weeks. A GBS swab may be offered depending on your care setting. This is also a good time to learn about skin-to-skin contact and breastfeeding in the first hour after birth.",
      af: "Omtrent 36 weke sal jou vroedvrou of dokter die baba se posisie nagaan; as jou baba met die boude na onder lê, kan 'n eksterne kefaliese draaiing (ECV), waar die baba van buite af gedraai word, bespreek word, aangesien ACOG en RCOG aanbeveel dat dit vanaf ongeveer 36 tot 37 weke aangebied word. 'n GBS-deppertoets kan aangebied word, afhangende van waar jy sorg ontvang. Dit is ook 'n goeie tyd om meer te leer oor vel-op-vel-kontak en borsvoeding in die eerste uur ná geboorte.",
    },
    research: ['td-vaccine', 'preeclampsia', 'fetal-movements', 'golden-hour'],
  },
  {
    week: 37,
    size: { en: "Leek", af: "Prei" },
    art: 'leek',
    lengthCm: 48.6,
    weightG: 2859,
    measure: 'ch',
    baby: {
      en: "Your baby is now considered early term. Your baby is practising breathing, sucking, grasping and blinking, and the lungs are producing surfactant to be ready for that first breath. Fat continues to build up, giving your baby those chubby cheeks.",
      af: "Jou baba word nou as vroeë termyn beskou. Jou baba oefen asemhaling, suig, gryp en knip met die oë, en die longe maak surfaktant aan om gereed te wees vir daardie eerste asemteug. Vet bou steeds op en gee jou baba daardie mollige wangetjies.",
    },
    body: {
      en: "You may notice the loss of your mucus plug, a jelly-like discharge that may be tinged with blood, which can happen days or even weeks before labour. Braxton Hicks contractions may become more frequent. It is common to feel impatient, uncomfortable and eager to meet your baby.",
      af: "Jy merk dalk dat jou slymprop loskom, 'n jellie-agtige afskeiding wat met 'n bietjie bloed gekleur kan wees, wat dae of selfs weke voor kraam kan gebeur. Braxton Hicks-kontraksies kan meer gereeld word. Dit is algemeen om ongeduldig en ongemaklik te voel en gretig te wees om jou baba te ontmoet.",
    },
    tip: {
      en: "Use the contraction timer in the app to track tightenings; true labour contractions become longer, stronger and closer together.",
      af: "Gebruik die kontraksietydhouer in die toep om stywerwordings by te hou; ware kraamkontraksies word langer, sterker en kom nader aan mekaar.",
    },
    clinical: {
      en: "A common guide for first-time mothers is the 5-1-1 rule: contractions every 5 minutes, each lasting about 1 minute, for 1 hour — then it is time to contact your maternity unit. Go in sooner if your waters break, you have bleeding, your baby's movements reduce, or you have a severe headache or fever. ACOG defines 37+0 to 38+6 weeks as early term.",
      af: "'n Algemene riglyn vir vroue wat hul eerste baba verwag, is die 5-1-1-reël: kontraksies elke 5 minute, wat elk omtrent 1 minuut duur, vir 1 uur — dan is dit tyd om jou kraameenheid te kontak. Gaan gouer as jou water breek, jy bloei, jou baba minder beweeg, of jy erge hoofpyn of koors het. ACOG definieer 37+0 tot 38+6 weke as vroeë termyn.",
    },
    research: ['preeclampsia', 'fetal-movements', 'golden-hour'],
  },
  {
    week: 38,
    size: { en: "Small pumpkin", af: "Klein pampoen" },
    art: 'pumpkin',
    lengthCm: 49.8,
    weightG: 3083,
    measure: 'ch',
    baby: {
      en: "Your baby has a firm grasp, and the organs are ready to function outside the womb. The brain and nervous system continue to fine-tune, a process that carries on long after birth. Meconium, made up of shed cells and lanugo, is collecting in the bowel and will fill your baby's first nappy.",
      af: "Jou baba het 'n stewige greep, en die organe is gereed om buite die baarmoeder te werk. Die brein en senuweestelsel word steeds verfyn, 'n proses wat lank ná geboorte voortgaan. Mekonium, wat uit afgeskilferde selle en lanugo bestaan, versamel in die ingewande en sal jou baba se eerste doek vul.",
    },
    body: {
      en: "You may feel heavy, achy and tired, and sleep can be difficult. Some swelling of the feet and hands is common, but sudden swelling of the face or hands should be checked. Your cervix may begin to soften and thin in preparation for labour.",
      af: "Jy voel dalk swaar, seer en moeg, en slaap kan moeilik wees. 'n Mate van swelling van die voete en hande is algemeen, maar skielike swelling van die gesig of hande moet nagegaan word. Jou serviks kan begin sagter en dunner word ter voorbereiding vir kraam.",
    },
    tip: {
      en: "Talk to your birth partner about how you would like to be supported, from breathing together to protecting your quiet golden hour.",
      af: "Gesels met jou geboortemaat oor hoe jy ondersteun wil word, van saam asemhaal tot die beskerming van julle rustige goue uur.",
    },
    clinical: {
      en: "The WHO recommends immediate skin-to-skin contact and starting breastfeeding within the first hour after birth — often called the golden hour — for healthy babies. This helps regulate your baby's temperature, heart rate and blood sugar, and supports bonding. Let your team know your wishes; in many hospitals skin-to-skin is also possible after a caesarean.",
      af: "Die WGO beveel onmiddellike vel-op-vel-kontak en die begin van borsvoeding binne die eerste uur ná geboorte — dikwels die goue uur genoem — vir gesonde babas aan. Dit help om jou baba se temperatuur, hartklop en bloedsuiker te reguleer en ondersteun die band tussen julle. Laat jou span weet wat jou wense is; in baie hospitale is vel-op-vel-kontak ook ná 'n keisersnee moontlik.",
    },
    research: ['preeclampsia', 'fetal-movements', 'golden-hour'],
  },
  {
    week: 39,
    size: { en: "Mini watermelon", af: "Klein waatlemoen" },
    art: 'miniWatermelon',
    lengthCm: 50.7,
    weightG: 3288,
    measure: 'ch',
    baby: {
      en: "Your baby is now full term and ready to be born. The brain is still developing quickly, and the protective vernix is gradually shedding into the amniotic fluid. Your baby is receiving antibodies from you through the placenta, which will help protect against infections in the first months.",
      af: "Jou baba is nou voldrae en gereed om gebore te word. Die brein ontwikkel steeds vinnig, en die beskermende vernix skilfer geleidelik af in die vrugwater. Jou baba ontvang teenliggaampies van jou deur die plasenta, wat in die eerste maande teen infeksies sal help beskerm.",
    },
    body: {
      en: "You may experience a nesting urge, a burst of energy to get your home ready. Signs that labour is near include a show, more frequent tightenings, backache, loose stools or your waters breaking. Every pregnancy is different, and only a small percentage of babies arrive exactly on their due date.",
      af: "Jy ervaar dalk 'n nesmaakdrang, 'n uitbarsting van energie om jou huis gereed te kry. Tekens dat kraam naby is, sluit in die verlies van die slymprop, meer gereelde stywerwordings, rugpyn, los stoelgang of die breek van jou water. Elke swangerskap verskil, en slegs 'n klein persentasie babas word presies op hul verwagte datum gebore.",
    },
    tip: {
      en: "Rest as much as you can, and keep your energy up with light, nourishing snacks and plenty of fluids.",
      af: "Rus soveel as wat jy kan, en hou jou energie op peil met ligte, voedsame peuselhappies en baie vloeistof.",
    },
    clinical: {
      en: "ACOG defines full term as 39+0 to 40+6 weeks, a time when babies tend to have the best outcomes. The WHO recommends delayed cord clamping (after at least one minute) and skin-to-skin contact after birth for healthy babies. Contact your maternity unit if your waters break, if contractions follow the 5-1-1 pattern, or if your baby's movements change.",
      af: "ACOG definieer voltermyn as 39+0 tot 40+6 weke, 'n tyd waarin babas geneig is om die beste uitkomste te hê. Die WGO beveel uitgestelde afklemming van die naelstring (ná ten minste een minuut) en vel-op-vel-kontak ná geboorte vir gesonde babas aan. Kontak jou kraameenheid as jou water breek, as kontraksies die 5-1-1-patroon volg, of as jou baba se bewegings verander.",
    },
    research: ['preeclampsia', 'fetal-movements', 'golden-hour'],
  },
  {
    week: 40,
    size: { en: "Watermelon", af: "Waatlemoen" },
    art: 'watermelon',
    lengthCm: 51.2,
    weightG: 3462,
    measure: 'ch',
    baby: {
      en: "Your baby is ready to meet you, with mature lungs, a strong sucking reflex and the ability to recognise your voice. The skull bones are not yet fused, allowing the head to mould during birth. Babies may arrive any time now, and it is perfectly normal for some to come after the due date.",
      af: "Jou baba is gereed om jou te ontmoet, met ryp longe, 'n sterk suigrefleks en die vermoë om jou stem te herken. Die skedelbene is nog nie saamgegroei nie, sodat die kop tydens geboorte kan vorm. Babas kan nou enige tyd kom, en dit is heeltemal normaal dat sommige ná die verwagte datum gebore word.",
    },
    body: {
      en: "You have reached your due date, and you may feel a mix of excitement, impatience and fatigue. Your body is preparing for labour, and your cervix may be softening and starting to open. Try to rest and stay calm; your baby will come when ready, with your team keeping a close eye on you both.",
      af: "Jy het jou verwagte datum bereik, en jy voel dalk 'n mengsel van opgewondenheid, ongeduld en moegheid. Jou liggaam berei voor vir kraam, en jou serviks kan sagter word en begin oopgaan. Probeer rus en kalm bly; jou baba sal kom wanneer hy of sy gereed is, terwyl jou span 'n ogie oor julle albei hou.",
    },
    tip: {
      en: "Gentle walks in the cool of the evening, warm baths and favourite films can help the waiting time pass calmly.",
      af: "Rustige wandelinge in die koelte van die aand, warm baddens en jou gunstelingflieks kan help om die wagtyd kalm te laat verbygaan.",
    },
    clinical: {
      en: "If your baby has not arrived, your team will discuss monitoring and options such as a membrane sweep; the WHO and South African guidelines recommend offering induction of labour from around 41 weeks to reduce the risks of a prolonged pregnancy. Keep monitoring movements and report any reduction straight away. Your BANC Plus contact around 40 weeks is an important visit, so try not to miss it.",
      af: "As jou baba nog nie gekom het nie, sal jou span monitering en opsies soos 'n membraanvee (membrane sweep) bespreek; die WGO en Suid-Afrikaanse riglyne beveel aan dat induksie van kraam vanaf omtrent 41 weke aangebied word om die risiko's van 'n verlengde swangerskap te verminder. Hou steeds die bewegings dop en rapporteer enige afname dadelik. Jou BANC Plus-besoek omtrent 40 weke is 'n belangrike besoek, so probeer om dit nie mis te loop nie.",
    },
    research: ['preeclampsia', 'fetal-movements', 'golden-hour'],
  },
];

/** Returns the content for a pregnancy week, clamped to the supported 4–40 range. */
export function getWeek(week: number): WeekData {
  const safe = Number.isFinite(week) ? Math.round(week) : 4;
  const clamped = Math.min(40, Math.max(4, safe));
  return WEEKS[clamped - 4];
}

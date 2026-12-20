import type { L10n } from '../types';

export interface Myth {
  id: string;
  claim: L10n;
  answer: 'myth' | 'fact';
  explain: L10n;
  source: { label: string; url: string };
}

const NHS_FOOD = { label: 'NHS — Foods to avoid', url: 'https://www.nhs.uk/pregnancy/keeping-well/foods-to-avoid/' };
const NHS_DIET = { label: 'NHS — Healthy diet in pregnancy', url: 'https://www.nhs.uk/pregnancy/keeping-well/have-a-healthy-diet/' };
const NHS_EX = { label: 'NHS — Exercise in pregnancy', url: 'https://www.nhs.uk/pregnancy/keeping-well/exercise/' };
const NHS_TRAVEL = { label: 'NHS — Travelling in pregnancy', url: 'https://www.nhs.uk/pregnancy/keeping-well/travelling/' };
const NHS_WELL = { label: 'NHS — Keeping well in pregnancy', url: 'https://www.nhs.uk/pregnancy/keeping-well/' };
const NHS_SICK = { label: 'NHS — Morning sickness', url: 'https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/vomiting-and-morning-sickness/' };
const NHS_VIT = { label: 'NHS — Vitamins & supplements', url: 'https://www.nhs.uk/pregnancy/keeping-well/pregnancy-vitamins-and-supplements/' };
const NHS_ALC = { label: 'NHS — Alcohol in pregnancy', url: 'https://www.nhs.uk/pregnancy/keeping-well/drinking-alcohol-while-pregnant/' };
const NHS_MEDS = { label: 'NHS — Medicines in pregnancy', url: 'https://www.nhs.uk/pregnancy/keeping-well/medicines/' };
const NHS_TOXO = { label: 'NHS — Toxoplasmosis', url: 'https://www.nhs.uk/conditions/toxoplasmosis/' };
const NHS_SMOKE = { label: 'NHS — Stop smoking in pregnancy', url: 'https://www.nhs.uk/pregnancy/keeping-well/stop-smoking/' };
const NICD = { label: 'NICD — Listeriosis', url: 'https://www.nicd.ac.za/diseases-a-z-index/listeriosis/' };
const pubmed = (q: string, label: string) => ({ label: `PubMed — ${label}`, url: `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(q)}` });

export const MYTHS: Myth[] = [
  {
    id: 'eat-for-two', answer: 'myth', source: NHS_DIET,
    claim: { en: 'You need to eat for two.', af: 'Jy moet vir twee eet.' },
    explain: { en: 'You don’t need extra calories in the first two trimesters. Only about 200 extra kcal a day in the last trimester — roughly a sandwich.', af: 'Jy het nie ekstra kalorieë in die eerste twee trimesters nodig nie. Net sowat 200 ekstra kcal per dag in die laaste trimester — omtrent ’n toebroodjie.' },
  },
  {
    id: 'rooibos', answer: 'fact', source: NHS_FOOD,
    claim: { en: 'Rooibos tea is caffeine-free.', af: 'Rooibostee is kafeïenvry.' },
    explain: { en: 'True! Rooibos naturally has no caffeine, so it doesn’t count towards your 200 mg daily limit.', af: 'Waar! Rooibos het natuurlik geen kafeïen nie, so dit tel nie by jou daaglikse limiet van 200 mg nie.' },
  },
  {
    id: 'no-cheese', answer: 'myth', source: NHS_FOOD,
    claim: { en: 'You must avoid all cheese.', af: 'Jy moet alle kaas vermy.' },
    explain: { en: 'Hard cheeses like cheddar and pasteurised soft cheeses like feta, halloumi and mozzarella are fine. Only cold mould-ripened and soft blue cheeses need cooking.', af: 'Harde kase soos cheddar en gepasteuriseerde sagte kase soos feta, halloumi en mozzarella is reg. Net koue skimmelgerypte en sagte bloukase moet gaargemaak word.' },
  },
  {
    id: 'coffee-zero', answer: 'myth', source: NHS_FOOD,
    claim: { en: 'You have to give up coffee completely.', af: 'Jy moet koffie heeltemal opgee.' },
    explain: { en: 'Up to 200 mg of caffeine a day is fine — about two mugs of instant coffee.', af: 'Tot 200 mg kafeïen per dag is reg — omtrent twee bekers kitskoffie.' },
  },
  {
    id: 'heartburn-hair', answer: 'fact', source: pubmed('heartburn pregnancy hair newborn Costigan 2006', 'Costigan et al. 2006'),
    claim: { en: 'Lots of heartburn might mean a baby with lots of hair.', af: 'Baie sooibrand kan beteken die baba het baie hare.' },
    explain: { en: 'Surprisingly, a small 2006 Johns Hopkins study did find a link — probably because the same hormones relax the stomach valve and affect hair growth. It’s a small study, so don’t bet on it!', af: 'Verbasend genoeg het ’n klein Johns Hopkins-studie in 2006 wel ’n verband gevind — waarskynlik omdat dieselfde hormone die maagklep ontspan en haargroei beïnvloed. Dis ’n klein studie, so moenie daarop wed nie!' },
  },
  {
    id: 'bump-gender', answer: 'myth', source: NHS_WELL,
    claim: { en: 'Carrying high means a girl, carrying low means a boy.', af: 'As jy hoog dra, is dit ’n meisie; laag is ’n seun.' },
    explain: { en: 'Bump shape depends on your muscles, your height, baby’s position and whether it’s your first pregnancy — not baby’s sex.', af: 'Die vorm van jou maag hang af van jou spiere, lengte, baba se posisie en of dit jou eerste swangerskap is — nie baba se geslag nie.' },
  },
  {
    id: 'morning-only', answer: 'myth', source: NHS_SICK,
    claim: { en: 'Morning sickness only happens in the morning.', af: 'Oggendnaarheid gebeur net in die oggend.' },
    explain: { en: 'It can strike any time of day or night. For most women it eases by 16–20 weeks.', af: 'Dit kan enige tyd van die dag of nag toeslaan. Vir die meeste vroue raak dit teen 16–20 weke beter.' },
  },
  {
    id: 'sickness-common', answer: 'fact', source: NHS_SICK,
    claim: { en: 'Most pregnant women have some nausea.', af: 'Die meeste swanger vroue is soms naar.' },
    explain: { en: 'True — more than 7 in 10 pregnant women have nausea or vomiting in early pregnancy. You’re not alone.', af: 'Waar — meer as 7 uit 10 swanger vroue is vroeg in swangerskap naar of braak. Jy is nie alleen nie.' },
  },
  {
    id: 'exercise-stop', answer: 'myth', source: NHS_EX,
    claim: { en: 'You should stop exercising when pregnant.', af: 'Jy moet ophou oefen as jy swanger is.' },
    explain: { en: 'Staying active is good for you and baby. If you were active before, you can usually continue — just avoid contact sports and falls.', af: 'Om aktief te bly, is goed vir jou en baba. As jy voorheen aktief was, kan jy gewoonlik aangaan — vermy net kontaksport en val.' },
  },
  {
    id: 'arms-up', answer: 'myth', source: NHS_WELL,
    claim: { en: 'Raising your arms above your head can wrap the cord around baby’s neck.', af: 'As jy jou arms bo jou kop lig, kan die naelstring om baba se nek draai.' },
    explain: { en: 'An old wives’ tale. Hang that washing! Cord position has nothing to do with how you move your arms.', af: '’n Ou vrouepraatjie. Hang gerus die wasgoed op! Die naelstring se posisie het niks met jou arms te doen nie.' },
  },
  {
    id: 'flying', answer: 'myth', source: NHS_TRAVEL,
    claim: { en: 'Flying is dangerous in pregnancy.', af: 'Vlieg is gevaarlik tydens swangerskap.' },
    explain: { en: 'Flying isn’t harmful in a healthy pregnancy. Airlines limit travel late in pregnancy, and long flights need water, walking and flight socks.', af: 'Vlieg is nie skadelik in ’n gesonde swangerskap nie. Lugrederye beperk reis laat in swangerskap, en lang vlugte vra water, stap en vlugsokkies.' },
  },
  {
    id: 'cat', answer: 'myth', source: NHS_TOXO,
    claim: { en: 'You have to give away your cat.', af: 'Jy moet van jou kat ontslae raak.' },
    explain: { en: 'Keep your cat! Just let someone else clean the litter tray, or wear gloves, because cat poo can carry toxoplasmosis.', af: 'Hou jou kat! Laat net iemand anders die sandbak skoonmaak, of dra handskoene, want katmis kan toksoplasmose dra.' },
  },
  {
    id: 'pineapple', answer: 'myth', source: NHS_DIET,
    claim: { en: 'Eating pineapple can cause a miscarriage.', af: 'Om pynappel te eet, kan ’n miskraam veroorsaak.' },
    explain: { en: 'Normal amounts of pineapple are perfectly safe. There’s no evidence it causes miscarriage or labour.', af: 'Normale hoeveelhede pynappel is heeltemal veilig. Daar is geen bewyse dat dit ’n miskraam of kraam veroorsaak nie.' },
  },
  {
    id: 'liver', answer: 'fact', source: NHS_FOOD,
    claim: { en: 'Liver should be avoided in pregnancy.', af: 'Lewer moet tydens swangerskap vermy word.' },
    explain: { en: 'True. Liver is packed with vitamin A (retinol), and too much can harm a developing baby.', af: 'Waar. Lewer is propvol vitamien A (retinol), en te veel kan ’n ontwikkelende baba skaad.' },
  },
  {
    id: 'listeria-fridge', answer: 'fact', source: NICD,
    claim: { en: 'Listeria can grow in the fridge.', af: 'Listeria kan in die yskas groei.' },
    explain: { en: 'True — unlike most germs, listeria multiplies at fridge temperatures. That’s why ready-to-eat meats like polony should be heated until steaming.', af: 'Waar — anders as die meeste kieme vermeerder listeria by yskastemperature. Daarom moet gaar vleis soos polonie stomend warm verhit word.' },
  },
  {
    id: 'one-glass', answer: 'myth', source: NHS_ALC,
    claim: { en: 'One glass of wine a week is safe.', af: 'Een glas wyn per week is veilig.' },
    explain: { en: 'No amount of alcohol is known to be safe in pregnancy. The safest approach is not to drink at all.', af: 'Geen hoeveelheid alkohol is bekend as veilig tydens swangerskap nie. Die veiligste is om glad nie te drink nie.' },
  },
  {
    id: 'folic', answer: 'fact', source: NHS_VIT,
    claim: { en: 'Folic acid is most important in the first 12 weeks.', af: 'Foliensuur is die belangrikste in die eerste 12 weke.' },
    explain: { en: 'True. Baby’s neural tube (which becomes the brain and spine) forms very early, and folic acid helps prevent defects like spina bifida.', af: 'Waar. Baba se neuraalbuis (wat die brein en ruggraat word) vorm baie vroeg, en foliensuur help om defekte soos spina bifida te voorkom.' },
  },
  {
    id: 'sex', answer: 'myth', source: NHS_WELL,
    claim: { en: 'Sex can hurt the baby.', af: 'Seks kan die baba seermaak.' },
    explain: { en: 'Baby is protected by the amniotic fluid, the womb and a mucus plug. Sex is safe in a normal pregnancy unless your midwife advises otherwise.', af: 'Baba word beskerm deur die vrugwater, die baarmoeder en ’n slymprop. Seks is veilig in ’n normale swangerskap, tensy jou vroedvrou anders sê.' },
  },
  {
    id: 'cravings', answer: 'myth', source: NHS_DIET,
    claim: { en: 'Cravings mean your body needs that food.', af: 'Drange beteken jou liggaam het daardie kos nodig.' },
    explain: { en: 'Cravings are common but there’s little evidence they signal a real need. Enjoy treats in moderation. Craving non-food items like soil or ice? Tell your midwife — it can be a sign of anaemia.', af: 'Drange is algemeen, maar daar is min bewyse dat dit ’n werklike behoefte aandui. Geniet lekkernye met matigheid. Lus vir nie-kos soos grond of ys? Sê vir jou vroedvrou — dit kan op bloedarmoede dui.' },
  },
  {
    id: 'fish-avoid', answer: 'myth', source: NHS_FOOD,
    claim: { en: 'You should avoid fish completely.', af: 'Jy moet vis heeltemal vermy.' },
    explain: { en: 'Fish is great for baby’s development. Enjoy up to 2 portions of oily fish (snoek, pilchards, salmon) a week; just skip shark, swordfish and marlin.', af: 'Vis is wonderlik vir baba se ontwikkeling. Geniet tot 2 porsies vetterige vis (snoek, pilchards, salm) per week; los net haai, swaardvis en marlyn.' },
  },
  {
    id: 'paracetamol', answer: 'fact', source: NHS_MEDS,
    claim: { en: 'Paracetamol is usually the first choice for pain in pregnancy.', af: 'Parasetamol is gewoonlik die eerste keuse vir pyn tydens swangerskap.' },
    explain: { en: 'True — at the lowest effective dose for the shortest time. Ibuprofen isn’t recommended unless a doctor prescribes it.', af: 'Waar — teen die laagste doeltreffende dosis vir die kortste tyd. Ibuprofen word nie aanbeveel tensy ’n dokter dit voorskryf nie.' },
  },
  {
    id: 'hearing', answer: 'fact', source: pubmed('fetal auditory response gestation', 'fetal hearing'),
    claim: { en: 'Babies can hear sounds from inside the womb.', af: 'Babas kan klanke binne die baarmoeder hoor.' },
    explain: { en: 'True — from about 18–25 weeks babies start responding to sound, and by the third trimester they recognise their mother’s voice.', af: 'Waar — vanaf omtrent 18–25 weke begin babas op klank reageer, en teen die derde trimester herken hulle hul ma se stem.' },
  },
  {
    id: 'heartbeat-sex', answer: 'myth', source: pubmed('fetal heart rate sex prediction first trimester', 'fetal heart rate & sex'),
    claim: { en: 'A fast heartbeat means it’s a girl.', af: '’n Vinnige hartklop beteken dis ’n meisie.' },
    explain: { en: 'Studies show no meaningful difference in heart rate between boys and girls. Baby’s heart rate changes with age and activity.', af: 'Studies toon geen betekenisvolle verskil in hartklop tussen seuns en meisies nie. Baba se hartklop verander met ouderdom en aktiwiteit.' },
  },
  {
    id: 'baths', answer: 'myth', source: NHS_WELL,
    claim: { en: 'You can’t take baths while pregnant.', af: 'Jy mag nie bad terwyl jy swanger is nie.' },
    explain: { en: 'Warm baths are fine and relaxing. Just avoid very hot water, hot tubs and saunas that make you overheat.', af: 'Warm baddens is reg en ontspannend. Vermy net baie warm water, warmbaddens en sauna wat jou oorverhit.' },
  },
  {
    id: 'smoked-salmon', answer: 'fact', source: NHS_FOOD,
    claim: { en: 'Cold smoked salmon should be cooked before eating.', af: 'Koudgerookte salm moet gaargemaak word voor jy dit eet.' },
    explain: { en: 'True. Cold-smoked fish can carry listeria, but it’s fine cooked until steaming hot — try it in a creamy pasta.', af: 'Waar. Koudgerookte vis kan listeria dra, maar dis reg as dit stomend warm gaar is — probeer dit in ’n romerige pasta.' },
  },
  {
    id: 'spicy-labour', answer: 'myth', source: NHS_WELL,
    claim: { en: 'Spicy food is dangerous for the baby.', af: 'Pittige kos is gevaarlik vir die baba.' },
    explain: { en: 'Spicy food is safe — it may just give you heartburn. Your curry can stay on the menu.', af: 'Pittige kos is veilig — dit kan jou net sooibrand gee. Jou kerrie kan op die spyskaart bly.' },
  },
  {
    id: 'bleeding-gums', answer: 'fact', source: NHS_WELL,
    claim: { en: 'Pregnancy can make your gums bleed.', af: 'Swangerskap kan jou tandvleis laat bloei.' },
    explain: { en: 'True — hormones make gums more sensitive. Keep brushing well and visit the dentist.', af: 'Waar — hormone maak die tandvleis meer sensitief. Borsel goed en gaan na die tandarts.' },
  },
  {
    id: 'smoking-secondhand', answer: 'fact', source: NHS_SMOKE,
    claim: { en: 'Second-hand smoke can affect your baby.', af: 'Tweedehandse rook kan jou baba raak.' },
    explain: { en: 'True. Breathing in other people’s smoke can lower baby’s birth weight. Ask smokers to smoke outside, away from you.', af: 'Waar. Om ander mense se rook in te asem, kan baba se geboortegewig verlaag. Vra rokers om buite, weg van jou, te rook.' },
  },
  {
    id: 'peanuts', answer: 'myth', source: NHS_FOOD,
    claim: { en: 'Avoiding peanuts prevents nut allergy in your baby.', af: 'Om grondboontjies te vermy, voorkom neutallergie by jou baba.' },
    explain: { en: 'There’s no evidence that avoiding peanuts in pregnancy prevents allergy. You can eat them unless you’re allergic yourself.', af: 'Daar is geen bewyse dat die vermyding van grondboontjies allergie voorkom nie. Jy kan dit eet tensy jy self allergies is.' },
  },
  {
    id: 'glow', answer: 'fact', source: NHS_WELL,
    claim: { en: 'The pregnancy “glow” is real.', af: 'Die swangerskap-“gloed” is eg.' },
    explain: { en: 'Partly true! You have up to 50% more blood volume, which can make skin look flushed — though hormones can also cause spots.', af: 'Deels waar! Jy het tot 50% meer bloed, wat jou vel blosend kan laat lyk — al kan hormone ook puisies veroorsaak.' },
  },
];

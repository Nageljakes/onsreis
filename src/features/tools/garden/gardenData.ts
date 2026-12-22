import type { GardenTaskId, L10n } from '../../../types';
import type { SunflowerStage } from '../../../components/art/GrowingSunflower';

/* ==========================================================================
 * 💌 PERSONAL LOVE NOTES — write your own messages to Claudia here!
 *
 * Add as many as you like. On "note" days the garden mixes these in with the
 * built-in affirmations (yours come up first and most often). Keep the `id`
 * unique (e.g. 'p1', 'p2'…) and fill in both languages — if you only write one
 * language, just copy the same text into both `en` and `af`.
 *
 * Example:
 *   { id: 'p1', text: { en: 'I love you more every day. — N', af: 'Ek is elke dag meer lief vir jou. — N' } },
 * ========================================================================== */
export const PERSONAL_NOTES: { id: string; text: L10n }[] = [];

export interface GardenTask {
  id: GardenTaskId;
  emoji: string;
  title: L10n;
  hint: L10n;
  /** Where the "Go" button leads; `null` = done right here in the garden. */
  go: { tab: 'today' | 'learn' | 'tools'; sub?: string } | null;
}

export const GARDEN_TASKS: Record<GardenTaskId, GardenTask> = {
  water: {
    id: 'water',
    emoji: '💧',
    title: { en: 'Water your sunflower', af: 'Gee jou sonneblom water' },
    hint: { en: 'Log a glass of water on Today', af: "Teken 'n glas water aan op Vandag" },
    go: { tab: 'today' },
  },
  feed: {
    id: 'feed',
    emoji: '🌱',
    title: { en: 'Feed the soil', af: 'Voed die grond' },
    hint: { en: 'Tick off a vitamin or supplement', af: "Merk 'n vitamien of aanvulling af" },
    go: { tab: 'today' },
  },
  sun: {
    id: 'sun',
    emoji: '☀️',
    title: { en: 'Give it sunshine', af: 'Gee dit sonskyn' },
    hint: { en: 'Tap the sun 3 times', af: 'Tik 3 keer op die son' },
    go: null,
  },
  breeze: {
    id: 'breeze',
    emoji: '🌬️',
    title: { en: 'A calm breeze', af: "'n Kalm briesie" },
    hint: { en: 'Breathe along for one calm breath', af: 'Asem saam vir een rustige asemteug' },
    go: null,
  },
  read: {
    id: 'read',
    emoji: '📖',
    title: { en: "Read this week's note", af: 'Lees hierdie week se nota' },
    hint: { en: 'See what baby is up to this week', af: 'Kyk wat baba hierdie week doen' },
    go: { tab: 'learn' },
  },
  myth: {
    id: 'myth',
    emoji: '🃏',
    title: { en: 'Bust a myth', af: "Ontmasker 'n mite" },
    hint: { en: 'Answer one Myth or Fact card', af: "Beantwoord een Mite of Feit-kaart" },
    go: { tab: 'tools', sub: 'canI' },
  },
  feel: {
    id: 'feel',
    emoji: '🌸',
    title: { en: 'How are you feeling?', af: 'Hoe voel jy?' },
    hint: { en: 'Log your mood or symptoms', af: 'Teken jou bui of simptome aan' },
    go: { tab: 'tools', sub: 'vitals' },
  },
};

export const TASK_POOL: GardenTaskId[] = ['water', 'feed', 'sun', 'breeze', 'read', 'myth', 'feel'];

export const STAGE_INFO: Record<SunflowerStage, { name: L10n; short: L10n; weeks: string; emoji: string; line: L10n }> = {
  seed: {
    name: { en: 'Seed', af: 'Saadjie' },
    short: { en: 'Seed', af: 'Saadjie' },
    weeks: '4–7',
    emoji: '🌰',
    line: { en: 'Tucked safely in the soil, quietly getting ready.', af: 'Veilig in die grond weggesteek, stil besig om reg te maak.' },
  },
  sprout: {
    name: { en: 'Sprout', af: 'Spruit' },
    short: { en: 'Sprout', af: 'Spruit' },
    weeks: '8–13',
    emoji: '🌱',
    line: { en: 'The first green leaves reach for the light.', af: 'Die eerste groen blaartjies strek na die lig.' },
  },
  stalk: {
    name: { en: 'Growing tall', af: 'Groei groot' },
    short: { en: 'Stalk', af: 'Stingel' },
    weeks: '14–27',
    emoji: '🌿',
    line: { en: 'Stronger every week, with new leaves unfolding.', af: 'Elke week sterker, met nuwe blare wat oopvou.' },
  },
  bud: {
    name: { en: 'Bud', af: 'Knop' },
    short: { en: 'Bud', af: 'Knop' },
    weeks: '28–35',
    emoji: '🌼',
    line: { en: 'A golden bud, almost ready to open.', af: "'n Goue knop, amper gereed om oop te gaan." },
  },
  bloom: {
    name: { en: 'Full bloom', af: 'Volle blom' },
    short: { en: 'Bloom', af: 'Blom' },
    weeks: '36–40',
    emoji: '🌻',
    line: { en: 'Wide open and facing the sun — just like you.', af: 'Wyd oop en na die son gedraai — net soos jy.' },
  },
};

export const LOVE_NOTES: { id: string; text: L10n }[] = [
  { id: 'n1', text: { en: 'You are growing a whole new person. That is extraordinary.', af: "Jy laat 'n hele nuwe mensie groei. Dis buitengewoon." } },
  { id: 'n2', text: { en: 'Rest is productive today. Your body is doing big work.', af: 'Rus is vandag ook werk. Jou liggaam doen groot dinge.' } },
  { id: 'n3', text: { en: 'Your baby already knows the sound of your heartbeat.', af: 'Jou baba ken reeds die klank van jou hartklop.' } },
  { id: 'n4', text: { en: "However today feels, you're doing beautifully.", af: 'Hoe vandag ook al voel, jy doen dit pragtig.' } },
  { id: 'n5', text: { en: 'Slow mornings are allowed. So are naps.', af: 'Stadige oggende word toegelaat. Middagslapies ook.' } },
  { id: 'n6', text: { en: 'You are loved — by more people than you know.', af: 'Jy is geliefd — deur meer mense as wat jy weet.' } },
  { id: 'n7', text: { en: 'Little by little, a little becomes a lot.', af: "Bietjie vir bietjie word 'n bietjie baie." } },
  { id: 'n8', text: { en: "It's okay to ask for help. It's okay to say no.", af: "Dis reg om hulp te vra. Dis reg om nee te sê." } },
  { id: 'n9', text: { en: 'Your strength is quiet and it is enormous.', af: 'Jou krag is stil, en dit is enorm.' } },
  { id: 'n10', text: { en: 'Drink some water, take a breath, you’ve got this.', af: "Drink 'n bietjie water, haal asem — jy kan dit doen." } },
  { id: 'n11', text: { en: 'Somebody tiny is lucky to have you as a mom.', af: "Iemand klein is gelukkig om jou as ma te hê." } },
  { id: 'n12', text: { en: 'Every day you show up is a good day.', af: "Elke dag wat jy opdaag, is 'n goeie dag." } },
  { id: 'n13', text: { en: 'Be as gentle with yourself as you would be with your baby.', af: 'Wees so sag met jouself soos wat jy met jou baba sou wees.' } },
  { id: 'n14', text: { en: 'Your feelings are valid — all of them.', af: 'Jou gevoelens maak sin — almal van hulle.' } },
  { id: 'n15', text: { en: 'Sunflowers turn toward the light. So can you, one small thing at a time.', af: "Sonneblomme draai na die lig. Jy ook — een klein dingetjie op 'n slag." } },
  { id: 'n16', text: { en: 'Today, let something be easy.', af: "Laat vandag iets maklik wees." } },
  { id: 'n17', text: { en: 'You are already a wonderful mom.', af: "Jy is reeds 'n wonderlike ma." } },
  { id: 'n18', text: { en: 'Your body knows what it is doing. Trust it, and trust your midwife.', af: 'Jou liggaam weet wat dit doen. Vertrou dit, en vertrou jou vroedvrou.' } },
  { id: 'n19', text: { en: 'A cup of rooibos and five quiet minutes — you deserve both.', af: "'n Koppie rooibos en vyf stil minute — jy verdien albei." } },
  { id: 'n20', text: { en: 'Thank you for taking such good care of our little one.', af: 'Dankie dat jy so goed na ons kleintjie kyk.' } },
  { id: 'n21', text: { en: 'There is no perfect way to do this. Your way is the right way.', af: "Daar is nie 'n perfekte manier nie. Jou manier is die regte manier." } },
  { id: 'n22', text: { en: 'You make hard things look graceful.', af: 'Jy laat moeilike dinge grasieus lyk.' } },
  { id: 'n23', text: { en: 'Put your feet up for a moment. The world can wait.', af: "Sit jou voete vir 'n oomblik op. Die wêreld kan wag." } },
  { id: 'n24', text: { en: 'Your smile is baby’s favourite thing (even from in there).', af: 'Jou glimlag is baba se gunsteling ding (selfs van daar binne).' } },
  { id: 'n25', text: { en: 'Big feelings mean you care deeply. That’s a gift.', af: "Groot gevoelens beteken jy gee baie om. Dis 'n geskenk." } },
  { id: 'n26', text: { en: 'One day at a time is the perfect pace.', af: "Een dag op 'n slag is die perfekte pas." } },
  { id: 'n27', text: { en: 'You are the safest, warmest home in the world.', af: 'Jy is die veiligste, warmste huis in die wêreld.' } },
  { id: 'n28', text: { en: 'Celebrate the small wins today — they count.', af: 'Vier vandag die klein oorwinnings — hulle tel.' } },
  { id: 'n29', text: { en: 'You’re not doing this alone. We’re in it together.', af: 'Jy doen dit nie alleen nie. Ons is saam hierin.' } },
  { id: 'n30', text: { en: 'Breathe in calm, breathe out worry. Again. Lovely.', af: 'Asem kalmte in, asem kommer uit. Weer. Pragtig.' } },
  { id: 'n31', text: { en: 'You are allowed to enjoy this, even on the tired days.', af: 'Jy mag dit geniet, selfs op die moeë dae.' } },
  { id: 'n32', text: { en: 'Your love is already shaping someone’s whole world.', af: "Jou liefde vorm reeds iemand se hele wêreld." } },
  { id: 'n33', text: { en: 'Sending you a hug — you’ve earned a hundred.', af: "Hier is 'n drukkie — jy het al honderd verdien." } },
  { id: 'n34', text: { en: 'Whatever you managed today was enough.', af: 'Wat jy ook al vandag reggekry het, was genoeg.' } },
  { id: 'n35', text: { en: 'Golden things take time to grow. 🌻', af: 'Goue dinge neem tyd om te groei. 🌻' } },
  { id: 'n36', text: { en: 'You are brave, you are capable, you are so very loved.', af: 'Jy is dapper, jy is bekwaam, jy is so baie geliefd.' } },
];

/** Gentle, well-established pregnancy and newborn facts (no advice). */
export const BABY_FACTS: { id: string; text: L10n }[] = [
  { id: 'f1', text: { en: 'Babies can get hiccups in the womb — you may feel them as tiny rhythmic taps later on.', af: "Babas kan in die baarmoeder hik — later voel jy dit dalk as klein ritmiese tikkies." } },
  { id: 'f2', text: { en: "Baby's heart starts beating very early — usually visible on a scan around 6 weeks.", af: 'Baba se hart begin baie vroeg klop — gewoonlik sigbaar op \'n skandering rondom 6 weke.' } },
  { id: 'f3', text: { en: 'Tiny, unique fingerprints form during the second trimester.', af: 'Klein, unieke vingerafdrukke vorm gedurende die tweede trimester.' } },
  { id: 'f4', text: { en: 'Flavours from your meals reach the amniotic fluid, so baby gets little "tastes" of what you eat.', af: "Geure van jou etes bereik die vrugwater, so baba kry klein \"proeseltjies\" van wat jy eet." } },
  { id: 'f5', text: { en: 'From around 18–20 weeks baby can start to hear sounds — your voice becomes very familiar.', af: 'Vanaf ongeveer 18–20 weke kan baba klanke begin hoor — jou stem word baie bekend.' } },
  { id: 'f6', text: { en: 'Newborns tend to prefer their mother’s voice over other voices.', af: 'Pasgeborenes verkies gewoonlik hul ma se stem bo ander stemme.' } },
  { id: 'f7', text: { en: 'Babies practise "breathing" movements in the womb long before their first breath.', af: 'Babas oefen "asemhaal"-bewegings in die baarmoeder lank voor hul eerste asemteug.' } },
  { id: 'f8', text: { en: "Baby's eyes open again around 26–28 weeks.", af: 'Baba se oë gaan weer oop rondom 26–28 weke.' } },
  { id: 'f9', text: { en: 'Babies have been seen yawning and sucking their thumbs on ultrasound.', af: 'Babas is al op sonars gesien terwyl hulle gaap en duim suig.' } },
  { id: 'f10', text: { en: 'Newborns have around 300 bones and cartilage pieces — many fuse to make the 206 adult bones.', af: "Pasgeborenes het sowat 300 bene en kraakbeenstukkies — baie groei saam tot die 206 bene van 'n volwassene." } },
  { id: 'f11', text: { en: 'Your blood volume rises by roughly 40–50% during pregnancy.', af: 'Jou bloedvolume neem tydens swangerskap met ongeveer 40–50% toe.' } },
  { id: 'f12', text: { en: 'Your uterus grows from about the size of a pear to big enough to hold a full-term baby.', af: "Jou baarmoeder groei van omtrent die grootte van 'n peer tot groot genoeg vir 'n voldra baba." } },
  { id: 'f13', text: { en: 'Late in pregnancy, baby may respond to bright light near your belly.', af: 'Laat in die swangerskap kan baba dalk op helder lig naby jou maag reageer.' } },
  { id: 'f14', text: { en: 'Baby is protected by vernix — a soft, creamy coating on the skin.', af: "Baba word beskerm deur vernix — 'n sagte, romerige lagie op die vel." } },
  { id: 'f15', text: { en: 'Many babies are covered in fine, soft hair called lanugo, mostly shed before birth.', af: "Baie babas is bedek met fyn, sagte haartjies genaamd lanugo, wat meestal voor geboorte uitval." } },
  { id: 'f16', text: { en: 'Newborns see best at about 20–30 cm — roughly the distance to your face when you hold them.', af: 'Pasgeborenes sien die beste op ongeveer 20–30 cm — omtrent die afstand na jou gesig as jy hulle vashou.' } },
  { id: 'f17', text: { en: "Baby's brain grows remarkably fast in the third trimester.", af: 'Baba se brein groei merkwaardig vinnig in die derde trimester.' } },
  { id: 'f18', text: { en: 'Babies may recognise music or songs they heard often in the womb.', af: 'Babas herken dalk musiek of liedjies wat hulle gereeld in die baarmoeder gehoor het.' } },
  { id: 'f19', text: { en: 'Your heart pumps about 30–50% more blood each minute during pregnancy.', af: 'Jou hart pomp tydens swangerskap ongeveer 30–50% meer bloed per minuut.' } },
  { id: 'f20', text: { en: 'The umbilical cord usually has two arteries and one vein — baby’s lifeline.', af: 'Die naelstring het gewoonlik twee are en een aar — baba se lewenslyn.' } },
  { id: 'f21', text: { en: 'Babies are born with kneecaps made of soft cartilage that slowly turns to bone.', af: 'Babas word gebore met knieskywe van sagte kraakbeen wat stadig in been verander.' } },
  { id: 'f22', text: { en: 'In the third trimester babies show REM sleep — the stage of sleep linked to dreaming.', af: "In die derde trimester toon babas REM-slaap — die slaapfase wat met drome verband hou." } },
  { id: 'f23', text: { en: 'Taste buds form early, around the end of the first trimester.', af: 'Smaakknoppies vorm vroeg, rondom die einde van die eerste trimester.' } },
  { id: 'f24', text: { en: 'A newborn’s grip reflex is surprisingly strong — get ready for tiny hand-holds.', af: "'n Pasgeborene se grypreflex is verbasend sterk — maak gereed vir klein handjies wat vashou." } },
];

export interface GardenVisitor {
  id: string;
  emoji: string;
  name: L10n;
  line: L10n;
}

export const VISITORS: GardenVisitor[] = [
  { id: 'bee', emoji: '🐝', name: { en: 'Honeybee', af: 'Heuningby' }, line: { en: 'Buzzed by to say your sunflower smells lovely.', af: 'Het kom sê jou sonneblom ruik heerlik.' } },
  { id: 'butterfly', emoji: '🦋', name: { en: 'Butterfly', af: 'Skoenlapper' }, line: { en: 'Fluttered in for a rest on a sunny leaf.', af: "Het ingefladder vir 'n ruskans op 'n sonnige blaar." } },
  { id: 'ladybird', emoji: '🐞', name: { en: 'Ladybird', af: 'Liewenheersbesie' }, line: { en: 'Lucky little spots — she’s staying a while.', af: "Gelukkige kolletjies — sy bly 'n rukkie." } },
  { id: 'sunbird', emoji: '🐦', name: { en: 'Sunbird', af: 'Suikerbekkie' }, line: { en: 'A shimmering sunbird sang a morning song.', af: "'n Blink suikerbekkie het 'n oggendliedjie gesing." } },
  { id: 'caterpillar', emoji: '🐛', name: { en: 'Caterpillar', af: 'Ruspe' }, line: { en: 'Growing and changing too — just like baby.', af: 'Groei en verander ook — net soos baba.' } },
  { id: 'snail', emoji: '🐌', name: { en: 'Garden snail', af: 'Tuinslak' }, line: { en: 'Reminds you: slow and steady is perfect.', af: 'Herinner jou: stadig en bestendig is perfek.' } },
  { id: 'tortoise', emoji: '🐢', name: { en: 'Leopard tortoise', af: 'Bergskilpad' }, line: { en: 'Wandered over from the koppie to admire the view.', af: 'Het van die koppie af aangestap om die uitsig te bewonder.' } },
  { id: 'frog', emoji: '🐸', name: { en: 'Rain frog', af: 'Reënpadda' }, line: { en: 'Hopped in after the watering. Ribbit!', af: 'Het ná die natlei ingespring. Kwaak!' } },
  { id: 'dove', emoji: '🕊️', name: { en: 'Cape turtle dove', af: 'Gewone tortelduif' }, line: { en: 'Cooed softly: "rest a little, you’re doing well".', af: 'Het saggies gekoer: "rus \'n bietjie, jy doen goed".' } },
  { id: 'hedgehog', emoji: '🦔', name: { en: 'Hedgehog', af: 'Krimpvarkie' }, line: { en: 'Curled up in the shade for a cosy nap.', af: "Het in die skaduwee opgekrul vir 'n knus slapie." } },
  { id: 'owl', emoji: '🦉', name: { en: 'Spotted eagle-owl', af: 'Gevlekte ooruil' }, line: { en: 'Keeping watch over your garden at night.', af: 'Hou snags wag oor jou tuin.' } },
  { id: 'rainbow', emoji: '🌈', name: { en: 'Rainbow', af: 'Reënboog' }, line: { en: 'A little rainbow arched over the pot.', af: "'n Klein reënboog het oor die pot gespan." } },
];

import type { L10n } from '../types';

/**
 * "Can I…? / Mag ek…?" — everyday pregnancy safety guide, tuned for South Africa.
 *
 * Content is general guidance distilled from NHS (UK) pregnancy pages, BUMPS
 * (UK Teratology Information Service), WHO and the NICD (South Africa). It is
 * deliberately conservative and never gives medicine doses.
 */

export type Verdict = 'ok' | 'care' | 'avoid';
export type CanICategory = 'food' | 'fish' | 'drinks' | 'pharmacy' | 'lifestyle';

export type SourceKey =
  | 'nhsFood'
  | 'nhsMeds'
  | 'bumps'
  | 'nhsExercise'
  | 'nhsTravel'
  | 'nhsAlcohol'
  | 'nicd'
  | 'nhsVitamins'
  | 'nhsSickness'
  | 'nhsSmoking'
  | 'nhsKeepingWell'
  | 'nhsHeartburn'
  | 'nhsToxo'
  | 'whoMalaria';

export const SOURCES: Record<SourceKey, { label: string; url: string }> = {
  nhsFood: { label: 'NHS — Foods to avoid in pregnancy', url: 'https://www.nhs.uk/pregnancy/keeping-well/foods-to-avoid/' },
  nhsMeds: { label: 'NHS — Medicines in pregnancy', url: 'https://www.nhs.uk/pregnancy/keeping-well/medicines/' },
  bumps: { label: 'BUMPS — Best use of medicines in pregnancy', url: 'https://www.medicinesinpregnancy.org/' },
  nhsExercise: { label: 'NHS — Exercise in pregnancy', url: 'https://www.nhs.uk/pregnancy/keeping-well/exercise/' },
  nhsTravel: { label: 'NHS — Travelling in pregnancy', url: 'https://www.nhs.uk/pregnancy/keeping-well/travelling/' },
  nhsAlcohol: { label: 'NHS — Drinking alcohol while pregnant', url: 'https://www.nhs.uk/pregnancy/keeping-well/drinking-alcohol-while-pregnant/' },
  nicd: { label: 'NICD — Listeriosis (South Africa)', url: 'https://www.nicd.ac.za/diseases-a-z-index/listeriosis/' },
  nhsVitamins: { label: 'NHS — Vitamins, supplements & nutrition', url: 'https://www.nhs.uk/pregnancy/keeping-well/pregnancy-vitamins-and-supplements/' },
  nhsSickness: { label: 'NHS — Vomiting & morning sickness', url: 'https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/vomiting-and-morning-sickness/' },
  nhsSmoking: { label: 'NHS — Stop smoking in pregnancy', url: 'https://www.nhs.uk/pregnancy/keeping-well/stop-smoking/' },
  nhsKeepingWell: { label: 'NHS — Keeping well in pregnancy', url: 'https://www.nhs.uk/pregnancy/keeping-well/' },
  nhsHeartburn: { label: 'NHS — Heartburn & indigestion', url: 'https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/indigestion-and-heartburn/' },
  nhsToxo: { label: 'NHS — Toxoplasmosis', url: 'https://www.nhs.uk/conditions/toxoplasmosis/' },
  whoMalaria: { label: 'WHO — Malaria fact sheet', url: 'https://www.who.int/news-room/fact-sheets/detail/malaria' },
};

export interface CanIItem {
  id: string;
  category: CanICategory;
  verdict: Verdict;
  emoji: string;
  name: L10n;
  /** Extra search words (brands, Afrikaans/English synonyms). Lower-case. */
  aliases: string[];
  why: L10n;
  swap?: L10n;
  source: SourceKey;
}

const i = (
  id: string,
  category: CanICategory,
  verdict: Verdict,
  emoji: string,
  name: L10n,
  aliases: string[],
  why: L10n,
  source: SourceKey,
  swap?: L10n,
): CanIItem => ({ id, category, verdict, emoji, name, aliases, why, swap, source });

export const CAN_I_ITEMS: CanIItem[] = [
  /* ---------------- Food & braai ---------------- */
  i('biltong', 'food', 'care', '🥩', { en: 'Biltong & droëwors', af: 'Biltong & droëwors' }, ['biltong', 'droewors', 'droëwors', 'dried meat', 'jerky'],
    { en: 'Biltong is air-dried, not cooked, so it carries a small risk of toxoplasmosis and listeria. Wet, rare biltong is the riskiest.', af: 'Biltong word gedroog, nie gaargemaak nie, en hou dus ’n klein risiko van toksoplasmose en listeria in. Nat, rou biltong is die riskantste.' },
    'nhsFood',
    { en: 'Safest to skip for now. If you really crave it, choose very dry biltong from a trusted butcher and ask your midwife.', af: 'Die veiligste is om dit eers te los. As jy regtig lus is, kies baie droë biltong by ’n betroubare slaghuis en vra jou vroedvrou.' }),
  i('boerewors', 'food', 'ok', '🌭', { en: 'Boerewors (braaied)', af: 'Boerewors (gebraai)' }, ['wors', 'sausage', 'braai', 'boerie'],
    { en: 'Perfectly fine when cooked right through — no pink inside and steaming hot.', af: 'Heeltemal reg as dit deurgaar is — niks pienk binne nie en stomend warm.' }, 'nhsFood'),
  i('steak', 'food', 'care', '🥩', { en: 'Steak', af: 'Steak' }, ['beef', 'rare', 'medium rare', 'bees', 'vleis', 'lamb chops', 'tjops'],
    { en: 'Rare or medium-rare meat can carry toxoplasmosis. Cook it until there’s no trace of pink or blood.', af: 'Rou of halfrou vleis kan toksoplasmose dra. Braai dit totdat daar geen pienk of bloed meer is nie.' },
    'nhsFood', { en: 'Ask for it well done — a good marinade keeps it juicy.', af: 'Vra vir goed gaar — ’n lekker marinade hou dit sappig.' }),
  i('sosaties', 'food', 'ok', '🍢', { en: 'Sosaties & kebabs', af: 'Sosaties' }, ['kebab', 'skewer', 'sosatie'],
    { en: 'Great braai food. Just make sure the meat is cooked through.', af: 'Heerlike braaikos. Maak net seker die vleis is deurgaar.' }, 'nhsFood'),
  i('chicken', 'food', 'ok', '🍗', { en: 'Chicken', af: 'Hoender' }, ['hoender', 'nandos', 'peri-peri chicken', 'kfc'],
    { en: 'Fine when cooked until steaming hot with no pink meat and clear juices.', af: 'Reg as dit stomend warm gaar is, sonder pienk vleis en met helder sap.' }, 'nhsFood'),
  i('mince', 'food', 'ok', '🍔', { en: 'Mince, burgers & bobotie', af: 'Maalvleis, burgers & bobotie' }, ['burger', 'bobotie', 'maalvleis', 'frikkadel', 'meatballs'],
    { en: 'Fine when cooked right through. Avoid pink burgers.', af: 'Reg as dit deurgaar is. Vermy pienk burgers.' }, 'nhsFood'),
  i('liver', 'food', 'avoid', '🚫', { en: 'Liver & chicken livers', af: 'Lewer & hoenderlewertjies' }, ['lewer', 'livers', 'peri-peri livers', 'skilpadjies', 'offal'],
    { en: 'Liver is very high in vitamin A (retinol), which can harm a developing baby in large amounts.', af: 'Lewer bevat baie vitamien A (retinol), wat in groot hoeveelhede ’n ontwikkelende baba kan skaad.' },
    'nhsFood', { en: 'Try peri-peri chicken strips instead.', af: 'Probeer eerder peri-peri hoenderrepies.' }),
  i('pate', 'food', 'avoid', '🚫', { en: 'Pâté (all kinds)', af: 'Patee (alle soorte)' }, ['pate', 'patee', 'paté', 'pâté', 'chicken liver pate'],
    { en: 'All pâtés — even vegetable ones — can contain listeria. Meat pâtés also contain lots of vitamin A.', af: 'Alle patees — selfs groente-patee — kan listeria bevat. Vleispatee bevat ook baie vitamien A.' },
    'nhsFood', { en: 'Hummus or a cream-cheese dip on crackers.', af: 'Hummus of ’n roomkaasdoopsous op beskuitjies.' }),
  i('salami', 'food', 'care', '🍕', { en: 'Salami, chorizo & pepperoni', af: 'Salami, chorizo & pepperoni' }, ['salami', 'chorizo', 'pepperoni', 'cured meat', 'parma ham', 'prosciutto', 'coppa'],
    { en: 'Cold cured meats aren’t cooked and may carry toxoplasmosis or listeria.', af: 'Koue gesoute vleis is nie gaar nie en kan toksoplasmose of listeria dra.' },
    'nhsFood', { en: 'Fine on a pizza that comes out of the oven steaming hot.', af: 'Reg op ’n pizza wat stomend warm uit die oond kom.' }),
  i('polony', 'food', 'care', '🌭', { en: 'Polony, viennas & russians', af: 'Polonie, worsies & russians' }, ['polony', 'polonie', 'vienna', 'viennas', 'russian', 'hot dog', 'deli meat', 'cold meats'],
    { en: 'Ready-to-eat processed meats were behind South Africa’s 2017–18 listeriosis outbreak. Listeria can grow even in the fridge.', af: 'Gaar verwerkte vleis was agter Suid-Afrika se listeriose-uitbreking in 2017–18. Listeria kan selfs in die yskas groei.' },
    'nicd', { en: 'Heat until steaming hot — e.g. viennas in a hot dog, fried till sizzling.', af: 'Verhit tot stomend warm — bv. worsies in ’n hotdog, gebak tot dit sis.' }),
  i('ham', 'food', 'ok', '🥪', { en: 'Pre-packed sliced ham', af: 'Voorafverpakte ham' }, ['ham', 'gammon', 'turkey slices', 'chicken slices'],
    { en: 'Cooked pre-packed meats like ham are low risk. Keep them cold and eat by the use-by date.', af: 'Gaar voorafverpakte vleis soos ham hou ’n lae risiko in. Hou dit koud en eet voor die gebruik-voor-datum.' }, 'nhsFood'),
  i('game', 'food', 'avoid', '🦌', { en: 'Venison & game (springbok, kudu)', af: 'Wildsvleis (springbok, koedoe)' }, ['venison', 'springbok', 'kudu', 'koedoe', 'wildsvleis', 'game', 'ostrich', 'volstruis'],
    { en: 'The NHS advises avoiding game meats such as venison, as they may contain lead, which can harm your baby.', af: 'Die NHS raai aan om wildsvleis soos takbok te vermy, want dit kan lood bevat wat jou baba kan skaad.' },
    'nhsFood', { en: 'Try well-cooked ostrich steak or mince.', af: 'Probeer goed gaar volstruissteak of -maalvleis.' }),
  i('runnyeggs', 'food', 'care', '🥚', { en: 'Soft or runny eggs', af: 'Sagte of lopende eiers' }, ['egg', 'eggs', 'eier', 'eiers', 'soft boiled', 'poached', 'sunny side', 'benedict'],
    { en: 'South African eggs aren’t part of a vaccinated salmonella scheme like UK “Lion” eggs, so cook them until the white and yolk are firm.', af: 'Suid-Afrikaanse eiers val nie onder ’n ingeënte salmonella-skema soos die Britse “Lion”-eiers nie, so kook hulle totdat die wit en geel ferm is.' },
    'nhsFood', { en: 'Hard-boiled, scrambled until firm, or eggs fried on both sides.', af: 'Hardgekook, ferm roereiers, of eiers aan albei kante gebak.' }),
  i('rawegg', 'food', 'avoid', '🚫', { en: 'Homemade mayo, mousse & tiramisu', af: 'Tuisgemaakte mayo, mousse & tiramisu' }, ['raw egg', 'mayonnaise', 'aioli', 'mousse', 'tiramisu', 'cookie dough', 'rou eier', 'eggnog'],
    { en: 'These often contain raw egg, which can carry salmonella.', af: 'Dit bevat dikwels rou eier, wat salmonella kan dra.' },
    'nhsFood', { en: 'Shop-bought mayo is pasteurised and fine. Baked desserts are great.', af: 'Winkelmayo is gepasteuriseer en reg. Gebakte nageregte is wonderlik.' }),
  i('mayo', 'food', 'ok', '🥗', { en: 'Shop-bought mayonnaise', af: 'Winkel-mayonnaise' }, ['mayo', 'mayonnaise', 'crosse & blackwell', 'hellmanns', 'salad dressing'],
    { en: 'Commercial mayonnaise is made with pasteurised egg, so it’s safe.', af: 'Kommersiële mayonnaise word met gepasteuriseerde eier gemaak, so dit is veilig.' }, 'nhsFood'),
  i('feta', 'food', 'ok', '🧀', { en: 'Feta, halloumi & mozzarella', af: 'Feta, halloumi & mozzarella' }, ['feta', 'halloumi', 'mozzarella', 'cottage cheese', 'cream cheese', 'ricotta', 'kaas', 'paneer'],
    { en: 'Pasteurised soft cheeses that aren’t mould-ripened are fine — great news for Greek salad.', af: 'Gepasteuriseerde sagte kase wat nie met skimmel ryp gemaak is nie, is reg — goeie nuus vir Griekse slaai.' }, 'nhsFood'),
  i('cheddar', 'food', 'ok', '🧀', { en: 'Cheddar, gouda & parmesan', af: 'Cheddar, gouda & parmesaan' }, ['cheddar', 'gouda', 'parmesan', 'hard cheese', 'kaas', 'emmental'],
    { en: 'Hard cheeses are fine — they contain very little water, so listeria struggles to grow.', af: 'Harde kase is reg — hulle bevat min water, so listeria sukkel om te groei.' }, 'nhsFood'),
  i('brie', 'food', 'care', '🧀', { en: 'Brie & camembert', af: 'Brie & camembert' }, ['brie', 'camembert', 'goats cheese', 'bokkaas', 'white rind'],
    { en: 'Mould-ripened white-rind cheeses can harbour listeria when cold.', af: 'Skimmelgerypte kase met ’n wit skil kan listeria bevat as hulle koud is.' },
    'nhsFood', { en: 'Bake it until steaming hot — baked camembert on the braai is safe.', af: 'Bak dit tot stomend warm — gebakte camembert op die braai is veilig.' }),
  i('blue', 'food', 'care', '🧀', { en: 'Soft blue cheese', af: 'Sagte bloukaas' }, ['blue cheese', 'gorgonzola', 'danish blue', 'bloukaas', 'roquefort'],
    { en: 'Soft blue cheeses can contain listeria unless cooked.', af: 'Sagte bloukaas kan listeria bevat tensy dit gaargemaak is.' },
    'nhsFood', { en: 'Fine melted into a steaming-hot sauce.', af: 'Reg as dit in ’n stomend warm sous gesmelt is.' }),
  i('rawmilk', 'food', 'avoid', '🚫', { en: 'Raw / farm milk', af: 'Rou plaasmelk' }, ['raw milk', 'farm milk', 'unpasteurised', 'plaasmelk', 'rou melk', 'boermelk'],
    { en: 'Unpasteurised milk can carry listeria, E. coli and other germs.', af: 'Ongepasteuriseerde melk kan listeria, E. coli en ander kieme dra.' },
    'nhsFood', { en: 'Any pasteurised or UHT milk from the shop.', af: 'Enige gepasteuriseerde of UHT-melk uit die winkel.' }),
  i('amasi', 'food', 'ok', '🥛', { en: 'Yoghurt, amasi & mageu (shop-bought)', af: 'Jogurt, amasi & mageu (winkel)' }, ['yoghurt', 'yogurt', 'amasi', 'maas', 'mageu', 'drinking yoghurt', 'kefir'],
    { en: 'Commercial versions are made with pasteurised milk and are fine — amasi is a good source of calcium.', af: 'Kommersiële weergawes word met gepasteuriseerde melk gemaak en is reg — amasi is ’n goeie bron van kalsium.' },
    'nhsFood', { en: 'Skip homemade amasi made from raw milk.', af: 'Los tuisgemaakte amasi van rou melk.' }),
  i('icecream', 'food', 'ok', '🍦', { en: 'Shop ice cream', af: 'Winkel-roomys' }, ['ice cream', 'roomys', 'magnum', 'gelato'],
    { en: 'Commercial ice cream is made with pasteurised milk and egg, so it’s fine.', af: 'Kommersiële roomys word met gepasteuriseerde melk en eier gemaak, so dit is reg.' }, 'nhsFood'),
  i('veg', 'food', 'ok', '🥦', { en: 'Fruit, veg & salad', af: 'Vrugte, groente & slaai' }, ['salad', 'slaai', 'fruit', 'vegetables', 'groente', 'vrugte', 'lettuce'],
    { en: 'Eat plenty! Wash well under running water to remove soil, which can carry toxoplasmosis.', af: 'Eet baie! Was dit goed onder lopende water om grond te verwyder, wat toksoplasmose kan dra.' }, 'nhsFood'),
  i('sprouts', 'food', 'care', '🌱', { en: 'Raw sprouts (alfalfa, bean sprouts)', af: 'Rou spruite (alfalfa, boontjiespruite)' }, ['sprouts', 'alfalfa', 'bean sprouts', 'spruite', 'microgreens'],
    { en: 'Raw sprouts can carry salmonella and E. coli.', af: 'Rou spruite kan salmonella en E. coli dra.' },
    'nhsFood', { en: 'Cook them until steaming hot, e.g. in a stir-fry.', af: 'Maak hulle gaar tot stomend warm, bv. in ’n roerbraai.' }),
  i('enoki', 'food', 'care', '🍄', { en: 'Enoki mushrooms', af: 'Enoki-sampioene' }, ['enoki', 'mushroom', 'sampioen'],
    { en: 'Enoki have been linked to listeria outbreaks — always cook them thoroughly.', af: 'Enoki is al aan listeria-uitbrekings gekoppel — maak hulle altyd deeglik gaar.' }, 'nhsFood'),
  i('ginger', 'food', 'ok', '🫚', { en: 'Ginger (for nausea)', af: 'Gemmer (vir naarheid)' }, ['ginger', 'gemmer', 'ginger biscuits', 'ginger tea', 'nausea', 'naarheid', 'morning sickness'],
    { en: 'Ginger may ease morning sickness for some women. Small, frequent plain snacks help too.', af: 'Gemmer kan oggendnaarheid by sommige vroue verlig. Klein, gereelde eenvoudige peuselhappies help ook.' },
    'nhsSickness', { en: 'Ginger biscuits, crackers or Provita on the bedside table.', af: 'Gemmerkoekies, kraakbeskuitjies of Provita langs die bed.' }),
  i('pineapple', 'food', 'ok', '🍍', { en: 'Pineapple & papaya (ripe)', af: 'Pynappel & papaja (ryp)' }, ['pineapple', 'pynappel', 'papaya', 'papaja', 'pawpaw'],
    { en: 'Normal portions are safe. The idea that pineapple causes miscarriage is a myth.', af: 'Normale porsies is veilig. Die idee dat pynappel ’n miskraam veroorsaak, is ’n mite.' }, 'nhsFood'),
  i('peanuts', 'food', 'ok', '🥜', { en: 'Peanuts & peanut butter', af: 'Grondboontjies & grondboontjiebotter' }, ['peanut', 'peanuts', 'grondboontjie', 'nuts', 'neute', 'peanut butter'],
    { en: 'Fine unless you’re allergic. Avoiding them doesn’t prevent allergy in your baby.', af: 'Reg tensy jy allergies is. Om dit te vermy, voorkom nie allergie by jou baba nie.' }, 'nhsFood'),
  i('spicy', 'food', 'ok', '🌶️', { en: 'Spicy food, curry & peri-peri', af: 'Pittige kos, kerrie & peri-peri' }, ['spicy', 'curry', 'kerrie', 'bunny chow', 'chilli', 'peri-peri', 'atchar'],
    { en: 'Safe for baby — though it may make heartburn worse.', af: 'Veilig vir baba — al kan dit sooibrand vererger.' }, 'nhsHeartburn'),

  /* ---------------- Fish & seafood ---------------- */
  i('tuna', 'fish', 'care', '🐟', { en: 'Tuna', af: 'Tuna' }, ['tuna', 'tuna mayo', 'tuna salad', 'tuna steak'],
    { en: 'Tuna contains some mercury. Limit to 4 medium cans or 2 fresh tuna steaks a week.', af: 'Tuna bevat ’n bietjie kwik. Beperk tot 4 medium blikkies of 2 vars tunasteaks per week.' }, 'nhsFood'),
  i('snoek', 'fish', 'ok', '🐟', { en: 'Snoek', af: 'Snoek' }, ['snoek', 'smoorsnoek', 'braaied snoek', 'oily fish'],
    { en: 'A brilliant oily fish full of omega-3. Oily fish: up to 2 portions a week.', af: '’n Uitstekende vetterige vis vol omega-3. Vetterige vis: tot 2 porsies per week.' }, 'nhsFood'),
  i('pilchards', 'fish', 'ok', '🥫', { en: 'Pilchards & sardines', af: 'Pilchards & sardientjies' }, ['pilchards', 'sardines', 'sardientjies', 'lucky star', 'mackerel', 'makriel'],
    { en: 'Cheap, tasty and rich in omega-3 and calcium. They count as oily fish (2 portions a week).', af: 'Goedkoop, lekker en ryk aan omega-3 en kalsium. Tel as vetterige vis (2 porsies per week).' }, 'nhsFood'),
  i('hake', 'fish', 'ok', '🐠', { en: 'Hake & white fish', af: 'Stokvis & witvis' }, ['hake', 'stokvis', 'kingklip', 'fish and chips', 'fish fingers', 'white fish', 'vis'],
    { en: 'Cooked white fish is a lean, safe protein. Enjoy it often.', af: 'Gaar witvis is ’n maer, veilige proteïen. Geniet dit gereeld.' }, 'nhsFood'),
  i('salmon', 'fish', 'ok', '🍣', { en: 'Cooked salmon & trout', af: 'Gaar salm & forel' }, ['salmon', 'salm', 'trout', 'forel'],
    { en: 'Cooked salmon and trout are excellent oily fish (2 portions a week).', af: 'Gaar salm en forel is uitstekende vetterige vis (2 porsies per week).' }, 'nhsFood'),
  i('smoked', 'fish', 'care', '🐟', { en: 'Smoked salmon & cold-smoked trout', af: 'Gerookte salm & koudgerookte forel' }, ['smoked salmon', 'smoked trout', 'gravadlax', 'lox', 'gerookte salm'],
    { en: 'Cold-smoked or cured fish isn’t cooked and can carry listeria.', af: 'Koudgerookte of gesoute vis is nie gaar nie en kan listeria dra.' },
    'nhsFood', { en: 'Fine cooked until steaming hot — e.g. in a creamy pasta.', af: 'Reg as dit stomend warm gaar is — bv. in ’n romerige pasta.' }),
  i('sushiraw', 'fish', 'avoid', '🍣', { en: 'Sushi with raw fish', af: 'Sushi met rou vis' }, ['sushi', 'sashimi', 'raw fish', 'rou vis', 'poke', 'ceviche'],
    { en: 'Raw fish can carry listeria and parasites.', af: 'Rou vis kan listeria en parasiete dra.' },
    'nhsFood', { en: 'Choose cooked-prawn tempura, cooked crab or veggie rolls.', af: 'Kies gaar garnaal-tempura, gaar krap of groenterolletjies.' }),
  i('sushicooked', 'fish', 'ok', '🍱', { en: 'Sushi with cooked fish or veg', af: 'Sushi met gaar vis of groente' }, ['california roll', 'tempura', 'veg sushi', 'cucumber roll', 'avocado roll'],
    { en: 'Sushi made with cooked fish or only vegetables is fine.', af: 'Sushi met gaar vis of net groente is reg.' }, 'nhsFood'),
  i('swordfish', 'fish', 'avoid', '🚫', { en: 'Swordfish, shark & marlin', af: 'Swaardvis, haai & marlyn' }, ['swordfish', 'shark', 'marlin', 'swaardvis', 'haai', 'marlyn'],
    { en: 'These big fish contain high levels of mercury, which can affect baby’s developing nervous system.', af: 'Hierdie groot visse bevat baie kwik, wat baba se ontwikkelende senuweestelsel kan raak.' },
    'nhsFood', { en: 'Swap for snoek, salmon or hake.', af: 'Ruil vir snoek, salm of stokvis.' }),
  i('oysters', 'fish', 'avoid', '🦪', { en: 'Raw oysters & shellfish', af: 'Rou oesters & skulpvis' }, ['oysters', 'oesters', 'raw shellfish', 'mussels raw'],
    { en: 'Raw shellfish can carry bacteria and viruses that cause food poisoning.', af: 'Rou skulpvis kan bakterieë en virusse dra wat voedselvergiftiging veroorsaak.' }, 'nhsFood'),
  i('prawns', 'fish', 'ok', '🦐', { en: 'Cooked prawns, mussels & calamari', af: 'Gaar garnale, mossels & kalamari' }, ['prawns', 'garnale', 'mussels', 'mossels', 'calamari', 'crayfish', 'kreef', 'seafood'],
    { en: 'Fine when cooked until steaming hot.', af: 'Reg as dit stomend warm gaar is.' }, 'nhsFood'),

  /* ---------------- Drinks & tea ---------------- */
  i('rooibos', 'drinks', 'ok', '🍵', { en: 'Rooibos tea', af: 'Rooibostee' }, ['rooibos', 'red bush', 'redbush', 'tea', 'tee'],
    { en: 'Naturally caffeine-free — a lovely swap for regular tea.', af: 'Natuurlik kafeïenvry — ’n heerlike plaasvervanger vir gewone tee.' }, 'nhsFood'),
  i('honeybush', 'drinks', 'ok', '🍯', { en: 'Honeybush tea', af: 'Heuningbostee' }, ['honeybush', 'heuningbos'],
    { en: 'Another caffeine-free South African favourite.', af: 'Nog ’n kafeïenvrye Suid-Afrikaanse gunsteling.' }, 'nhsFood'),
  i('coffee', 'drinks', 'care', '☕', { en: 'Coffee', af: 'Koffie' }, ['coffee', 'koffie', 'cappuccino', 'latte', 'americano', 'espresso', 'nescafe', 'ricoffy', 'frisco'],
    { en: 'Up to 200 mg caffeine a day is fine. A mug of instant ≈ 100 mg; filter or coffee-shop coffee is often stronger.', af: 'Tot 200 mg kafeïen per dag is reg. ’n Beker kitskoffie ≈ 100 mg; filter- of koffiewinkelkoffie is dikwels sterker.' },
    'nhsFood', { en: 'Use the caffeine counter below, or try decaf.', af: 'Gebruik die kafeïenteller hieronder, of probeer kafeïenvry.' }),
  i('decaf', 'drinks', 'ok', '☕', { en: 'Decaf coffee', af: 'Kafeïenvrye koffie' }, ['decaf', 'decaffeinated', 'kafeienvry'],
    { en: 'Contains only a tiny amount of caffeine. Enjoy.', af: 'Bevat net ’n klein bietjie kafeïen. Geniet dit.' }, 'nhsFood'),
  i('tea', 'drinks', 'care', '🫖', { en: 'Black & green tea', af: 'Swart & groen tee' }, ['tea', 'tee', 'five roses', 'joko', 'glen', 'green tea', 'groen tee', 'chai', 'earl grey'],
    { en: 'A cup of tea ≈ 75 mg caffeine. It counts towards the 200 mg daily limit.', af: '’n Koppie tee ≈ 75 mg kafeïen. Dit tel by die daaglikse limiet van 200 mg.' },
    'nhsFood', { en: 'Rooibos tastes great with milk too.', af: 'Rooibos is ook lekker met melk.' }),
  i('herbal', 'drinks', 'ok', '🌼', { en: 'Peppermint & chamomile tea', af: 'Peperment- & kamilletee' }, ['peppermint', 'chamomile', 'kamille', 'peperment', 'herbal tea', 'kruietee', 'fruit tea'],
    { en: 'Fine in moderation — the NHS suggests no more than 4 cups of herbal tea a day.', af: 'Reg met matigheid — die NHS stel nie meer as 4 koppies kruietee per dag voor nie.' }, 'nhsFood'),
  i('liquorice', 'drinks', 'avoid', '🚫', { en: 'Liquorice root tea', af: 'Soethoutwortel-tee' }, ['liquorice', 'licorice', 'soethout', 'liquorice root'],
    { en: 'Liquorice root tea should be avoided in pregnancy.', af: 'Soethoutwortel-tee moet tydens swangerskap vermy word.' }, 'nhsFood'),
  i('raspberry', 'drinks', 'care', '🍃', { en: 'Raspberry leaf tea', af: 'Framboosblaartee' }, ['raspberry leaf', 'framboos', 'pregnancy tea'],
    { en: 'Often promoted for late pregnancy, but evidence is limited. Don’t start it now without asking your midwife.', af: 'Word dikwels vir laat swangerskap aanbeveel, maar daar is min bewyse. Moenie nou begin sonder om jou vroedvrou te vra nie.' }, 'nhsKeepingWell'),
  i('cola', 'drinks', 'care', '🥤', { en: 'Coke & cola drinks', af: 'Coke & koeldrank' }, ['coke', 'cola', 'pepsi', 'coca-cola', 'koeldrank', 'soda', 'fizzy'],
    { en: 'A can ≈ 40 mg caffeine, plus lots of sugar.', af: '’n Blikkie ≈ 40 mg kafeïen, plus baie suiker.' },
    'nhsFood', { en: 'Sparkling water with lemon, or caffeine-free cola.', af: 'Bruiswater met suurlemoen, of kafeïenvrye cola.' }),
  i('energy', 'drinks', 'care', '⚡', { en: 'Energy drinks', af: 'Energiedrankies' }, ['red bull', 'monster', 'energy drink', 'dragon', 'switch', 'reboost', 'play energy'],
    { en: '250 ml ≈ 80 mg caffeine, so a 500 ml can ≈ 160 mg — most of your daily limit, plus lots of sugar.', af: '250 ml ≈ 80 mg kafeïen, so ’n 500 ml-blikkie ≈ 160 mg — amper jou hele daaglikse limiet, plus baie suiker.' },
    'nhsFood', { en: 'Best to skip — try a short walk or a nap for energy.', af: 'Beter om te los — probeer ’n kort stappie of ’n slapie vir energie.' }),
  i('alcohol', 'drinks', 'avoid', '🍷', { en: 'Alcohol (wine, beer, cider, gin)', af: 'Alkohol (wyn, bier, cider, jenewer)' }, ['alcohol', 'wine', 'wyn', 'beer', 'bier', 'cider', 'gin', 'brandy', 'klippies', 'savanna', 'champagne', 'bubbly'],
    { en: 'There is no known safe amount of alcohol in pregnancy. It can cause lifelong harm (FASD) — and South Africa has some of the world’s highest FASD rates.', af: 'Daar is geen bekende veilige hoeveelheid alkohol tydens swangerskap nie. Dit kan lewenslange skade veroorsaak (FAS) — en Suid-Afrika het van die hoogste FAS-syfers ter wêreld.' },
    'nhsAlcohol', { en: 'Alcohol-free bubbly, a virgin mojito, or Grapetiser in a wine glass.', af: 'Alkoholvrye vonkelwyn, ’n alkoholvrye mojito, of Grapetiser in ’n wynglas.' }),
  i('kombucha', 'drinks', 'care', '🫙', { en: 'Kombucha', af: 'Kombucha' }, ['kombucha', 'fermented tea'],
    { en: 'Usually unpasteurised and can contain a little alcohol and caffeine. Many midwives suggest skipping it.', af: 'Gewoonlik ongepasteuriseer en kan ’n bietjie alkohol en kafeïen bevat. Baie vroedvroue stel voor om dit te los.' },
    'nhsKeepingWell', { en: 'Sparkling water with fresh fruit or ginger.', af: 'Bruiswater met vars vrugte of gemmer.' }),
  i('juice', 'drinks', 'ok', '🧃', { en: 'Fruit juice & smoothies', af: 'Vrugtesap & smoothies' }, ['juice', 'sap', 'smoothie', 'liqui fruit', 'ceres'],
    { en: 'Fine if pasteurised (shop-bought). Keep to a small glass a day because of the sugar.', af: 'Reg as dit gepasteuriseer is (winkel). Hou by ’n klein glasie per dag weens die suiker.' }, 'nhsFood'),
  i('hotchoc', 'drinks', 'ok', '🍫', { en: 'Hot chocolate & chocolate', af: 'Warmsjokolade & sjokolade' }, ['hot chocolate', 'milo', 'sjokolade', 'chocolate', 'dark chocolate'],
    { en: 'Contains a little caffeine (50 g dark chocolate < 25 mg). Fine as a treat.', af: 'Bevat ’n bietjie kafeïen (50 g donker sjokolade < 25 mg). Reg as ’n bederf.' }, 'nhsFood'),
  i('water', 'drinks', 'ok', '💧', { en: 'Tap water', af: 'Kraanwater' }, ['water', 'tap water', 'kraanwater'],
    { en: 'Treated municipal tap water is fine. Aim for 6–8 glasses of fluid a day.', af: 'Behandelde munisipale kraanwater is reg. Mik vir 6–8 glase vloeistof per dag.' }, 'nhsKeepingWell'),

  /* ---------------- Pharmacy ---------------- */
  i('paracetamol', 'pharmacy', 'ok', '💊', { en: 'Paracetamol (Panado)', af: 'Parasetamol (Panado)' }, ['panado', 'paracetamol', 'parasetamol', 'tylenol', 'calpol', 'painkiller', 'headache', 'hoofpyn', 'fever', 'koors'],
    { en: 'The usual first choice for pain or fever in pregnancy. Use the lowest dose for the shortest time.', af: 'Gewoonlik die eerste keuse vir pyn of koors tydens swangerskap. Gebruik die laagste dosis vir die kortste tyd.' },
    'nhsMeds', { en: 'If you need it for more than a few days, see your doctor.', af: 'As jy dit langer as ’n paar dae nodig het, gaan sien jou dokter.' }),
  i('ibuprofen', 'pharmacy', 'avoid', '🚫', { en: 'Ibuprofen & anti-inflammatories', af: 'Ibuprofen & anti-inflammatoriese middels' }, ['ibuprofen', 'nurofen', 'advil', 'brufen', 'voltaren', 'diclofenac', 'cataflam', 'naproxen', 'nsaid', 'mefenamic', 'ponstan'],
    { en: 'NSAIDs aren’t recommended in pregnancy unless a doctor prescribes them.', af: 'NSAIDs word nie tydens swangerskap aanbeveel nie, tensy ’n dokter dit voorskryf.' },
    'nhsMeds', { en: 'Paracetamol is usually the safer choice — ask your pharmacist.', af: 'Parasetamol is gewoonlik die veiliger keuse — vra jou apteker.' }),
  i('codeine', 'pharmacy', 'avoid', '🚫', { en: 'Combination painkillers (Myprodol, Adco-Dol, Mybulen)', af: 'Kombinasie-pynpille (Myprodol, Adco-Dol, Mybulen)' }, ['myprodol', 'adco-dol', 'mybulen', 'syndol', 'betapyn', 'codeine', 'kodeien', 'stilpane', 'grandpa', 'compral'],
    { en: 'Many South African over-the-counter painkillers combine codeine, ibuprofen, aspirin or caffeine. Don’t use them unless your doctor says so.', af: 'Baie Suid-Afrikaanse pynpille oor die toonbank kombineer kodeïen, ibuprofen, aspirien of kafeïen. Moenie dit gebruik tensy jou dokter so sê nie.' },
    'bumps', { en: 'Read the label and ask your pharmacist for a plain paracetamol option.', af: 'Lees die etiket en vra jou apteker vir gewone parasetamol.' }),
  i('aspirin', 'pharmacy', 'care', '💊', { en: 'Aspirin', af: 'Aspirien' }, ['aspirin', 'aspirien', 'disprin', 'ecotrin', 'myoprin'],
    { en: 'Don’t take aspirin for pain. Some women are prescribed low-dose aspirin to prevent pre-eclampsia — only if your doctor or midwife advises it.', af: 'Moenie aspirien vir pyn neem nie. Sommige vroue kry lae-dosis aspirien om pre-eklampsie te voorkom — slegs as jou dokter of vroedvrou dit aanbeveel.' }, 'nhsMeds'),
  i('antacid', 'pharmacy', 'ok', '💊', { en: 'Antacids (Gaviscon, Rennie)', af: 'Teensuurmiddels (Gaviscon, Rennie)' }, ['gaviscon', 'rennie', 'antacid', 'heartburn', 'sooibrand', 'indigestion', 'eno', 'teensuur'],
    { en: 'Generally fine for heartburn as directed. Take them at a different time from iron tablets.', af: 'Oor die algemeen reg vir sooibrand soos voorgeskryf. Neem dit op ’n ander tyd as ystertablette.' },
    'nhsHeartburn', { en: 'Smaller meals and not eating late at night also help.', af: 'Kleiner maaltye en om nie laat in die aand te eet nie, help ook.' }),
  i('folic', 'pharmacy', 'ok', '🌿', { en: 'Folic acid', af: 'Foliensuur' }, ['folic acid', 'foliensuur', 'folate', 'pregnancy vitamins', 'prenatal'],
    { en: 'Recommended daily in the first 12 weeks to help prevent neural tube defects. Your clinic may give a specific dose.', af: 'Word daagliks in die eerste 12 weke aanbeveel om neuraalbuisdefekte te help voorkom. Jou kliniek kan ’n spesifieke dosis gee.' }, 'nhsVitamins'),
  i('vitamina', 'pharmacy', 'avoid', '🚫', { en: 'Vitamin A & fish liver oil supplements', af: 'Vitamien A- & vislewerolie-aanvullings' }, ['vitamin a', 'retinol supplement', 'cod liver oil', 'fish liver oil', 'vislewerolie', 'multivitamin'],
    { en: 'Too much vitamin A (retinol) can harm a baby. Check that any multivitamin is made for pregnancy.', af: 'Te veel vitamien A (retinol) kan ’n baba skaad. Maak seker enige multivitamien is vir swangerskap gemaak.' },
    'nhsVitamins', { en: 'A pregnancy-specific vitamin, or omega-3 fish oil (not liver oil).', af: '’n Swangerskap-spesifieke vitamien, of omega-3-visolie (nie lewerolie nie).' }),
  i('roaccutane', 'pharmacy', 'avoid', '⛔', { en: 'Acne pills (Roaccutane / isotretinoin)', af: 'Aknee-pille (Roaccutane / isotretinoïen)' }, ['roaccutane', 'isotretinoin', 'oratane', 'acne pills', 'aknee'],
    { en: 'Oral retinoids can cause serious birth defects. If you’re taking them, stop and contact your doctor today.', af: 'Orale retinoïede kan ernstige geboortedefekte veroorsaak. As jy dit neem, hou op en kontak vandag jou dokter.' }, 'bumps'),
  i('antihistamine', 'pharmacy', 'care', '🤧', { en: 'Hay fever tablets (antihistamines)', af: 'Hooikoorspille (antihistamiene)' }, ['antihistamine', 'allergex', 'clarityne', 'loratadine', 'cetirizine', 'zyrtec', 'telfast', 'hay fever', 'hooikoors', 'allergy'],
    { en: 'Some antihistamines are considered OK in pregnancy, others less so. Ask your pharmacist which one suits you.', af: 'Sommige antihistamiene word as veilig beskou, ander minder. Vra jou apteker watter een by jou pas.' },
    'bumps', { en: 'A saline nasal rinse is a gentle first step.', af: '’n Soutwater-neusspoeling is ’n sagte eerste stap.' }),
  i('coldflu', 'pharmacy', 'avoid', '🤒', { en: 'Cold & flu combos with decongestants', af: 'Verkoue- & griepmiddels met neusontstoppers' }, ['corenza c', 'med-lemon', 'sinutab', 'demazin', 'pseudoephedrine', 'phenylephrine', 'flu', 'griep', 'cold', 'verkoue', 'cough mixture', 'hoesstroop'],
    { en: 'Many cold remedies combine several medicines, including decongestants that aren’t advised in pregnancy, especially early on.', af: 'Baie verkouemiddels kombineer verskeie medisyne, insluitend neusontstoppers wat nie tydens swangerskap aanbeveel word nie, veral vroeg.' },
    'nhsMeds', { en: 'Rest, fluids, steam, saline spray, honey-and-lemon and paracetamol.', af: 'Rus, vloeistof, stoom, soutwatersproei, heuning-en-suurlemoen en parasetamol.' }),
  i('saline', 'pharmacy', 'ok', '👃', { en: 'Saline nose spray', af: 'Soutwater-neussproei' }, ['saline', 'sterimar', 'neussproei', 'nose spray', 'blocked nose', 'toe neus'],
    { en: 'A safe, drug-free way to clear a blocked nose — common in pregnancy.', af: '’n Veilige, medisynevrye manier om ’n toe neus oop te maak — algemeen tydens swangerskap.' }, 'nhsMeds'),
  i('nausea', 'pharmacy', 'care', '🤢', { en: 'Anti-nausea medicine', af: 'Medisyne teen naarheid' }, ['valoid', 'cyclizine', 'diclectin', 'doxylamine', 'nausea tablets', 'stemetil', 'ondansetron', 'naarheid', 'vomiting', 'braak'],
    { en: 'Effective, pregnancy-safe options exist, but they need a doctor. If you can’t keep fluids down for 24 hours, get help — it may be hyperemesis.', af: 'Daar is doeltreffende, swangerskapveilige opsies, maar ’n dokter moet dit voorskryf. As jy vir 24 uur geen vloeistof kan inhou nie, kry hulp — dit kan hiperemesis wees.' }, 'nhsSickness'),
  i('herbalremedy', 'pharmacy', 'avoid', '🌿', { en: 'Herbal & traditional remedies', af: 'Kruie- & tradisionele middels' }, ['herbal', 'kruie', 'buchu', 'boegoe', 'wilde als', 'sutherlandia', 'kankerbos', 'muthi', 'traditional medicine', 'essential oils', 'homeopathic'],
    { en: '“Natural” doesn’t mean safe — most herbal and traditional remedies have never been tested in pregnancy.', af: '“Natuurlik” beteken nie veilig nie — die meeste kruie- en tradisionele middels is nog nooit tydens swangerskap getoets nie.' },
    'nhsMeds', { en: 'Show the bottle to your pharmacist before using anything.', af: 'Wys die bottel aan jou apteker voordat jy enigiets gebruik.' }),
  i('thrush', 'pharmacy', 'care', '💊', { en: 'Thrush treatment', af: 'Sproei-behandeling' }, ['thrush', 'sproei', 'canesten', 'clotrimazole', 'fluconazole', 'diflucan', 'yeast infection'],
    { en: 'Thrush is common in pregnancy. Vaginal creams/pessaries (clotrimazole) are usually used; oral fluconazole tablets aren’t recommended. Get it checked first.', af: 'Sproei is algemeen tydens swangerskap. Vaginale rome/pessarieë (klotrimasool) word gewoonlik gebruik; orale flukonasool-tablette word nie aanbeveel nie. Laat dit eers nagaan.' }, 'nhsMeds'),
  i('iron', 'pharmacy', 'ok', '🩸', { en: 'Iron tablets', af: 'Ystertablette' }, ['iron', 'yster', 'ferrous', 'ferimed', 'chela-fer', 'anaemia', 'bloedarmoede'],
    { en: 'Take as your clinic prescribes. Vitamin C helps absorption; tea and antacids reduce it.', af: 'Neem soos jou kliniek voorskryf. Vitamien C help met opname; tee en teensuurmiddels verminder dit.' }, 'nhsVitamins'),

  /* ---------------- Skin & lifestyle ---------------- */
  i('retinol', 'lifestyle', 'avoid', '🧴', { en: 'Retinol & retinoid creams', af: 'Retinol- & retinoïedrome' }, ['retinol', 'retinoid', 'retin-a', 'tretinoin', 'adapalene', 'differin', 'anti-aging cream', 'night cream'],
    { en: 'Retinoid skin products are best avoided in pregnancy as a precaution.', af: 'Retinoïed-velprodukte word as voorsorg tydens swangerskap vermy.' },
    'bumps', { en: 'Try niacinamide, vitamin C serum or azelaic acid instead.', af: 'Probeer eerder niasienamied, vitamien C-serum of aselaïensuur.' }),
  i('sunscreen', 'lifestyle', 'ok', '🧴', { en: 'Sunscreen', af: 'Sonskerm' }, ['sunscreen', 'sonskerm', 'spf', 'melasma', 'pigmentation'],
    { en: 'Yes please! Pregnancy hormones make skin prone to dark patches (melasma) under the Highveld sun.', af: 'Ja asseblief! Swangerskapshormone maak die vel geneig tot donker kolle (melasma) onder die Hoëveldse son.' }, 'nhsKeepingWell'),
  i('hairdye', 'lifestyle', 'care', '💇‍♀️', { en: 'Hair dye', af: 'Haarkleursel' }, ['hair dye', 'haarkleur', 'highlights', 'colour', 'balayage', 'keratin', 'brazilian'],
    { en: 'Research suggests it’s unlikely to be harmful, but many women wait until after 12 weeks. Use a ventilated salon. Avoid formaldehyde keratin treatments.', af: 'Navorsing dui daarop dat dit waarskynlik nie skadelik is nie, maar baie vroue wag tot ná 12 weke. Gebruik ’n goed geventileerde salon. Vermy keratienbehandelings met formaldehied.' },
    'nhsKeepingWell', { en: 'Highlights touch less scalp than a full colour.', af: 'Strepe raak minder kopvel as ’n volle kleur.' }),
  i('nails', 'lifestyle', 'ok', '💅', { en: 'Manicures & gel nails', af: 'Manikure & jelnaels' }, ['nails', 'naels', 'gel', 'acrylic', 'manicure', 'pedicure'],
    { en: 'Fine — just choose a well-ventilated salon if the smell bothers you.', af: 'Reg — kies net ’n goed geventileerde salon as die reuk jou pla.' }, 'nhsKeepingWell'),
  i('hottub', 'lifestyle', 'avoid', '♨️', { en: 'Hot tubs, saunas & steam rooms', af: 'Warmbaddens, sauna & stoomkamers' }, ['hot tub', 'jacuzzi', 'sauna', 'steam room', 'stoomkamer', 'warmbad', 'spa'],
    { en: 'Overheating, especially in early pregnancy, may raise the risk to baby — and can make you faint.', af: 'Oorverhitting, veral vroeg in swangerskap, kan die risiko vir baba verhoog — en kan jou laat flou word.' },
    'nhsKeepingWell', { en: 'A warm (not hot) bath or a swim instead.', af: '’n Lekker warm (nie baie warm nie) bad of ’n swem eerder.' }),
  i('exercise', 'lifestyle', 'ok', '🚶‍♀️', { en: 'Walking, swimming & yoga', af: 'Stap, swem & joga' }, ['exercise', 'oefening', 'walk', 'stap', 'swim', 'swem', 'yoga', 'pilates', 'gym', 'parkrun', 'running', 'hardloop'],
    { en: 'Aim for 150 minutes of moderate activity a week. If you were already active, you can usually carry on.', af: 'Mik vir 150 minute matige oefening per week. As jy reeds aktief was, kan jy gewoonlik aangaan.' },
    'nhsExercise', { en: 'A parkrun walk is a perfect Saturday plan.', af: '’n Parkrun-stap is ’n perfekte Saterdagplan.' }),
  i('contact', 'lifestyle', 'avoid', '🏉', { en: 'Contact sports & horse riding', af: 'Kontaksport & perdry' }, ['rugby', 'horse riding', 'perdry', 'netball', 'hockey', 'boxing', 'skiing', 'mountain biking', 'contact sport', 'scuba', 'diving'],
    { en: 'Avoid activities with a risk of falls or blows to the tummy. Scuba diving is also advised against.', af: 'Vermy aktiwiteite met ’n risiko van val of houe teen die maag. Skubaduik word ook afgeraai.' }, 'nhsExercise'),
  i('flying', 'lifestyle', 'ok', '✈️', { en: 'Flying', af: 'Vlieg' }, ['flying', 'vlieg', 'plane', 'vliegtuig', 'flight', 'holiday', 'vakansie'],
    { en: 'Fine in a healthy pregnancy. Drink water, walk the aisle and wear flight socks on long flights. Airlines restrict flying late in pregnancy.', af: 'Reg in ’n gesonde swangerskap. Drink water, stap in die paadjie en dra vlugsokkies op lang vlugte. Lugrederye beperk vlieg laat in swangerskap.' }, 'nhsTravel'),
  i('malaria', 'lifestyle', 'avoid', '🦟', { en: 'Trips to malaria areas (Kruger, Lowveld, Mozambique)', af: 'Reise na malaria-gebiede (Kruger, Laeveld, Mosambiek)' }, ['malaria', 'kruger', 'lowveld', 'laeveld', 'mozambique', 'mosambiek', 'limpopo', 'mosquito', 'muskiet', 'safari'],
    { en: 'Malaria is more dangerous in pregnancy, and some anti-malaria pills aren’t suitable. Avoid malaria areas if you can — talk to your doctor before booking.', af: 'Malaria is gevaarliker tydens swangerskap, en sommige anti-malariapille is nie geskik nie. Vermy malaria-gebiede as jy kan — praat met jou dokter voordat jy bespreek.' },
    'whoMalaria', { en: 'Malaria-free reserves like Pilanesberg or Madikwe.', af: 'Malariavrye reservate soos Pilanesberg of Madikwe.' }),
  i('catlitter', 'lifestyle', 'care', '🐈', { en: 'Cleaning the cat litter', af: 'Kat se sandbak skoonmaak' }, ['cat', 'kat', 'litter', 'sandbak', 'toxoplasmosis', 'toksoplasmose', 'pets', 'troeteldiere'],
    { en: 'Cat poo can carry toxoplasmosis. Cuddling your cat is fine.', af: 'Katmis kan toksoplasmose dra. Om jou kat te druk, is reg.' },
    'nhsToxo', { en: 'Let someone else do it, or wear gloves and wash your hands well.', af: 'Laat iemand anders dit doen, of dra handskoene en was jou hande goed.' }),
  i('gardening', 'lifestyle', 'care', '🌻', { en: 'Gardening', af: 'Tuinmaak' }, ['gardening', 'tuin', 'tuinmaak', 'soil', 'grond', 'compost'],
    { en: 'Soil can contain toxoplasmosis from cat poo.', af: 'Grond kan toksoplasmose van katmis bevat.' },
    'nhsToxo', { en: 'Wear gloves and wash your hands afterwards — then enjoy!', af: 'Dra handskoene en was jou hande daarna — geniet dit dan!' }),
  i('sex', 'lifestyle', 'ok', '💛', { en: 'Sex', af: 'Seks' }, ['sex', 'seks', 'intimacy', 'intimiteit'],
    { en: 'Safe in a normal pregnancy and it won’t hurt the baby. Your midwife will tell you if there’s a reason to avoid it (e.g. bleeding or placenta praevia).', af: 'Veilig in ’n normale swangerskap en dit sal nie die baba seermaak nie. Jou vroedvrou sal sê as daar ’n rede is om dit te vermy (bv. bloeding of plasenta previa).' }, 'nhsKeepingWell'),
  i('smoking', 'lifestyle', 'avoid', '🚭', { en: 'Smoking, vaping & hookah', af: 'Rook, vape & hubbly' }, ['smoking', 'rook', 'cigarettes', 'vape', 'vaping', 'hubbly', 'hookah', 'second-hand smoke', 'dagga', 'cannabis', 'weed'],
    { en: 'Smoking and second-hand smoke raise the risk of miscarriage, prematurity and low birth weight. Cannabis isn’t safe either.', af: 'Rook en tweedehandse rook verhoog die risiko van miskraam, vroeggeboorte en lae geboortegewig. Dagga is ook nie veilig nie.' },
    'nhsSmoking', { en: 'Ask your clinic about free support to quit — and keep the house smoke-free.', af: 'Vra jou kliniek oor gratis hulp om op te hou — en hou die huis rookvry.' }),
  i('seatbelt', 'lifestyle', 'ok', '🚗', { en: 'Seatbelt & driving', af: 'Veiligheidsgordel & bestuur' }, ['seatbelt', 'gordel', 'driving', 'bestuur', 'car', 'motor'],
    { en: 'Always wear it: lap strap below the bump across your hips, diagonal strap between your breasts.', af: 'Dra dit altyd: skootband onder die maag oor jou heupe, skuinsband tussen jou borste.' }, 'nhsTravel'),
  i('dentist', 'lifestyle', 'ok', '🦷', { en: 'Dentist & dental X-rays', af: 'Tandarts & tand-X-strale' }, ['dentist', 'tandarts', 'x-ray', 'x-straal', 'teeth', 'tande', 'bleeding gums'],
    { en: 'Check-ups are important — gums often bleed in pregnancy. Tell your dentist you’re pregnant; they can postpone X-rays or use shielding.', af: 'Ondersoeke is belangrik — tandvleis bloei dikwels tydens swangerskap. Sê vir jou tandarts jy is swanger; hulle kan X-strale uitstel of beskerming gebruik.' }, 'nhsKeepingWell'),
  i('whitening', 'lifestyle', 'care', '😁', { en: 'Teeth whitening', af: 'Tande bleik' }, ['whitening', 'bleach teeth', 'bleik'],
    { en: 'There isn’t enough safety data, so it’s usually postponed until after pregnancy.', af: 'Daar is nie genoeg veiligheidsdata nie, so dit word gewoonlik tot ná swangerskap uitgestel.' }, 'nhsKeepingWell'),
  i('painting', 'lifestyle', 'care', '🎨', { en: 'Painting the nursery', af: 'Die babakamer verf' }, ['paint', 'verf', 'nursery', 'babakamer', 'fumes', 'dampe', 'diy'],
    { en: 'Modern water-based paints are low risk, but avoid solvent paints and stripping old paint (possible lead).', af: 'Moderne waterbasis-verf hou min risiko in, maar vermy oplosmiddelverf en die afskraap van ou verf (moontlik lood).' },
    'nhsKeepingWell', { en: 'Let your partner paint while you pick the colours. Keep windows open.', af: 'Laat jou maat verf terwyl jy die kleure kies. Hou die vensters oop.' }),
  i('bath', 'lifestyle', 'ok', '🛁', { en: 'Warm baths', af: 'Warm baddens' }, ['bath', 'bad', 'bubble bath', 'epsom'],
    { en: 'A warm bath is relaxing and safe. Just keep it comfortably warm, not hot.', af: '’n Warm bad is ontspannend en veilig. Hou dit net lekker warm, nie baie warm nie.' }, 'nhsKeepingWell'),
  i('massage', 'lifestyle', 'ok', '💆‍♀️', { en: 'Massage', af: 'Masserings' }, ['massage', 'massering', 'spa day', 'aromatherapy'],
    { en: 'Fine with a therapist trained in pregnancy massage. Tell them you’re pregnant; some essential oils are best avoided.', af: 'Reg met ’n terapeut wat in swangerskapmassering opgelei is. Sê vir hulle jy is swanger; sommige essensiële olies word beter vermy.' }, 'nhsKeepingWell'),
  i('cleaning', 'lifestyle', 'ok', '🧽', { en: 'Household cleaning', af: 'Huis skoonmaak' }, ['cleaning', 'skoonmaak', 'bleach', 'jik', 'handy andy', 'domestos', 'oven cleaner'],
    { en: 'Normal cleaning is fine. Open windows, wear gloves and never mix bleach with other products.', af: 'Gewone skoonmaak is reg. Maak vensters oop, dra handskoene en meng nooit bleikmiddel met ander produkte nie.' }, 'nhsKeepingWell'),
];

/* ---------------- Caffeine ---------------- */

export const CAFFEINE_LIMIT_MG = 200;

export interface CaffeineDrink {
  id: string;
  mg: number;
  emoji: string;
  /** Value varies a lot by brand/brew. */
  approx?: boolean;
  name: L10n;
}

/** NHS reference values (foods to avoid in pregnancy). */
export const CAFFEINE_DRINKS: CaffeineDrink[] = [
  { id: 'instant', mg: 100, emoji: '☕', name: { en: 'Mug of instant coffee', af: 'Beker kitskoffie' } },
  { id: 'filter', mg: 140, emoji: '☕', approx: true, name: { en: 'Filter / coffee-shop coffee', af: 'Filter- / koffiewinkelkoffie' } },
  { id: 'tea', mg: 75, emoji: '🫖', name: { en: 'Cup of black or green tea', af: 'Koppie swart of groen tee' } },
  { id: 'cola', mg: 40, emoji: '🥤', name: { en: 'Can of cola', af: 'Blikkie cola' } },
  { id: 'energy', mg: 80, emoji: '⚡', name: { en: 'Energy drink (250 ml)', af: 'Energiedrankie (250 ml)' } },
  { id: 'dark', mg: 25, emoji: '🍫', name: { en: 'Dark chocolate (50 g)', af: 'Donker sjokolade (50 g)' } },
  { id: 'milk', mg: 10, emoji: '🍫', name: { en: 'Milk chocolate (50 g)', af: 'Melksjokolade (50 g)' } },
  { id: 'rooibos', mg: 0, emoji: '🍵', name: { en: 'Rooibos or honeybush', af: 'Rooibos of heuningbos' } },
];

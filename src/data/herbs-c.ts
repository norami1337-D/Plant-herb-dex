import type { Herb } from "./types";

/** Dex entries 021–030: Horehound through Plantain. */
export const HERBS_C: Herb[] = [
  {
    id: "horehound",
    dexNumber: 21,
    commonName: "White Horehound",
    latinName: "Marrubium vulgare",
    planet: "mercury",
    ailments: [
      "cough",
      "bronchitis",
      "hoarseness",
      "wheezing",
      "phlegm",
      "loss of voice"
    ],
    properties: ["expectorant", "bitter", "opening", "pectoral", "loosening"],
    description:
      "A hoary, woolly herb of dry waysides, its crinkled grey-green leaves frosted with white down, with dense whorls of small white flowers clasping the square stems. Bitter as its name sounds, it is the cough-herb of the old dispensaries.",
    uses: [
      "Foremost remedy for tough coughs, wheezing, and hoarseness",
      "Loosens stubborn phlegm from the chest",
      "Horehound candy and syrup for winter throats",
      "A bitter to rouse the stomach and liver",
      "Anciently given for consumption and 'those that are short-winded'"
    ],
    remedies: [
      "A decoction of the dried herb with the seed, or the juice with honey, 'is a singular help to those that are short-winded, have a cough, or are grown into a consumption.'",
      "Horehound candy: the strong decoction boiled with sugar to a hard drop — carried in pockets all winter for tickling throats.",
      "Syrup of horehound with honey 'purgeth tough phlegm from the chest' — a spoonful at need.",
      "The juice with wine and honey dropped into the ears was used to ease their pain."
    ],
    history:
      "One of the five bitter herbs of the Passover table by some reckonings, horehound has been a chest medicine since Egyptian priests called it 'seed of Horus.' Culpeper gave it to Mercury, governor of the lungs and windpipes, and it held its place in official pharmacopoeias into the twentieth century — horehound drops still soothe singers and preachers today.",
    warnings: [
      "Avoid during pregnancy — traditionally used to move the womb",
      "Large doses can upset the stomach and heart rhythm",
      "May affect blood sugar — caution with diabetic medication"
    ],
    relatedHerbs: ["hyssop", "mullein", "thyme"]
  },
  {
    id: "hyssop",
    dexNumber: 22,
    commonName: "Hyssop",
    latinName: "Hyssopus officinalis",
    planet: "jupiter",
    ailments: [
      "cough",
      "colds",
      "bruises",
      "sore throat",
      "chest congestion",
      "poor appetite"
    ],
    properties: ["expectorant", "aromatic", "cleansing", "warming", "purifying"],
    description:
      "A neat, semi-woody little bush of sunny gardens, with narrow dark leaves and one-sided spikes of intense gentian-blue flowers that bees adore. Sharply aromatic — camphor and mint and something of the church about it — it is the purging herb of Scripture.",
    uses: [
      "Warming tea for coughs, colds, and tightness of the chest",
      "Gargle with figs for sore and swollen throats",
      "The bruised herb takes the blackness from bruises and black eyes",
      "Steam of the decoction for ringing and wind in the ears",
      "Strewn and burned anciently to purify sick-rooms and temples"
    ],
    remedies: [
      "Hyssop boiled with honey and rue, drunk, 'helpeth those that are troubled with coughs, shortness of breath, wheezing, and rheumatic distillations upon the lungs.'",
      "A decoction with figs, used as a gargle, easeth the quinsy and swellings of the throat.",
      "The green herb bruised, with a little sugar, applied speedily heals cuts and 'taketh away the black and blue spots and marks that come by strokes, bruises, or falls.'",
      "The hot vapour of the decoction, taken by a funnel into the ears, easeth their inflammations and singing."
    ],
    history:
      "'Purge me with hyssop, and I shall be clean' — the psalmist's herb, its bunches used to sprinkle lustral water, though scholars doubt the biblical plant was ours. Culpeper set it under Jupiter in Cancer and would have no garden without it. Monastery physic-gardens ranked it with sage and rue among the indispensables, and its oil once scented liqueurs of the cloister like Chartreuse.",
    warnings: [
      "The essential oil can trigger seizures — never take hyssop oil internally",
      "Avoid entirely in epilepsy and during pregnancy",
      "Keep to weak teas for short periods; strong or prolonged use is unwise"
    ],
    relatedHerbs: ["horehound", "sage", "thyme"]
  },
  {
    id: "lavender",
    dexNumber: 23,
    commonName: "Lavender",
    latinName: "Lavandula angustifolia",
    planet: "mercury",
    ailments: [
      "anxiety",
      "insomnia",
      "headache",
      "faintness",
      "nervous tension",
      "burns",
      "low spirits"
    ],
    properties: ["calming", "aromatic", "nervine", "healing", "cephalic"],
    description:
      "Grey-leaved and silver-stemmed, crowned with slender wands of violet-blue flowers whose fragrance is the very memory of summer linen and old gardens. Its name is from lavare, to wash — for Rome bathed in it, and England has slept on it ever since.",
    uses: [
      "Quiets a racing mind; brings sleep to the weary and worried",
      "Eases griefs and pains of the head 'proceeding of a cold cause'",
      "Smelling-salts herb for faintings and giddiness",
      "A drop of oil for burns, stings, and small wounds",
      "Strewn among linens against moth and melancholy alike"
    ],
    remedies: [
      "A decoction of the flowers with horehound, fennel, and asparagus root 'helpeth the falling-sickness and the giddiness or turning of the brain.'",
      "Two spoonfuls of the distilled water of the flowers 'helpeth them that have lost their voice, as also the tremblings and passions of the heart, and faintings and swoonings.'",
      "Flowers sewn into a small pillow, laid beneath the sleeper's own — the enduring cure for restless nights.",
      "Oil of spike, saith Culpeper, is 'of a fierce and piercing quality, and ought to be carefully used, a very few drops being sufficient' for cold griefs of the sinews."
    ],
    history:
      "Romans paid dearly for lavender to scent their baths; Queen Elizabeth demanded lavender conserve at her table, and glovers perfumed their wares with it against plague. Culpeper gave this herb to Mercury, ruler of the brain and nerves, and it 'carries the standard' among cephalic herbs. Modern trials of lavender oil for anxiety have returned the old herb to the pharmacy shelf.",
    warnings: [
      "Essential oil is for external use or licensed capsules only — never drink raw oil",
      "May deepen the effect of sedative medicines",
      "Can rarely irritate sensitive skin; patch-test first"
    ],
    relatedHerbs: ["chamomile", "lemon-balm", "rosemary"]
  },
  {
    id: "lemon-balm",
    dexNumber: 24,
    commonName: "Lemon Balm",
    latinName: "Melissa officinalis",
    planet: "jupiter",
    ailments: [
      "melancholy",
      "anxiety",
      "insomnia",
      "indigestion",
      "cold sores",
      "palpitations",
      "restlessness"
    ],
    properties: ["cordial", "calming", "carminative", "antiviral", "gladdening"],
    description:
      "A bushy green herb of cottage gardens whose nettle-shaped leaves, brushed in passing, breathe out clean lemon sweetness. Bees dote on it — Melissa is Greek for the honey-bee — and beekeepers rubbed hives with it to call the swarm home.",
    uses: [
      "The gladdening herb: lifts melancholy and calms anxious hearts",
      "Gentle bedtime tea for adults and children",
      "Settles nervous stomachs and windy indigestion",
      "Modern cream of melissa for cold sores",
      "Cooling in fevers; pleasant in weakness after sickness"
    ],
    remedies: [
      "Culpeper, quoting Serapio: it 'causeth the mind and heart to become merry... and driveth away all troublesome cares and thoughts out of the mind, arising from melancholy or black choler.'",
      "An essence of balm in Canary wine — the famous Carmelite water — taken morning and evening 'to renew youth, strengthen the brain, and relieve languishing nature.'",
      "The herb bruised and boiled in wine, applied, 'draweth out splinters and easeth the pains of the gout.'",
      "A strong infusion, drunk warm, provokes gentle sweat in colds and mild fevers."
    ],
    history:
      "Paracelsus called balm the 'elixir of life,' and the London Dispensary held that balm in Canary wine, taken daily, would renew youth. Carmelite nuns distilled their celebrated Eau de Mélisse from 1611. Culpeper set it under Jupiter in Cancer and found it 'so well known to be an inhabitant almost in every garden' that description was needless. Modern trials support it for anxiety, sleep, and — remarkably — cold sores.",
    warnings: [
      "May increase the effect of sedatives and thyroid medication",
      "Those with underactive thyroid should use it in moderation",
      "Generally among the gentlest of herbs — a good children's tea in weak infusion"
    ],
    relatedHerbs: ["borage", "chamomile", "lavender"]
  },
  {
    id: "marigold",
    dexNumber: 25,
    commonName: "Marigold",
    latinName: "Calendula officinalis",
    planet: "sun",
    ailments: [
      "wounds",
      "burns",
      "rashes",
      "sore skin",
      "measles",
      "chapped hands",
      "ulcers"
    ],
    properties: ["vulnerary", "anti-inflammatory", "cordial", "drawing", "sunny"],
    description:
      "The pot marigold of every old garden: sticky pale-green leaves and broad, blazing flowers of orange and gold that open with the sun and close at his setting, faithful as a clock. The petals hold the healing — a salve-chest in a flower.",
    uses: [
      "The great skin-healer: salves for cuts, grazes, burns, and rashes",
      "Comforts inflamed, chapped, and broken skin",
      "Petal tea to bring out measles and comfort the heart",
      "Washes for slow ulcers and sore eyes",
      "Petals in broths and possets as a cordial against low spirits"
    ],
    remedies: [
      "A plaster of the fresh flowers with hog's grease, turpentine, and rosin was applied to the breast 'to strengthen and succour the heart infinitely in fevers.'",
      "The juice of the herb 'taken away the redness and inflammation of the eyes, being dropped into them.'",
      "Petals steeped in oil, thickened with beeswax — the calendula salve still made today for every household hurt.",
      "A tea of the dried petals given warm in eruptive fevers 'to drive out the measles' gently through the skin."
    ],
    history:
      "Calendula, from the Roman calends, for it flowers at the head of every month; 'marigold' is Mary's gold, laid at the Virgin's shrines. Culpeper called it 'an herb of the Sun, and under Leo,' whose flowers 'strengthen the heart exceedingly.' Battlefield dressings of calendula served from the American Civil War to the Great War, and the pharmacy tube of calendula cream keeps the old sun-flower in service still.",
    warnings: [
      "Avoid internal use in pregnancy",
      "Allergy possible in those sensitive to the daisy family",
      "For deep or infected wounds seek medical care — salves are for minor hurts"
    ],
    relatedHerbs: ["chamomile", "plantain", "st-johns-wort"]
  },
  {
    id: "marshmallow",
    dexNumber: 26,
    commonName: "Marshmallow",
    latinName: "Althaea officinalis",
    planet: "venus",
    ailments: [
      "sore throat",
      "dry cough",
      "heartburn",
      "cystitis",
      "chapped skin",
      "inflamed gut"
    ],
    properties: ["demulcent", "emollient", "soothing", "moistening", "softening"],
    description:
      "A tall, velvet-leaved mallow of salt marshes and damp ditches, downy-grey all over, with soft pink five-petalled flowers. Its long white root is filled with a healing mucilage — slippery, sweet, and gentle — the original of the confection that stole its name.",
    uses: [
      "Coats and calms sore throats and dry, tickling coughs",
      "Soothes heartburn and an inflamed, griping gut",
      "Eases the scalding of cystitis and gravel",
      "Poultices to soften boils and draw splinters",
      "Root once given to teething babes to gnaw"
    ],
    remedies: [
      "The root boiled in water or wine 'helpeth excoriations in the bowels, the hot gripings of the belly, and easeth the pains of the stone.'",
      "Cold infusion of the root — steeped overnight in cool water — preserves the mucilage whole: the modern herbalist's best throat and stomach soother.",
      "The leaves bruised with a little honey drew out 'thorns and prickles in the flesh,' and softened hard imposthumes.",
      "Syrup of marshmallow, thick and sweet, taken by spoonfuls for hoarseness and dry night coughs — ancestor of the sweet at the campfire."
    ],
    history:
      "Althaea is Greek 'to heal,' and the mallows have been food-medicine since antiquity — Horace dined on them, and the pith-and-honey paste of the root, whipped by nineteenth-century French confectioners into pâte de guimauve, became the marshmallow of the fairground. Culpeper set the mallows under Venus, the gentle planet, and used the root 'in all hot and sharp diseases' — the very definition of a demulcent, then and now.",
    warnings: [
      "Its mucilage can slow the absorption of other medicines — take them an hour apart",
      "May affect blood sugar readings in diabetics",
      "One of the safest of all herbs otherwise; suitable for most ages in food-like doses"
    ],
    relatedHerbs: ["comfrey", "chickweed", "mullein"]
  },
  {
    id: "mugwort",
    dexNumber: 27,
    commonName: "Mugwort",
    latinName: "Artemisia vulgaris",
    planet: "venus",
    ailments: [
      "irregular courses",
      "sore feet",
      "poor digestion",
      "restless dreams",
      "hysterics",
      "worms"
    ],
    properties: ["emmenagogue", "bitter", "visionary", "warming", "protective"],
    description:
      "A tall roadside artemisia, dark green above and silver-felted beneath, its leaves flashing pale in the wind, with dusty spires of small reddish flowers. Herb of Artemis and of travellers — the wayfarer tucked it in his shoe, the dreamer beneath her pillow.",
    uses: [
      "The women's herb: regulates and eases the monthly courses",
      "Foot-baths for weary, aching travellers' feet",
      "A bitter aid to slow digestion of rich food",
      "Under the pillow to summon vivid, remembered dreams",
      "Burned as moxa in Eastern practice to warm cold points of the body"
    ],
    remedies: [
      "Mugwort boiled and drunk, or used in baths wherein women sit, 'draweth down the courses' and easeth their obstructions — Culpeper's chief use under Venus.",
      "The tops with agrimony, boiled, and the place bathed while warm, 'taketh away the pains of the sinews and the cramp.'",
      "The juice made up with myrrh and applied 'draweth down the birth and after-birth' — midwives' physic of the old school.",
      "Fresh leaves rubbed on the skin, or laid in the shoes, against faintness and the weariness of long walking."
    ],
    history:
      "First of the nine sacred herbs of the Anglo-Saxon Lacnunga — 'eldest of worts' — mugwort girdled St John the Baptist in legend and crowned midsummer fires across Europe. Named for Artemis, guardian of women, it flavoured ale before hops (the 'mug' in mugwort, some say). Culpeper assigned it to Venus and kept it to women's remedies; in China its cousin burns as moxa upon a billion needles still.",
    warnings: [
      "Never use in pregnancy — it stimulates the womb",
      "Allergic reactions common in those sensitive to ragweed pollen",
      "Avoid large or prolonged doses; the artemisias contain thujone",
      "May interact with anticoagulant medication"
    ],
    relatedHerbs: ["wormwood", "feverfew", "yarrow"]
  },
  {
    id: "mullein",
    dexNumber: 28,
    commonName: "Great Mullein",
    latinName: "Verbascum thapsus",
    planet: "saturn",
    ailments: [
      "cough",
      "earache",
      "hoarseness",
      "piles",
      "chest complaints",
      "glandular swellings"
    ],
    properties: ["pectoral", "demulcent", "anodyne", "softening", "steadfast"],
    description:
      "A great woolly sentinel of dry banks: a rosette of thick flannel leaves, grey and soft as a donkey's ear, sending up in its second year a tall candle-straight spike crowded with yellow flowers. Dipped in tallow, that spike lit funerals and festivals as the 'hag's taper.'",
    uses: [
      "Leaf tea (well strained) for coughs, hoarseness, and tight chests",
      "Mullein flower oil, dropped warm, the classic earache remedy",
      "Poultices of the leaves for piles, swellings, and glandular lumps",
      "Smoked or steamed of old for asthma and stubborn coughs",
      "Flannel leaves as nature's own compress and comfort"
    ],
    remedies: [
      "A decoction of the leaves in milk, strained well of its hairs and drunk warm, was the country cure for coughs and 'the old rotten cough of the lungs.'",
      "Flowers steeped in olive oil in the sun for three weeks yield the golden ear-oil, dropped warm for earache (never into a perforated ear).",
      "Culpeper: the leaves boiled in water and applied 'to any member that hath been out of joint, and newly set again, taketh away all swelling and pain thereof.'",
      "The seed and leaves boiled in wine, applied, 'draweth forth speedily thorns or splinters gotten into the flesh.'"
    ],
    history:
      "Ulysses, says legend, carried moly — by some accounts mullein — against Circe's enchantments, and across Europe the tall stalks were dipped in suet to burn as torches at burials, earning Saturn's mark of graveyards and endurance; Culpeper duly filed this patient, woolly herb under that old cold planet. American settlers carried it west for chest complaints, and the Choctaw and Cherokee adopted the newcomer's leaves within a generation.",
    warnings: [
      "Always strain leaf teas through fine cloth — the tiny hairs irritate the throat",
      "Seeds are toxic (traditionally used to stun fish) — use only leaf and flower",
      "Never drop oil into an ear that may have a burst drum; see a doctor for children's earache"
    ],
    relatedHerbs: ["horehound", "marshmallow", "comfrey"]
  },
  {
    id: "nettle",
    dexNumber: 29,
    commonName: "Stinging Nettle",
    latinName: "Urtica dioica",
    planet: "mars",
    ailments: [
      "anaemia",
      "allergies",
      "gout",
      "aching joints",
      "poor circulation",
      "hair loss",
      "spring fatigue"
    ],
    properties: ["nourishing", "diuretic", "astringent", "iron-rich", "rousing"],
    description:
      "The armed guardian of every hedge-bottom: dark toothed leaves bristling with glassy stinging hairs, each a tiny syringe of fire. Yet beneath the weapons lies one of the most nourishing plants in the world — iron and minerals in a green coat of mail.",
    uses: [
      "Springtime pottage and tea to build the blood and rouse the sluggish",
      "Modern use for hay fever and allergic sneezing",
      "Old 'urtication' — flogging with nettles — to fire up cold, aching joints",
      "Strengthens hair and scalp; the old nettle hair-rinse",
      "Seed for the exhausted; root in modern prostate medicine",
      "Juice or leaf to staunch bleeding of nose and wounds"
    ],
    remedies: [
      "Nettle tops boiled in spring pottage 'consume the phlegmatic superfluities in the body of man, that the coldness and moistness of winter hath left behind.'",
      "The juice of the leaves, or the decoction of the root in wine, 'provoketh urine and expelleth the gravel and stone.'",
      "The seed drunk in wine was given 'against the stinging of venomous creatures, the biting of mad dogs,' and to rouse those benumbed with cold.",
      "Roman soldiers, shivering in Britain, whipped their limbs with nettles to heat them — a fierce remedy for cold sinews Culpeper's age still used for palsied members."
    ],
    history:
      "So martial a plant could belong to none but Mars: 'You know Mars is hot and dry,' writes Culpeper, 'and you know as well that winter is cold and moist; then you may know as well the reason why nettle-tops eaten in the spring consume the phlegmatic superfluities' — logic, he'd say, plain as a pikestaff. Armies wove nettle cloth into the Great War; the sting itself, science shows, injects histamine — while the cooked leaf helps against allergy: Mars' little joke.",
    warnings: [
      "The fresh sting is real — harvest gloved; cooking or drying disarms it entirely",
      "May interact with blood thinners, blood pressure, and diabetic medication",
      "Avoid medicinal doses in pregnancy (cooked culinary greens are fine)",
      "Old leaves past flowering develop gritty particles — pick young tops only"
    ],
    relatedHerbs: ["cleavers", "burdock", "dandelion"]
  },
  {
    id: "plantain",
    dexNumber: 30,
    commonName: "Plantain",
    latinName: "Plantago major",
    planet: "venus",
    ailments: [
      "cuts",
      "stings",
      "bites",
      "bleeding",
      "sore mouth",
      "ulcers",
      "diarrhoea"
    ],
    properties: ["vulnerary", "astringent", "drawing", "cooling", "faithful"],
    description:
      "The broad-leaved 'waybread' that grows in every trodden path: a rosette of ribbed oval leaves hugging the ground, sending up slender rat-tail spikes of seed. It thrives where it is stepped on — and heals the wounds of those who step.",
    uses: [
      "The first-aid leaf: chewed and clapped on stings, bites, and cuts",
      "Staunches bleeding of fresh wounds",
      "Draws splinters, thorns, and the venom of stings",
      "Gargles and mouthwashes for sore mouths and throats",
      "Binding remedy for fluxes and loosenesses of the belly",
      "Cousin psyllium's seed-husks are the modern fibre remedy"
    ],
    remedies: [
      "The juice of plantain 'clarified and drunk for divers days together' stayeth all manner of fluxes, 'and helps spitting of blood.'",
      "A leaf bruised (or frankly chewed) and bound upon a wasp-sting, bite, or graze — the oldest field dressing in the world, still the best beside the path.",
      "The clarified juice or distilled water dropped into the eyes cools their inflammation; into the ears, easeth their pain.",
      "An ointment of plantain, comfrey, and marigold in wax and oil remains the classic 'green salve' for every household scrape."
    ],
    history:
      "'Waybread,' second of the nine sacred herbs of the Saxons — 'over thee carts creaked, over thee queens rode' — plantain followed the European boot so faithfully that Native Americans named it 'white man's footprint.' Culpeper placed it under Venus and reckoned the juice 'singular good.' Chaucer's and Shakespeare's characters alike reach for a plantain leaf for a broken shin: the common cure of the common way.",
    warnings: [
      "Wash leaves gathered by roadsides; better, pick from clean ground",
      "Rare allergy in sensitive individuals",
      "Its gentle astringency aside, persistent bleeding or infected wounds need a doctor, not a leaf"
    ],
    relatedHerbs: ["yarrow", "chickweed", "marigold"]
  }
];

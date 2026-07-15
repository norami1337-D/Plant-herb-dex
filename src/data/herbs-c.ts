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
      "Anciently given for consumption and shortness of breath"
    ],
    remedies: [
      "Cough syrup: the fresh juice or a strong decoction blended with honey, taken by the spoonful to loosen tough phlegm — the oldest chest medicine in the European book.",
      "Horehound candy: the strong decoction boiled with sugar to a hard drop, carried in pockets all winter for tickling throats — still sold today.",
      "Wheezing decoction: the dried herb simmered with its seed was the traditional course for the short-winded and those with stubborn, rattling coughs.",
      "A bitter tonic: small cold doses before meals rouse a sluggish stomach and liver."
    ],
    history:
      "One of the five bitter herbs of the Passover table by some reckonings, horehound has been a chest medicine since Egyptian priests called it 'seed of Horus.' The astrological herbalists gave it to Mercury, governor of the lungs and windpipes, and it held its place in official pharmacopoeias into the twentieth century — horehound drops still soothe singers and preachers today.",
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
      "Steam of the decoction for ringing and congestion of the ears",
      "Strewn and burned anciently to purify sick-rooms and temples"
    ],
    remedies: [
      "Chest tea: hyssop simmered with honey — the traditional course for coughs, wheezing, and rheumy chests; a few rue leaves went into the old recipe.",
      "Fig gargle: a decoction of hyssop with figs, used warm as a gargle for quinsy and swollen, angry throats.",
      "Bruise poultice: the fresh green herb bruised with a little sugar and bound on promptly takes the black and blue from knocks and falls.",
      "Ear steam: the warm vapour of the decoction, funnelled gently to the ear, was the old ease for singing and inflammation."
    ],
    history:
      "'Purge me with hyssop, and I shall be clean' — the psalmist's herb, its bunches used to sprinkle lustral water, though scholars doubt the biblical plant was ours. The astrologers set it under Jupiter in Cancer, and no monastery physic-garden was without it, ranked with sage and rue among the indispensables; its oil once scented cloister liqueurs like Chartreuse.",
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
      "Eases headaches that come of cold and tension",
      "Smelling-herb for faintness and giddiness",
      "A drop of oil for burns, stings, and small wounds",
      "Strewn among linens against moth and melancholy alike"
    ],
    remedies: [
      "Sleep pillow: dried flowers sewn into a small sachet beneath the pillow — the enduring cure for restless nights, now echoed by clinical trials of lavender for anxiety.",
      "Flower water: a spoonful or two of distilled lavender water was the traditional revival for faintness, trembling, and 'passions of the heart.'",
      "Headache tea: a weak infusion of the flowers, drunk warm, for tension headaches and a heavy, anxious head.",
      "Sparing oil: the essential oil is fierce and piercing — the old advice stands: a very few drops suffice, rubbed on temples or cold, stiff joints, never swallowed."
    ],
    history:
      "Romans paid dearly for lavender to scent their baths; Queen Elizabeth demanded lavender conserve at her table, and glovers perfumed their wares with it against plague. The astrological tradition gave the herb to Mercury, ruler of the brain and nerves, where it 'carries the standard' among the head-herbs. Modern trials of lavender oil for anxiety have returned the old flower to the pharmacy shelf.",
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
      "The merry-heart tea: a fresh-leaf infusion, drunk warm — the old Arabic physicians wrote that balm makes the heart merry and drives troublesome cares from the mind, and the modern trial data on anxiety agrees.",
      "Carmelite water: balm steeped in spirit with lemon peel and spice — the celebrated cordial taken morning and evening 'to renew youth and strengthen the brain.'",
      "Cold-sore cream: standardised melissa extract applied at the first tingle — one of the plant's best-proven modern uses.",
      "Sweating infusion: a strong hot tea provokes a gentle sweat in colds and mild fevers."
    ],
    history:
      "Paracelsus called balm the 'elixir of life,' and the old London dispensatories held that balm taken daily in wine would renew youth. Carmelite nuns distilled their celebrated Eau de Mélisse from 1611. The astrologers set it under Jupiter in Cancer — a herb so common in gardens they thought description needless. Modern trials support it for anxiety, sleep, and — remarkably — cold sores.",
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
      "Petal tea traditionally given to bring out measles gently",
      "Washes for slow ulcers and sore skin",
      "Petals in broths and possets as a cordial against low spirits"
    ],
    remedies: [
      "Calendula salve: petals steeped in warm oil for a week, strained, and thickened with beeswax — the household ointment for every scrape, chap, and rash, made the same way for centuries.",
      "Measles tea: a warm infusion of the dried petals was the traditional drink in eruptive fevers, to bring the rash out gently through the skin.",
      "Heart plaster: the old herbals record fresh flowers worked into a warming plaster laid on the breast 'to strengthen the heart in fevers' — a cordial office long retired.",
      "Skin wash: a strong petal infusion, cooled, for bathing slow sores and inflamed skin."
    ],
    history:
      "Calendula, from the Roman calends, for it flowers at the head of every month; 'marigold' is Mary's gold, laid at the Virgin's shrines. The astrological herbals give it to the Sun in Leo and credit the flowers with strengthening the heart. Battlefield dressings of calendula served from the American Civil War to the Great War, and the pharmacy tube of calendula cream keeps the old sun-flower in service still.",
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
      "Cold infusion: the chopped root steeped overnight in cool water preserves the mucilage whole — the modern herbalist's best soother for raw throats, heartburn, and an inflamed gut.",
      "Marshmallow syrup: thick and sweet, taken by spoonfuls for hoarseness and dry night coughs — the honest ancestor of the campfire sweet.",
      "Drawing poultice: leaves or root bruised with a little honey to soften boils and coax out thorns and splinters.",
      "Bladder ease: a cool root infusion for the scalding and griping of cystitis and gravel."
    ],
    history:
      "Althaea is Greek 'to heal,' and the mallows have been food-medicine since antiquity — Horace dined on them, and the pith-and-honey paste of the root, whipped by nineteenth-century French confectioners into pâte de guimauve, became the marshmallow of the fairground. The old astrologers set the mallows under Venus, the gentle planet, and used the root in all hot and sharp diseases — the very definition of a demulcent, then and now.",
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
      "nervous tension",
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
      "Women's bath and tea: warm sitz-baths of the herb, or a mild infusion, were the traditional course for delayed and painful periods — its chief office in the old gynaecology.",
      "Traveller's leaves: fresh leaves rubbed on the limbs or laid in the shoes against footsore weariness on long walks.",
      "Cramp bath: the flowering tops boiled and the aching part bathed while warm eases cramps and knotted sinews.",
      "Dream pillow: a sprig beneath the pillow for vivid, remembered dreams — mugwort's oldest piece of magic."
    ],
    history:
      "First of the nine sacred herbs of the Anglo-Saxon Lacnunga — 'eldest of worts' — mugwort girdled St John the Baptist in legend and crowned midsummer fires across Europe. Named for Artemis, guardian of women, it flavoured ale before hops (the 'mug' in mugwort, some say). The astrologers assigned it to Venus and kept it chiefly to women's remedies; in China its cousin burns as moxa upon a billion needles still.",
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
      "Cough milk: the leaves simmered in milk, strained carefully of their fine hairs, and drunk warm — the old country cure for deep, rattling coughs.",
      "Ear oil: the golden flowers steeped in olive oil in the sun for three weeks; a drop, warmed, for simple earache (never into a possibly perforated ear).",
      "Joint compress: leaves boiled soft and bound over sprains and newly set joints to take down swelling and pain.",
      "Drawing poultice: seed and leaf boiled in wine were the traditional dressing for coaxing out thorns and splinters."
    ],
    history:
      "Ulysses, says legend, carried moly — by some accounts mullein — against Circe's enchantments, and across Europe the tall stalks were dipped in suet to burn as torches at burials, earning the graveyard mark of old Saturn in the astrologers' books — the planet of endurance and slow, patient things. American settlers carried it west for chest complaints, and the Choctaw and Cherokee adopted the newcomer's leaves within a generation.",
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
      "Spring pottage: young nettle tops cooked into soup or eaten as greens — the classic spring cure for burning off winter's cold, phlegmatic sluggishness and rebuilding the blood.",
      "Gravel decoction: root or leaf simmered and drunk was the traditional course for moving urine, gravel, and stone.",
      "Nettle seed: a pinch of the ripe seed was given to rouse the exhausted and those benumbed with cold.",
      "Urtication: Roman soldiers shivering in Britain whipped their limbs with nettles to heat them — a fierce old remedy for cold, stiff joints that persisted into recent centuries."
    ],
    history:
      "So martial a plant could belong to none but Mars, reasoned the astrologers: Mars is hot and dry, winter cold and moist — therefore nettle-tops eaten in spring consume the phlegmatic leavings of winter. Logic, they'd say, plain as a pikestaff. Armies wove nettle cloth into the Great War; the sting itself, science shows, injects histamine — while the cooked leaf helps against allergy: the war-planet's little joke.",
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
      "Binding remedy for loose bowels",
      "Cousin psyllium's seed-husks are the modern fibre remedy"
    ],
    remedies: [
      "The field dressing: a leaf bruised (or frankly chewed) and bound upon a wasp-sting, bite, or graze — the oldest first aid in the world, still the best beside the path.",
      "Binding juice: the clarified juice drunk for some days together was the traditional course for staying fluxes and bleeding — an office now served by gentler means.",
      "Green salve: plantain simmered with comfrey and marigold in oil and beeswax remains the classic household ointment for every scrape.",
      "Mouth rinse: a strong, cooled infusion for sore mouths, spongy gums, and raw throats."
    ],
    history:
      "'Waybread,' second of the nine sacred herbs of the Saxons — 'over thee carts creaked, over thee queens rode' — plantain followed the European boot so faithfully that Native Americans named it 'white man's footprint.' The old herbals class it under Venus, the healer of Mars' rough work. Chaucer's and Shakespeare's characters alike reach for a plantain leaf for a broken shin: the common cure of the common way.",
    warnings: [
      "Wash leaves gathered by roadsides; better, pick from clean ground",
      "Rare allergy in sensitive individuals",
      "Its gentle astringency aside, persistent bleeding or infected wounds need a doctor, not a leaf"
    ],
    relatedHerbs: ["yarrow", "chickweed", "marigold"]
  }
];

import type { Herb } from "./types";

/** Dex entries 001–010: Angelica through Comfrey. */
export const HERBS_A: Herb[] = [
  {
    id: "angelica",
    dexNumber: 1,
    commonName: "Angelica",
    latinName: "Angelica archangelica",
    planet: "sun",
    ailments: [
      "colds",
      "coughs",
      "indigestion",
      "poor circulation",
      "pleurisy",
      "flatulence",
      "fatigue"
    ],
    properties: ["warming", "carminative", "expectorant", "diaphoretic", "aromatic"],
    description:
      "A stately herb rising to the height of a man, with hollow fluted stems, broad divided leaves, and great globes of greenish-white flowers like bursts of starlight. The whole plant breathes a warm, musky sweetness, and its thick aromatic root was treasured above all its parts.",
    uses: [
      "Warming remedy for colds, chills, and cold afflictions of the chest",
      "Settles the stomach, expels wind, and eases griping pains of the belly",
      "Encourages perspiration to help break fevers",
      "Chewed or taken in cordials as a traditional guard against infection",
      "Strengthens a weary body and lifts a heavy spirit"
    ],
    remedies: [
      "Warming chest tea: simmer a teaspoon of the dried root gently in water for ten minutes; taken hot, this was the standby for tight, cold chests and lingering coughs.",
      "Candied stalks: the young stems crystallised in sugar were once held in the mouth as a protection in plague years — and survive today as a confectioner's decoration.",
      "For chills and wind: a small dose of the powdered root in warm liquid raises a gentle sweat and eases cold, cramping digestion.",
      "Aromatic bitter: a few drops of root tincture in water before meals to rouse a sluggish, windy stomach."
    ],
    history:
      "Legend holds that an angel revealed this herb in a dream as a remedy against the plague — hence its heavenly name, the 'root of the Holy Ghost.' The astrological herbalists of the seventeenth century set it under the Sun in Leo and advised gathering it when that sign was strong; it ranked among the most trusted protective herbs of the plague years, carried, chewed, and burned in sickrooms across Europe.",
    warnings: [
      "Contains furanocoumarins which can cause photosensitivity — avoid strong sun exposure after taking large amounts",
      "Not recommended during pregnancy",
      "May interact with blood-thinning medication (anticoagulants)",
      "Do not confuse with water hemlock, a deadly lookalike of the wild plant"
    ],
    relatedHerbs: ["fennel", "dill", "hyssop"]
  },
  {
    id: "basil",
    dexNumber: 2,
    commonName: "Basil",
    latinName: "Ocimum basilicum",
    planet: "mars",
    ailments: [
      "insect stings",
      "headache",
      "melancholy",
      "poor digestion",
      "wind",
      "low milk supply"
    ],
    properties: ["aromatic", "carminative", "uplifting", "drawing", "warming"],
    description:
      "A tender, fragrant herb with soft bright-green leaves that bruise sweetly between the fingers, and small whorls of white or purplish flowers. Though beloved of cooks, the old herbalists quarrelled fiercely over whether it was friend or foe.",
    uses: [
      "Applied to draw the venom of stings from bees, wasps, and hornets",
      "Eases wind and comforts a cold stomach",
      "Cheers the heart and lifts low spirits",
      "Traditionally used to clear the head and ease headache",
      "Taken by nursing mothers to encourage the flow of milk"
    ],
    remedies: [
      "Sting poultice: bruise fresh leaves and lay them directly on bee and wasp stings — the classic field remedy for drawing the venom.",
      "Digestive tea: a light infusion of fresh leaves, drunk warm after meals, dispels wind and settles a cold, griping stomach.",
      "Skin compress: the juice blended with barley flour and a little vinegar was the traditional dressing for inflammations and bites.",
      "For low spirits: the seed was once taken in wine against melancholy; a fragrant cup of basil-leaf tea serves the same cheering office today."
    ],
    history:
      "Basil is the herb that set every ancient authority quarrelling — some forbade it inwardly while others praised it without reserve. The astrological tradition assigned it to Mars under Scorpio, reasoning darkly that it 'draws poison to it' as like calls to like — which is exactly why it was trusted on stings. In the Mediterranean world it was both a funeral herb and a token of love, planted in pots on window-sills by hopeful sweethearts.",
    warnings: [
      "Culinary use is safe; concentrated basil oil should be avoided during pregnancy",
      "Essential oil contains estragole and should not be taken internally in quantity",
      "Large medicinal doses may slow blood clotting"
    ],
    relatedHerbs: ["thyme", "lavender", "rosemary"]
  },
  {
    id: "betony",
    dexNumber: 3,
    commonName: "Wood Betony",
    latinName: "Stachys officinalis",
    planet: "jupiter",
    ailments: [
      "headache",
      "anxiety",
      "nightmares",
      "indigestion",
      "wounds",
      "nervous tension"
    ],
    properties: ["nervine", "bitter tonic", "vulnerary", "grounding", "protective"],
    description:
      "A modest woodland herb with a rosette of scalloped, wrinkled leaves and slender spires of purple-red flowers. What it lacks in show it repays in reputation — for a thousand years no herb was more praised as a cure-all and a guardian against dark influences.",
    uses: [
      "Chief remedy for pains and heaviness of the head",
      "Calms frayed nerves, trembling, and troubled sleep",
      "A gentle bitter that strengthens weak digestion",
      "Cleanses and knits fresh wounds as a poultice",
      "Worn or strewn as a charm against nightmares and 'wicked spirits'"
    ],
    remedies: [
      "Head-easing tea: an infusion of the flowering tops for tension headaches — betony's oldest and most enduring office.",
      "Sweet conserve: the flowers preserved in sugar, taken morning and evening, were the traditional course for headache and restless sleep.",
      "Digestive bitter: a warm decoction of the herb settles sour belching and strengthens slow digestion.",
      "First aid: the fresh bruised herb bound to small cuts to stay the bleeding and speed healing."
    ],
    history:
      "Antonius Musa, physician to the Emperor Augustus, wrote an entire book upon betony, crediting it with curing forty-seven diseases. The Italians said 'sell your coat and buy betony.' The astrological herbalists placed it under Jupiter in Aries and held that it guarded both liver and body against epidemic disease — a herb, they insisted, that no household should be without.",
    warnings: [
      "Avoid during pregnancy — traditionally considered a uterine stimulant",
      "Large doses may cause digestive upset",
      "May enhance the effect of blood-pressure-lowering medication"
    ],
    relatedHerbs: ["vervain", "sage", "lemon-balm"]
  },
  {
    id: "borage",
    dexNumber: 4,
    commonName: "Borage",
    latinName: "Borago officinalis",
    planet: "jupiter",
    ailments: [
      "melancholy",
      "fever",
      "grief",
      "weak heart",
      "low spirits",
      "convalescence"
    ],
    properties: ["cordial", "cooling", "demulcent", "restorative", "gladdening"],
    description:
      "A bristly, generous plant crowned with drooping five-pointed flowers of the truest sky-blue, each with a heart of black stamens. The leaves taste of cucumber and the whole plant seems to carry summer's ease within it.",
    uses: [
      "The classic herb 'to make the heart merry' and drive away sorrow",
      "Cooling in hot fevers, easing thirst and restlessness",
      "Restores strength after long illness",
      "Flowers taken in cordials for faintness and a weak heart",
      "Soothes dry coughs and hot, inflamed conditions"
    ],
    remedies: [
      "Cordial flowers: candied or made into a conserve, the flowers were the traditional comfort for those weak after long sickness and heavy of heart.",
      "The cool tankard: leaves and flowers steeped in wine or a chilled summer cup — the original gladdening drink, said to drive away all sadness and dullness.",
      "Fever syrup: a syrup of the juice was given to cool hot fevers and quiet agitation.",
      "Eye wash: the distilled flower water served as a cooling wash for hot, tired eyes."
    ],
    history:
      "The Roman line 'Ego borago gaudia semper ago' — 'I, borage, always bring courage' — followed the plant through every mediaeval herbal. Crusaders' stirrup-cups were floated with its blue flowers. The old astrologers gave it to jovial Jupiter in Leo, ranking it among the great cordial flowers, prescribed wherever heart and spirits flagged.",
    warnings: [
      "Contains small amounts of pyrrolizidine alkaloids — avoid prolonged internal use of leaves",
      "Avoid during pregnancy and breastfeeding",
      "Not recommended for those with liver conditions",
      "Borage seed oil (PA-free) is the safer modern preparation"
    ],
    relatedHerbs: ["lemon-balm", "marigold", "comfrey"]
  },
  {
    id: "burdock",
    dexNumber: 5,
    commonName: "Burdock",
    latinName: "Arctium lappa",
    planet: "venus",
    ailments: [
      "skin eruptions",
      "boils",
      "eczema",
      "sciatica",
      "gout",
      "sluggish liver",
      "burns"
    ],
    properties: ["alterative", "depurative", "diuretic", "cleansing", "cooling"],
    description:
      "A great burly wayside plant with leaves like elephants' ears, wine-red stems, and thistle-purple flowers that ripen into the famous hooked burs which cling to every passing coat. Beneath it drives a long, patient taproot — the seat of its virtue.",
    uses: [
      "Foremost blood-cleansing herb for stubborn skin complaints",
      "Root decoction for boils, sores, and scaly eruptions",
      "Eases aching of the joints, sciatica, and gout",
      "Gently moves the kidneys and clears turbid water",
      "Cool leaves applied to burns, bruises, and hot swellings"
    ],
    remedies: [
      "Cleansing decoction: simmer a spoonful of the chopped root for twenty minutes; drunk daily, this remains the classic blood-cleansing brew for stubborn skin eruptions and boils.",
      "Burn dressing: the cool bruised leaves — classically bound on with egg white — were laid over burns and scalds to draw the heat.",
      "Sciatica course: the powdered seed taken in wine over many weeks was an old and patient cure for sciatic pain.",
      "Kidney flush: the juice of the leaves with honey was given to move the kidneys and ease bladder pain."
    ],
    history:
      "The astrological tradition set burdock under Venus, and old English practice included a curious rite: a burdock leaf laid on the crown of the head or the soles of the feet to draw the womb upward or down. Boys have thrown its burs since time out of mind; those same hooks, examined under a microscope in our own age, inspired the invention of the hook-and-loop fastener.",
    warnings: [
      "Avoid during pregnancy",
      "May lower blood sugar — caution with diabetic medication",
      "Those allergic to daisies, ragweed, or chrysanthemums may react",
      "Wild-harvested root can be confused with toxic belladonna root — source carefully"
    ],
    relatedHerbs: ["dandelion", "nettle", "cleavers"]
  },
  {
    id: "celandine",
    dexNumber: 6,
    commonName: "Greater Celandine",
    latinName: "Chelidonium majus",
    planet: "sun",
    ailments: [
      "warts",
      "poor eyesight",
      "jaundice",
      "ringworm",
      "corns",
      "gallbladder complaints"
    ],
    properties: ["cholagogue", "caustic", "purging", "sharp", "clearing"],
    description:
      "A brittle herb of hedgerows and old walls, with soft blue-green divided leaves and four-petalled golden flowers. Break any part and it bleeds a startling orange juice, acrid and staining — the signature by which the old physicians knew its power.",
    uses: [
      "The orange juice touched to warts, corns, and ringworm to wear them away",
      "Anciently famed for clearing films and dimness of the eyes",
      "Historically used to open obstructions of the liver and gall",
      "Ointment of the herb for scurfs and spreading sores",
      "A drop of juice for aching teeth (old practice, now avoided)"
    ],
    remedies: [
      "Wart treatment: the fresh orange latex dabbed precisely on warts and corns, repeated over days — the one folk use that persisted into modern times (the juice is caustic; keep it off healthy skin).",
      "The famous old eye remedy — the juice simmered with honey to clear 'films and cloudiness' — is recorded here for history only: the plant is far too harsh for any use near the eyes.",
      "Liver decoctions of the herb in wine were standard seventeenth-century practice for jaundice; modern knowledge of its toxicity has retired them.",
      "The chewed root for toothache is another historical use best left in the past."
    ],
    history:
      "Its name comes from chelidon, the swallow — for it flowers when the swallows arrive, and legend said mother swallows restored their nestlings' sight with its juice. The astrological herbalists reasoned that a Sun-herb in Leo, gathered when the Sun was strong, must strengthen the eyes, which the luminaries govern — and so celandine was, for centuries, the eye-cure of the poor. Modern medicine has since shown the plant is far too harsh for any such use.",
    warnings: [
      "TOXIC in quantity: internal use can cause serious liver damage — do not self-prescribe internally",
      "The raw juice is caustic and must never be applied near the eyes or mouth",
      "Strictly avoided in pregnancy and breastfeeding",
      "The historical eye remedies are dangerous and must not be attempted"
    ],
    relatedHerbs: ["dandelion", "eyebright", "burdock"]
  },
  {
    id: "chamomile",
    dexNumber: 7,
    commonName: "Chamomile",
    latinName: "Matricaria chamomilla",
    planet: "sun",
    ailments: [
      "insomnia",
      "colic",
      "anxiety",
      "indigestion",
      "teething",
      "sore eyes",
      "cramps"
    ],
    properties: ["calming", "carminative", "anti-inflammatory", "gentle", "soothing"],
    description:
      "A low, feathery herb starred with little white-rayed, golden-hearted flowers that nod on slender stems and release the scent of apples when trodden. The very picture of gentleness, yet the old physicians counted it among their most dependable allies.",
    uses: [
      "The great comforter — settles colic, wind, and a griping belly",
      "Brings quiet sleep to the restless and the overwrought",
      "Bathing herb for weary limbs and aches",
      "Warm compress for sore eyes, earache, and swellings",
      "Eases menstrual cramps and afterpains"
    ],
    remedies: [
      "The bedtime cup: a covered infusion of the flowers, drunk warm, for colic, wind, and sleepless nights — a preparation unchanged in two thousand years.",
      "Bath herb: a strong decoction of the flowers added to the bath was the ancient Egyptian remedy for fevers and aching limbs, and remains a fine soak for the weary.",
      "Chamomile oil: flowers steeped in olive oil, massaged into cramps, stitches, and hard aching muscles.",
      "Warm compress: cloths wrung out of the hot tea, laid over sore eyes, earache, or swollen jaws."
    ],
    history:
      "The Egyptians dedicated chamomile to the Sun for its power over fevers, an assignment the European astrologer-physicians kept, marvelling that so common and mild a plant should succeed where prouder medicines failed. Its Latin name Matricaria honours the womb and mothers; nurses have given it for infant colic across twenty centuries, and it remains the world's best-loved bedtime tea.",
    warnings: [
      "Those allergic to ragweed and the daisy family may react",
      "Very large doses may cause nausea",
      "May increase the effect of blood thinners and sedatives"
    ],
    relatedHerbs: ["lemon-balm", "lavender", "feverfew"]
  },
  {
    id: "chickweed",
    dexNumber: 8,
    commonName: "Chickweed",
    latinName: "Stellaria media",
    planet: "moon",
    ailments: [
      "itching",
      "eczema",
      "hot swellings",
      "sore eyes",
      "ulcers",
      "minor burns"
    ],
    properties: ["cooling", "demulcent", "emollient", "moistening", "gentle"],
    description:
      "A tender, sprawling little plant of gardens and damp field-edges, with juicy stems bearing a single secret line of hairs, and tiny white flowers like split stars — whence its name Stellaria. It stays green even under winter's frost.",
    uses: [
      "The classic cooling salve-herb for itching, rashes, and eczema",
      "Poultice for boils, hot swellings, and inflamed sores",
      "Cooling washes for irritated skin",
      "Soothes minor burns and scalds",
      "Eaten as a spring green to cool and lighten the blood"
    ],
    remedies: [
      "Soothing salve: the fresh herb simmered gently in oil or fat and strained — the classic ointment for itching, eczema, and cracked skin, still made by herbalists today.",
      "Cooling poultice: the bruised fresh herb bound over boils and hot, angry swellings to draw and calm them.",
      "Skin wash: a strong, cooled infusion sponged over rashes and irritated skin.",
      "Spring salad: the tender tops eaten fresh as a gentle, cooling spring tonic — food and physic in one."
    ],
    history:
      "So humble that most call it a weed, chickweed fed cage-birds and cottagers alike — its very name records the hens' fondness for it. The old astrologers set this soft, juicy herb under the dominion of the Moon, its coolness answering that watery planet, and used it wherever heat and sharp humours raged. It remains a staple of soothing skin salves to this day.",
    warnings: [
      "Very large amounts eaten raw may cause digestive upset due to saponins",
      "Rare allergic reactions in sensitive individuals",
      "Gather away from sprayed or polluted ground"
    ],
    relatedHerbs: ["cleavers", "marshmallow", "plantain"]
  },
  {
    id: "cleavers",
    dexNumber: 9,
    commonName: "Cleavers",
    latinName: "Galium aparine",
    planet: "moon",
    ailments: [
      "swollen glands",
      "skin eruptions",
      "urinary gravel",
      "ulcers",
      "spring sluggishness"
    ],
    properties: ["lymphatic", "diuretic", "alterative", "cooling", "cleansing"],
    description:
      "A scrambling, whispering plant that climbs through hedges by means of tiny hooked bristles, clinging to fur and clothing — the children's 'sticky-willy.' Whorls of narrow leaves ring its square stems like green ruffs, with minute white flowers at the joints.",
    uses: [
      "Spring tonic to cleanse the blood and lymph after winter",
      "Softens and moves swollen, congested glands",
      "Cooling drink for gravel and scalding urine",
      "Wash or poultice for ulcers, sores, and scaly eruptions",
      "The bruised herb to staunch bleeding wounds"
    ],
    remedies: [
      "Spring cleanse: the fresh herb steeped overnight in cold water and drunk through the day — the modern herbalist's first choice for a sluggish lymphatic system.",
      "The slimming pottage: a broth of cleavers taken each spring was traditionally reputed to keep one lean — the original diet soup.",
      "Gland ointment: the herb simmered in a base fat dissolves into a salve for swollen glands and knotted kernels of the throat.",
      "Urinary ease: a cooling infusion for gravel and hot, scalding urine."
    ],
    history:
      "Country folk strained milk through mats of cleavers, and its roasted seeds have served for coffee — it is cousin to that very plant. The old astrologers placed it under the Moon, prizing its gentle cleansing of the body's watery channels. Old herbals name it 'goosegrass,' for geese devour it greedily; herbalists still reach for it first when the lymph runs sluggish.",
    warnings: [
      "Its diuretic action may interact with water-tablets (diuretics)",
      "Caution with diabetes medication — may affect blood sugar",
      "The bristly herb can irritate sensitive skin when handled fresh"
    ],
    relatedHerbs: ["chickweed", "nettle", "burdock"]
  },
  {
    id: "comfrey",
    dexNumber: 10,
    commonName: "Comfrey",
    latinName: "Symphytum officinale",
    planet: "saturn",
    ailments: [
      "broken bones",
      "sprains",
      "bruises",
      "wounds",
      "back pain",
      "aching joints"
    ],
    properties: ["vulnerary", "knitting", "demulcent", "astringent", "restorative"],
    description:
      "A deep-rooted riverside herb with great rough leaves and arching sprays of bell-flowers in cream or dusky purple. Its black-skinned root, white and slimy within, gave it the old name 'knitbone' — for no plant was more trusted to mend what was broken.",
    uses: [
      "The sovereign poultice for fractures, sprains, and bruises",
      "Speeds the closing of cuts and stubborn ulcers",
      "Eases aching backs and painful joints",
      "Anciently drunk for internal injuries (a use now abandoned)",
      "Salves for dry, cracked, and damaged skin"
    ],
    remedies: [
      "Knitbone plaster: the fresh root grated to a paste and spread over a properly set fracture dries into a firm natural cast — the practice that earned the plant its name.",
      "Sprain and bruise poultice: bruised leaves or grated root bound over sprains, bruises, and aching joints for swift relief of pain and swelling.",
      "Healing salve: the root simmered in oil and thickened with beeswax for slow ulcers and cracked, damaged skin (external use only).",
      "The old internal wound-drinks — root boiled in water or wine for 'inward hurts' — are recorded for history; modern knowledge of the plant's alkaloids forbids them."
    ],
    history:
      "Symphytum is Greek 'to grow together,' and mediaeval surgeons carried comfrey as faithfully as their splints. The astrologers gave this heavy, deep-delving plant to Saturn, lord of bones and structure — fittingly, for its whole reputation was the knitting of broken things. So potent was that repute that root-baths were even sold to restore lost maidenhood. Modern science found allantoin in the root, which truly speeds cell repair — and pyrrolizidine alkaloids, which bar the old internal uses.",
    warnings: [
      "Contains pyrrolizidine alkaloids: do NOT take internally — risk of severe liver damage",
      "Use externally on unbroken skin only, and not for prolonged periods",
      "Never use during pregnancy or breastfeeding",
      "Do not apply to deep wounds — rapid surface healing can seal infection beneath"
    ],
    relatedHerbs: ["plantain", "yarrow", "marshmallow"]
  }
];

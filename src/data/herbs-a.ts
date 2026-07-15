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
      "Warming remedy for colds, chills, and all cold afflictions of the chest",
      "Settles the stomach, expels wind, and eases griping pains of the belly",
      "Encourages perspiration to break fevers",
      "Chewed or taken in cordials to resist infection in times of plague",
      "Strengthens a weary body and lifts a heavy spirit"
    ],
    remedies: [
      "A decoction of the root in wine, drunk warm, 'helpeth the pleurisy, as also all other diseases of the lungs and breast' — take two or three spoonfuls at need.",
      "The candied stalks or roots, held in the mouth in time of pestilence, were said to guard against corrupt and infectious airs.",
      "The dried root, powdered and taken in wine, provokes a gentle sweat and 'easeth all pains and torments coming of cold and wind.'",
      "Water distilled from the root, dropped into the eyes or ears, was used to help dimness of sight and deafness."
    ],
    history:
      "Legend holds that an angel revealed this herb in a dream as a remedy against the plague — hence its heavenly name, the 'root of the Holy Ghost.' Culpeper set it under the Sun in Leo, counselling that it be gathered when the Sun stood in that sign, and scorned physicians who dismissed astrology while the herb 'performs cures they cannot.' It was one of the most trusted plague-herbs of the seventeenth century.",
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
      "Applied to draw out the venom of stings from bees, wasps, and hornets",
      "Eases wind and comforts a cold stomach",
      "Cheers the heart and drives away melancholy vapours",
      "The juice, snuffed, was used to clear the head and ease headache",
      "Taken by nursing mothers to encourage the flow of milk"
    ],
    remedies: [
      "The bruised leaves, laid upon the stinging of wasps and hornets, 'speedily draw the poison to it' — a favourite field remedy.",
      "A light infusion of the leaves, drunk warm after meals, dispels wind and easeth the gnawing of a cold stomach.",
      "The juice mixed with fine flour of barley, oil of roses, and vinegar was applied to inflammations and the bites of venomous beasts.",
      "The seed, drunk in wine, was given against melancholy and 'the infirmities of the heart.'"
    ],
    history:
      "Culpeper called basil 'the herb which all authors are together by the ears about' — Galen and Dioscorides forbade it inwardly, while others praised it. He assigned it to Mars under Scorpio, noting darkly that it 'draws poison to it' as like calls to like. In the Mediterranean world it was both a funeral herb and a token of love, planted in pots on window-sills by hopeful sweethearts.",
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
      "Worn or strewn as a charm against 'wicked spirits' and fearful dreams"
    ],
    remedies: [
      "A conserve of the flowers with sugar, taken morning and evening, 'is good for the head-ache, and to procure rest.'",
      "The decoction in wine, drunk warm, easeth griefs of the stomach, helps digestion, and 'is a cure for them that are troubled with sour belchings.'",
      "The fresh bruised herb, bound to green wounds, stays bleeding and heals them speedily.",
      "The powdered dry herb, taken in broth, was given for dropsies, jaundice, and falling sickness."
    ],
    history:
      "Antonius Musa, physician to the Emperor Augustus, wrote an entire book upon betony, crediting it with curing forty-seven diseases. The Italians said 'sell your coat and buy betony.' Culpeper placed it under Jupiter in Aries and declared it 'preserves the liver and bodies of men from the danger of epidemical diseases' — a herb, he said, that no household should be without.",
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
      "Flowers taken in cordials for faintings and weakness of the heart",
      "Soothes dry coughs and hot, inflamed conditions"
    ],
    remedies: [
      "The flowers candied or made into a conserve 'comfort the heart, and are good for those that are weak with long sickness, and to expel pensiveness and melancholy.'",
      "The juice of the leaves in a syrup was given to cool hot agues and quiet frenzies.",
      "Leaves and flowers steeped in wine — the old 'cool tankard' — to 'make men and women glad and merry, driving away all sadness, dulness, and melancholy.'",
      "A distilled water of the flowers was dropped into hot, red eyes to cool them."
    ],
    history:
      "The Roman line 'Ego borago gaudia semper ago' — 'I, borage, always bring courage' — followed the plant through every mediaeval herbal. Crusaders' stirrup-cups were floated with its blue flowers. Culpeper placed it under 'that jovial planet' Jupiter in Leo, among the great cordial flowers with bugloss, and prescribed it wherever the heart and spirits flagged.",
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
      "Root decoction for boils, sores, and scurvy eruptions",
      "Eases aching of the joints, sciatica, and gout",
      "Gently moves the kidneys and clears turbid water",
      "Cool leaves applied to burns, bruises, and hot swellings"
    ],
    remedies: [
      "A decoction of the root in water, drunk daily, cleanseth the blood and 'helpeth those that are troubled with sores, and the itch.'",
      "The bruised leaves, applied with the white of an egg, 'is very good to be applied to any place that is burnt with fire.'",
      "The seed, beaten to powder and drunk in wine forty days together, 'wonderfully helpeth the sciatica.'",
      "The juice of the leaves given with honey provokes urine and remedies pain of the bladder."
    ],
    history:
      "Culpeper set burdock under Venus and recorded a curious rite: the leaf applied to the crown of a woman's head to draw the womb upward, or to the soles of the feet to draw it down — 'a proven remedy,' he insisted. Boys have thrown its burs since time out of mind; those same hooks, examined in our own age, inspired the invention of the hook-and-loop fastener.",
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
      "Opens obstructions of the liver and gall, against jaundice",
      "Ointment of the herb for scurfs and spreading sores",
      "A drop of juice for aching hollow teeth (old practice, now avoided)"
    ],
    remedies: [
      "The juice mixed with honey and boiled softly in a brazen vessel was the celebrated remedy 'to cleanse the eyes from films and cloudiness which darken the sight.'",
      "The herb boiled in wine with a few aniseeds, drunk, 'openeth obstructions of the liver and gall, helpeth the yellow jaundice.'",
      "The fresh juice, dabbed with care upon warts and tetters, consumes them by degrees.",
      "The root chewed was said to ease the toothache."
    ],
    history:
      "Its name comes from chelidon, the swallow — for it flowers when the swallows arrive, and legend said mother swallows restored their nestlings' sight with its juice. Culpeper claimed it 'one of the best cures for the eyes' under the Sun in Leo, adding tartly that the eyes being subject to the luminaries, a Sun-herb gathered when the Sun is strong must needs help them. Modern medicine confirms the plant is far too harsh for any such use.",
    warnings: [
      "TOXIC in quantity: internal use can cause serious liver damage — do not self-prescribe internally",
      "The raw juice is caustic and must never be applied near the eyes or mouth",
      "Strictly avoided in pregnancy and breastfeeding",
      "Historical eye remedies from Culpeper's era are dangerous and must not be attempted"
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
      "Bathing herb for weary limbs, aches, and agues",
      "Warm compress for sore eyes, earache, and swellings",
      "Eases women's cramps and the pains of travail"
    ],
    remedies: [
      "A decoction of the flowers, drunk warm, 'taketh away all pains and stitches in the side' and comforts the region of the belly wonderfully.",
      "The flowers boiled and the decoction used to bathe the body was the Egyptians' remedy for agues — Culpeper notes they 'dedicated this herb to the Sun' for that cause.",
      "Oil of chamomile, made by steeping the flowers in oil, anointed on cramps, aches, and hard swellings 'is much used against all hard swellings, pains or aches.'",
      "The syrup of the juice with white wine was given against the jaundice and dropsy."
    ],
    history:
      "The Egyptians consecrated chamomile to the Sun and Culpeper follows them, marvelling that so common a plant should cure agues that defeated proud physicians — 'the truth is, it is a fine mild medicine.' Its Latin name Matricaria honours the womb and mothers; nurses have given it for infant colic across twenty centuries, and it remains the world's best-loved bedtime tea.",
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
      "Juice or water for redness and heat of the eyes",
      "Soothes minor burns and scalds",
      "Eaten as a spring green to cool and lighten the blood"
    ],
    remedies: [
      "The herb bruised, or the juice applied with cloths to the region of the liver, 'doth wonderfully temper the heat of the liver, and is effectual for all imposthumes and swellings.'",
      "Boiled with hog's grease into an ointment, it 'helpeth cramps, palsies, and aches in the sinews and joints.'",
      "The juice dropped into the eyes takes away their heat and redness.",
      "The herb boiled in water, the decoction drunk with honey, was given for coughs and hoarseness."
    ],
    history:
      "So humble that most call it a weed, chickweed fed cage-birds and cottagers alike — its very name records the hens' fondness for it. Culpeper set this 'fine, soft, pleasing herb' under the dominion of the Moon, its cool juiciness answering that watery planet, and prescribed it wherever heat and sharp humours raged. It remains a staple of soothing skin salves to this day.",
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
      "The juice of the herb and the seed together, taken in wine, 'helpeth those bitten with an adder, by preserving the heart from the venom.'",
      "A broth of the herb, drunk in the spring, 'is fit to keep them lean and lank that are apt to grow fat' — the original slimming pottage.",
      "The juice dropped into ears takes away their pain; the bruised herb bound to a fresh wound stays the bleeding.",
      "An ointment of the herb boiled in hog's grease dissolves kernels and hard swellings of the throat."
    ],
    history:
      "Country folk strained milk through mats of cleavers, and its roasted seeds have served for coffee — it is cousin to that very plant. Culpeper placed it under the Moon and prized its gentle cleansing of the watery channels of the body. Old herbals name it 'goosegrass,' for geese devour it greedily; the modern herbalist still reaches for it first when the lymph runs sluggish.",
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
      "Anciently drunk for wounds of the lungs and spitting of blood (internal use now abandoned)",
      "Salves for dry, cracked, and damaged skin"
    ],
    remedies: [
      "The fresh root, grated and spread plaster-wise upon a fracture once set, dries to a case that 'knitteth together' the bone — whence knitbone.",
      "The bruised leaves or root applied to bruises and sprains 'presently give ease of the pains, and it is especially good for ruptures and broken bones.'",
      "A salve of the root boiled in oil and wax heals raw, moist ulcers and 'the moist itch.'",
      "The root boiled in water or wine was anciently drunk for 'inward hurts, bruises, and wounds' — a use modern knowledge forbids."
    ],
    history:
      "Symphytum is Greek 'to grow together,' and mediaeval surgeons carried comfrey as faithfully as their splints. Culpeper gave this heavy, deep-delving plant to Saturn, saying 'what was spoken of clowns' woundwort may be said of this' — that it knits any broken thing. So potent was its repute that root-baths were even sold to restore lost maidenhood. Modern science found allantoin in the root, which truly speeds cell repair — and alkaloids that bar the old internal uses.",
    warnings: [
      "Contains pyrrolizidine alkaloids: do NOT take internally — risk of severe liver damage",
      "Use externally on unbroken skin only, and not for prolonged periods",
      "Never use during pregnancy or breastfeeding",
      "Do not apply to deep wounds — rapid surface healing can seal infection beneath"
    ],
    relatedHerbs: ["plantain", "yarrow", "marshmallow"]
  }
];

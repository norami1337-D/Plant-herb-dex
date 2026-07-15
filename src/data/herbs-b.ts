import type { Herb } from "./types";

/** Dex entries 011–020: Dandelion through Henbane. */
export const HERBS_B: Herb[] = [
  {
    id: "dandelion",
    dexNumber: 11,
    commonName: "Dandelion",
    latinName: "Taraxacum officinale",
    planet: "jupiter",
    ailments: [
      "sluggish liver",
      "jaundice",
      "water retention",
      "poor appetite",
      "skin eruptions",
      "constipation"
    ],
    properties: ["diuretic", "cholagogue", "bitter tonic", "opening", "nourishing"],
    description:
      "The golden lion of the lawns — a rosette of jagged 'lion's tooth' leaves, hollow milky stems, and blazing yellow suns that turn to silver globes of drifting seed. Every part is useful, from flower to the long bitter root.",
    uses: [
      "Opens obstructions of the liver, gall, and spleen",
      "Time-honoured remedy for jaundice and bilious complaints",
      "Powerful yet food-safe diuretic — the French 'pissenlit'",
      "Bitter leaves rouse a jaded appetite and aid digestion",
      "Cleansing brew for pimples, eruptions, and sluggish skin"
    ],
    remedies: [
      "Liver decoction: the chopped root simmered fifteen minutes and drunk before meals — the classic opener of a sluggish liver and gall.",
      "Dandelion coffee: the root roasted dark, ground, and brewed; a wholesome bitter drink for a liver wearied by rich living.",
      "Spring salad: young leaves dressed with oil and vinegar to cleanse the blood after winter's heavy diet.",
      "Water-moving tea: an infusion of the leaves as a mineral-rich diuretic — gentle enough for regular use."
    ],
    history:
      "The old astrologers set dandelion under Jupiter, the planet that governs the liver, and herbalists of the day grumbled that continental physicians shared knowledge of this free medicine with the poor far more readily than the London college cared to. Its punning French name pissenlit celebrates the diuretic power that modern trials have confirmed; few weeds have earned so honest a pharmacopoeia entry.",
    warnings: [
      "Those with gallstones or blocked bile ducts should consult a physician first",
      "May intensify diuretic and lithium medication",
      "The milky latex can irritate sensitive skin",
      "Allergy possible for those sensitive to the daisy family"
    ],
    relatedHerbs: ["burdock", "nettle", "celandine"]
  },
  {
    id: "dill",
    dexNumber: 12,
    commonName: "Dill",
    latinName: "Anethum graveolens",
    planet: "mercury",
    ailments: [
      "colic",
      "hiccups",
      "wind",
      "poor milk supply",
      "unsettled stomach",
      "restless infants"
    ],
    properties: ["carminative", "antispasmodic", "galactagogue", "soothing", "aromatic"],
    description:
      "A slender, blue-green herb with threadlike feathery leaves and flat golden umbels of flowers, cousin to fennel but softer of scent. Its very name descends from the old Norse dilla — 'to lull' — for it has quieted colicky babes for a thousand years.",
    uses: [
      "Gripe-water herb: eases colic and wind in infants and elders alike",
      "Stays hiccups and settles a queasy stomach",
      "Encourages milk in nursing mothers",
      "Traditional remedy to stay vomiting",
      "Seed chewed to sweeten the breath"
    ],
    remedies: [
      "Gripe water: the seed lightly crushed and steeped in hot water, cooled and given by the spoonful — the ancient answer to infant colic, and the ancestor of the pharmacy bottle.",
      "Hiccup tea: a warm infusion of the seed, sipped slowly, was the standard remedy for hiccups and windy spasms.",
      "Nursing tea: seed infusion taken by nursing mothers to encourage the flow of milk.",
      "Rest-bringing oil: dill oil rubbed on the temples was an old aid for the sleepless."
    ],
    history:
      "Dill was currency enough that the Pharisees tithed it, and mediaeval brides tucked it in their shoes for luck. As a charm it was hung against witchcraft: 'Vervain and dill / hinder witches of their will.' The astrological tradition gave it to Mercury, governor of quick digestion and the nerves, prizing it as a gallant expeller of wind. Its lulling seeds flavour gripe-water still.",
    warnings: [
      "Culinary amounts are safe in pregnancy but concentrated seed preparations should be avoided",
      "May lower blood sugar — caution with diabetic medication",
      "Rarely causes skin photosensitivity in those who handle much of it"
    ],
    relatedHerbs: ["fennel", "angelica", "chamomile"]
  },
  {
    id: "elder",
    dexNumber: 13,
    commonName: "Elder",
    latinName: "Sambucus nigra",
    planet: "venus",
    ailments: [
      "colds",
      "influenza",
      "fever",
      "catarrh",
      "sinus congestion",
      "burns",
      "chilblains"
    ],
    properties: ["diaphoretic", "anticatarrhal", "cooling", "purging", "protective"],
    description:
      "The witch-tree of the hedgerows: a crooked small tree with corky bark and pith-filled branches, foaming each June with flat creamy plates of honey-scented blossom that ripen to heavy drooping clusters of wine-black berries.",
    uses: [
      "Elderflower tea to sweat out colds, flu, and fevers",
      "Clears stubborn catarrh of the nose and sinuses",
      "Berry syrup as a winter shield against chills",
      "Flower water to cool sunburn and hot skin",
      "Ointment of leaves for bruises, sprains, and chilblains"
    ],
    remedies: [
      "Fever tea: the dried flowers steeped and drunk hot at bedtime provoke a kindly sweat that helps carry a cold or flu through its course.",
      "Elderberry syrup: the ripe berries simmered and thickened with honey, taken by the spoonful through winter against coughs and sore throats — a use modern trials support.",
      "Skin water: the distilled or infused flower water as a classic cooling wash for sunburn, freckles, and irritated skin.",
      "Green ointment: young leaves simmered in oil or lard — the traditional salve for chilblains and bruises."
    ],
    history:
      "No tree gathered more folklore: the Elder-Mother dwelt within it, and none dared cut a bough without asking her leave. Every herbalist of the old school knew it on sight — the tree every boy with a pop-gun could find — and whole villages were physicked from it: flowers, berries, leaves, and bark each with their office. It earned the name 'the medicine chest of the country people,' and its berries hold their place against influenza to this day.",
    warnings: [
      "Raw or unripe berries, leaves, and bark contain cyanogenic glycosides — always cook berries",
      "Bark and root purges are violent and obsolete: do not use",
      "Cooked berry and flower preparations are safe for most, but consult a doctor for young children"
    ],
    relatedHerbs: ["yarrow", "mullein", "marshmallow"]
  },
  {
    id: "eyebright",
    dexNumber: 14,
    commonName: "Eyebright",
    latinName: "Euphrasia officinalis",
    planet: "sun",
    ailments: [
      "sore eyes",
      "weak sight",
      "conjunctivitis",
      "hay fever",
      "catarrh",
      "head colds"
    ],
    properties: ["astringent", "anti-inflammatory", "clearing", "brightening", "drying"],
    description:
      "A tiny elfin herb of meadows and downs, half-parasite upon the grasses, with deeply cut leaves and little white flowers streaked purple and stained with one drop of gold — like a bright eye gazing upward. Its very face declared its purpose to the old doctors.",
    uses: [
      "The eye-herb without rival: for weak, weary, and watery eyes",
      "Compresses for inflamed and sticky eyes",
      "Dries streaming catarrh of hay fever and head colds",
      "Taken inwardly of old to 'strengthen the brain' and memory",
      "Snuff of the dried herb to clear a stuffed head"
    ],
    remedies: [
      "Hay-fever tea: an infusion of the dried herb, drunk freely, to dry streaming eyes and nose in allergy season — its chief modern use.",
      "Eye compress: cooled, well-strained tea on a clean cloth laid over closed, tired eyes (for actual eye-baths, use only sterile commercial preparations).",
      "Eyebright ale: the herb was once brewed into household beer so the sight might be strengthened with every daily draught.",
      "Memory powder: the dried herb powdered with fennel seed and a little sugar, taken morning and evening — an old regimen for clearing head and sight together."
    ],
    history:
      "Named for Euphrosyne, Grace of gladness, eyebright rose to fame on the doctrine of signatures — its bright-eyed flower proclaiming its office. Milton has the archangel Michael purge Adam's sight with 'euphrasy and rue.' The astrologers filed it under the Sun in Leo, the luminary that rules the eyes, and one herbalist of the age quipped that were it as much used as neglected, it would half spoil the spectacle-makers' trade.",
    warnings: [
      "Never drop homemade preparations into the eyes — use only sterile commercial products",
      "Not recommended in pregnancy for lack of safety data",
      "Seek medical care for any true eye infection or injury"
    ],
    relatedHerbs: ["celandine", "fennel", "vervain"]
  },
  {
    id: "fennel",
    dexNumber: 15,
    commonName: "Fennel",
    latinName: "Foeniculum vulgare",
    planet: "mercury",
    ailments: [
      "wind",
      "colic",
      "poor digestion",
      "weak eyesight",
      "low milk supply",
      "cough",
      "gravel"
    ],
    properties: ["carminative", "aromatic", "galactagogue", "slimming", "brightening"],
    description:
      "A tall, polished herb of sunny banks, all thread-fine green plumes and umbrellas of dusty-gold flowers, breathing anise sweetness. The Greeks called it marathron and victory; the seeds hold the plant's warm, windy virtue.",
    uses: [
      "Seeds chewed or brewed to break wind and ease colic",
      "Settles the stomach after rich meals",
      "Traditional aid to nursing mothers for milk flow",
      "Anciently drunk to lighten the body of excess weight",
      "Traditional washes for dim and weary eyes",
      "Loosens phlegm in wheezy coughs"
    ],
    remedies: [
      "After-dinner seeds: a pinch of fennel seed chewed after meals, or brewed as a tea, to break wind and quiet a queasy, overloaded stomach.",
      "Nursing barley-water: seed and root simmered in barley water — the time-honoured drink for nursing mothers to enrich and increase milk.",
      "The lightening draught: fennel boiled in barley water was the old regimen 'for those grown fat, to make them more gaunt and lank' — the seventeenth century's diet tea.",
      "Fish herb: cooking fennel with fish is old kitchen physic, held to carry off the heavy, phlegmy humours that fish were thought to breed."
    ],
    history:
      "Prometheus smuggled fire from heaven in a fennel stalk, and Greek athletes ate the seed for strength without weight. Puritans nibbled 'meeting seeds' through long sermons to stay hunger. The astrological herbalists set fennel under Mercury in Virgo and approved the enduring custom of boiling it with fish. Its gripe-water fame endures in every pharmacy.",
    warnings: [
      "Medicinal doses should be avoided in pregnancy (culinary use is fine)",
      "Estrogenic activity — caution with hormone-sensitive conditions",
      "May interact with ciprofloxacin and some seizure medications",
      "Do not confuse wild fennel with poison hemlock when foraging"
    ],
    relatedHerbs: ["dill", "angelica", "eyebright"]
  },
  {
    id: "feverfew",
    dexNumber: 16,
    commonName: "Feverfew",
    latinName: "Tanacetum parthenium",
    planet: "venus",
    ailments: [
      "migraine",
      "headache",
      "fever",
      "menstrual complaints",
      "vertigo",
      "melancholy"
    ],
    properties: ["febrifuge", "anti-inflammatory", "bitter", "opening", "cephalic"],
    description:
      "A bushy, aromatic herb with soft yellow-green leaves cut like a chrysanthemum's, and sprays of small daisy flowers with stubby white rays about a golden disc. Its bitter scent hangs about old cottage gardens, where it was planted close to the door — and to the medicine shelf.",
    uses: [
      "The migraine herb: leaves eaten to ward off recurring sick headaches",
      "Anciently given to drive out fevers, whence its name",
      "Traditional women's herb for menstrual obstructions and afterpains",
      "Eases vertigo and 'swimming of the head'",
      "Warm compresses for griping and colic"
    ],
    remedies: [
      "The daily leaf: one or two fresh leaves eaten each day in bread and butter — the famous country regimen for preventing migraine, now vindicated by clinical trials (capsules spare the mouth).",
      "Headache decoction: the herb simmered in wine with a little nutmeg was the traditional course for stubborn headaches of a cold cause.",
      "Women's tea: warm infusions were the midwives' standby for delayed courses and afterbirth pains.",
      "Compress: cloths wrung from the hot decoction laid over the belly for colic and griping."
    ],
    history:
      "Parthenium recalls the Parthenon: legend says the herb saved a workman who fell from its walls. Its English name is 'febrifuge' worn smooth by country tongues. The old astrologers claimed it for Venus, guardian of women's ailments, and made it a chief herb of the birthing room. Three centuries later, controlled trials of feverfew leaf for migraine prevention made it one of the first folk remedies vindicated by modern medicine.",
    warnings: [
      "Fresh leaves can cause mouth ulcers — many prefer capsules",
      "Never use during pregnancy — it stimulates the womb",
      "May thin the blood: caution with anticoagulants and before surgery",
      "Stopping suddenly after long use can cause rebound headaches"
    ],
    relatedHerbs: ["chamomile", "mugwort", "betony"]
  },
  {
    id: "foxglove",
    dexNumber: 17,
    commonName: "Foxglove",
    latinName: "Digitalis purpurea",
    planet: "venus",
    poisonous: true,
    ailments: [
      "dropsy (historical)",
      "wounds (historical)",
      "scrofula (historical)"
    ],
    properties: ["cardiac", "poisonous", "purging", "potent"],
    description:
      "A tall, fatal beauty of woodland clearings: a soft grey rosette that sends up a spire of drooping purple bells, each throat freckled and white-lipped, beloved of bees. Every part of the plant is deadly poison — and from it medicine drew one of its greatest drugs.",
    uses: [
      "HISTORICAL ONLY — ointments for scrofulous sores and slow-healing wounds",
      "HISTORICAL ONLY — violent purges, long abandoned",
      "Source of digitalis glycosides used in modern cardiology under strict medical control",
      "Grown today for beauty and for the bees — never for home medicine"
    ],
    remedies: [
      "The seventeenth-century herbals record foxglove ointments for scabby heads and old sores — noted here for history, never to be repeated.",
      "The bruised herb was likewise applied to cleanse old ulcers and fresh wounds; its era regarded it, outwardly used, as gentle and cleansing.",
      "In 1785 William Withering published his account of foxglove for dropsy — the discovery that its poison, exactly measured, strengthens a failing heart.",
      "There is no safe household preparation of foxglove. None."
    ],
    history:
      "The 'folks' gloves' — fairy gloves — of English woods, its bells said to ring for the little people. The herbalists of the old school classed it under Venus and confined it to outward use. The true revolution came when Withering, tipped off by a Shropshire wise-woman's dropsy cure, tamed foxglove into digitalis: the drug that taught medicine the meaning of dosage, where remedy and poison are one plant apart.",
    warnings: [
      "DEADLY POISON: every part of the plant can stop the human heart",
      "Never taken internally in any homemade form — even a small amount of leaf can kill",
      "Leaves have been fatally mistaken for comfrey and borage — never forage near foxglove",
      "Keep children and grazing animals away; wash hands after touching",
      "If ingestion is suspected, seek emergency medical help immediately"
    ],
    relatedHerbs: ["henbane", "comfrey", "mullein"]
  },
  {
    id: "garlic",
    dexNumber: 18,
    commonName: "Garlic",
    latinName: "Allium sativum",
    planet: "mars",
    ailments: [
      "infections",
      "coughs",
      "colds",
      "worms",
      "poor circulation",
      "high blood pressure",
      "bites"
    ],
    properties: ["antimicrobial", "warming", "expectorant", "protective", "pungent"],
    description:
      "A white-skinned bulb of clustered cloves beneath flat grey-green leaves — small to see, mighty to smell. The fiercest of the kitchen's medicines, it has marched with armies, warded off vampires, and cured more ills than any prince's cordial.",
    uses: [
      "The poor man's treacle: a universal protector against infection",
      "Opens the chest in stubborn coughs, colds, and wheezing",
      "Anciently given against worms in children",
      "Aids sluggish circulation and cold extremities",
      "Modern use for cholesterol and blood pressure",
      "Bruised cloves applied to bites and stings"
    ],
    remedies: [
      "Honey syrup: crushed cloves steeped in honey overnight, taken by the spoonful — the enduring cottage remedy for winter coughs and raw throats.",
      "Garlic milk: cloves simmered gently in milk, drunk warm for chest complaints, and the old vehicle for dosing children against worms.",
      "The traditional accounts credit it with moving urine and the courses, answering venomous bites, and killing worms — the whole arsenal of a heating, opening herb.",
      "Fever socks: bruised garlic bound to the soles of the feet, an old practice for drawing fever downward from the head."
    ],
    history:
      "The pyramid-builders were rationed garlic and once struck for more of it; Roman soldiers planted it wherever they camped, dedicating it to Mars, their own god — an assignment the astrologer-herbalists kept, grading it hot and dry to the fourth degree. 'The poor man's treacle,' the old books call it: treacle meaning cure-all, the one remedy every cottage could afford. Modern science confirms allicin's real antimicrobial power.",
    warnings: [
      "Thins the blood: caution with anticoagulants and before surgery",
      "Medicinal doses may upset the stomach; raw cloves can burn skin if left applied",
      "May reduce the effectiveness of some HIV and other medications",
      "Keep significant medicinal doses away from infants"
    ],
    relatedHerbs: ["nettle", "hyssop", "thyme"]
  },
  {
    id: "hawthorn",
    dexNumber: 19,
    commonName: "Hawthorn",
    latinName: "Crataegus monogyna",
    planet: "mars",
    ailments: [
      "weak heart",
      "palpitations",
      "high blood pressure",
      "anxiety",
      "poor circulation",
      "sore throat"
    ],
    properties: ["cardiotonic", "astringent", "relaxing", "strengthening", "protective"],
    description:
      "The May-tree of the hedgerows: a thorny, twisted little tree that froths with white blossom at May-time, heavy with a strange sweet scent, and reddens in autumn with clusters of small haws like drops of blood among the thorns.",
    uses: [
      "The heart's herb: strengthens and steadies an ageing or anxious heart",
      "Modern use for mild heart failure, palpitations, and blood pressure",
      "Berries anciently decocted for sore throats and the stone",
      "Flowers and leaves brewed to calm a racing, worried breast",
      "Astringent haws for loose bowels"
    ],
    remedies: [
      "Heart tea: the flowering tops gathered in May, or the crushed haws in autumn, taken daily as a slow, faithful strengthener of the heart.",
      "Haw syrup: the berries simmered, strained, and thickened with honey — a winter cordial for heart and throat together.",
      "The older herbals used bruised seeds in wine for inward griping pains, and the flower water to check fluxes — offices long since retired.",
      "Modern practice: standardised extracts of leaf and flower, taken over months for the early failing heart (always with medical guidance)."
    ],
    history:
      "Sacred and feared at once: hawthorn crowned the maypole and decked May Day, yet to bring its blossom indoors invited death, for its scent carried a whisper of the plague-pit. The Glastonbury Thorn, sprung from Joseph of Arimathea's staff, flowers each Christmas. The old astrologers filed the thorn under warlike Mars and used its haws for the stone; it was the physicians of the nineteenth century who crowned hawthorn the great heart tonic, a use trials now support.",
    warnings: [
      "Anyone with a heart condition must consult a doctor — heart disease is not for self-treatment",
      "May potentiate digoxin, beta-blockers, and blood-pressure drugs",
      "Effects build slowly over weeks; it is no remedy for acute chest pain — that is an emergency"
    ],
    relatedHerbs: ["garlic", "lemon-balm", "yarrow"]
  },
  {
    id: "henbane",
    dexNumber: 20,
    commonName: "Henbane",
    latinName: "Hyoscyamus niger",
    planet: "saturn",
    poisonous: true,
    ailments: [
      "sleeplessness (historical)",
      "toothache (historical)",
      "pain (historical)"
    ],
    properties: ["narcotic", "poisonous", "stupefying", "cold"],
    description:
      "A rank, clammy plant of waste ground and old graveyards, its pale sticky leaves veined like dead men's skin, its dingy cream flowers netted with purple veins about a dark eye. It stinks heavily, and everything about it whispers: do not touch.",
    uses: [
      "HISTORICAL ONLY — the old world's opiate: sleep, pain, and toothache",
      "HISTORICAL ONLY — fumes of the seed for aching teeth (a quack's trick)",
      "Source of hyoscine (scopolamine), used in modern medicine for motion sickness and palliative care",
      "A witch's herb of legend — flying ointments and oracle smoke"
    ],
    remedies: [
      "The old herbals confined henbane to outward use — leaves boiled and applied to hot inflammations, the juice with vinegar against raging headache and gout — practices recorded here for history alone.",
      "Quack tooth-drawers burned henbane seed and showed the 'worms' (mere seed-embryos) driven from patients' teeth — a fraud already suspected in its own day.",
      "The 'soporific sponge' of mediaeval surgeons — henbane, opium, and mandrake — was breathed for crude anaesthesia.",
      "There is no safe household use of henbane. None."
    ],
    history:
      "The astrologers filed this herb under baleful Saturn with grim logic: the plants of Saturn haunt saturnine places, and henbane grows rankest on dunghills, waste ground, and the edges of graveyards. Priestesses at Delphi may have breathed its smoke; Shakespeare's 'hebenon,' poured in the ear of Hamlet's father, is thought by many to be henbane. From this sinister plant modern medicine extracted scopolamine — poison turned, once more, to careful use.",
    warnings: [
      "DEADLY POISON: causes delirium, racing heart, convulsions, coma, and death",
      "Never taken internally or applied in any homemade form",
      "All parts are toxic — seeds most of all; do not handle without washing hands",
      "Historical 'recipes' involving henbane must never be recreated",
      "If ingestion is suspected, seek emergency medical help immediately"
    ],
    relatedHerbs: ["foxglove", "poppy", "valerian"]
  }
];

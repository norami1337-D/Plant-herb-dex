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
      "A decoction of the whole plant 'openeth the passages of the urine both in young and old' and 'wonderfully openeth the uritories.'",
      "The juice or broth taken freely 'procureth rest and sleep to bodies distempered by the heat of ague fits.'",
      "The leaves eaten as a spring salad with oil and vinegar cleanse the blood after winter's heavy diet.",
      "The distilled water was drunk in pestilential fevers, and used to wash the sores.",
      "Roasted root, ground and brewed, remains a wholesome coffee for a weary liver."
    ],
    history:
      "Culpeper set dandelion 'under the dominion of Jupiter,' the planet that governs the liver, and delighted in telling how foreign physicians were not so selfish as the English college — 'they would communicate the knowledge of this herb to the poor.' Its punning French name pissenlit celebrates the diuretic power that modern trials have confirmed; few weeds have earned so honest a pharmacopoeia entry.",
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
      "Boiled in broth to stay vomiting",
      "Seed chewed to sweeten the breath"
    ],
    remedies: [
      "The decoction of the seed in wine, drunk, 'stayeth the hiccough' and 'easeth pains and windiness.'",
      "Dill boiled and drunk 'is good to ease swellings and pains; it also stayeth the belly and stomach from casting' (vomiting).",
      "The seed, steeped and given in water, is the ancient gripe-water for children's colic.",
      "The oil of dill, anointed, 'procureth rest' — rubbed on the temples of the sleepless."
    ],
    history:
      "Dill was currency enough that the Pharisees tithed it, and mediaeval brides tucked it in their shoes for luck. As a charm it was hung against witchcraft: 'Vervain and dill / hinder witches of their will.' Culpeper gave it to Mercury, ruler of quick digestion and the nerves, calling it 'a gallant expeller of wind.' Its lulling seeds still flavour gripe-water today.",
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
      "Berry rob (syrup) as a winter shield against chills",
      "Flower water to cool sunburn, freckles, and hot skin",
      "Ointment of leaves for bruises, sprains, and chilblains"
    ],
    remedies: [
      "The flowers steeped and drunk hot at bedtime provoke a kindly sweat that 'expelleth the disease' of colds and agues.",
      "A rob of the berries, boiled thick with sugar, taken by spoonfuls in winter against coughs and sore throats.",
      "The distilled water of the flowers 'cleanseth the skin from sun-burning, freckles, morphew, or the like.'",
      "The young leaves boiled in oil or lard make the old green Unguentum Sambuci for chilblains and bruises."
    ],
    history:
      "No tree gathered more folklore: the Elder-Mother dwelt within it, and none dared cut a bough without asking her leave. Culpeper assigned elder to Venus and thought it needless to describe — 'every boy that plays with a pop-gun will not mistake another tree for the elder.' Whole villages were physicked from this one tree, 'the medicine chest of the country people'; modern trials uphold the berries against influenza.",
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
      "Taken inwardly to 'strengthen the brain' and memory",
      "Snuff of the dried herb to clear a stuffed head"
    ],
    remedies: [
      "The juice or distilled water of eyebright, 'taken inwardly in white wine or broth, or dropped into the eyes... helpeth all infirmities of the eyes that cause dimness of sight.'",
      "Eyebright tunned up with strong beer — a household ale drunk daily 'that it may be drank most conveniently' for the sight.",
      "The powdered herb mixed with sugar, mace, and fennel seed, taken morning and evening, 'helpeth the memory and cleareth the sight.'",
      "A cooled, well-strained infusion as an eye-bath for tired, reddened eyes (use sterile preparations only)."
    ],
    history:
      "Named for Euphrosyne, Grace of gladness, eyebright rose to fame on the doctrine of signatures — its bright-eyed flower proclaiming its office. Milton has the archangel Michael purge Adam's sight with 'euphrasy and rue.' Culpeper, placing it under the Sun in Leo, jested that if the herb were as much used as neglected, 'it would half spoil the spectacle-makers' trade.'",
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
      "Anciently drunk 'to make people lean that are too fat'",
      "Washes and drops for dim and weary eyes",
      "Loosens phlegm in wheezy coughs"
    ],
    remedies: [
      "Fennel seed boiled in water 'stayeth the hiccup and taketh away the loathings which oftentimes happen to the stomachs of sick persons.'",
      "The seed and root boiled in barley water and drunk by nursing mothers 'increaseth their milk and maketh it more wholesome for the child.'",
      "The leaves or seed boiled in barley water was given 'to those that are grown fat, to abate their unwieldiness and make them more gaunt and lank.'",
      "The distilled water of the whole herb dropped into the eyes 'cleanseth them from mists and films that hinder the sight.'"
    ],
    history:
      "Prometheus smuggled fire from heaven in a fennel stalk, and Greek athletes ate the seed for strength without weight. Puritans nibbled 'meeting seeds' through long sermons to stay hunger. Culpeper set fennel under 'Mercury in Virgo' and swore 'one good old fashion is not yet left off, viz. to boil fennel with fish' — to consume the phlegmy humours fish engender. Its gripe-water fame endures.",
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
      "women's complaints",
      "vertigo",
      "melancholy"
    ],
    properties: ["febrifuge", "anti-inflammatory", "bitter", "opening", "cephalic"],
    description:
      "A bushy, aromatic herb with soft yellow-green leaves cut like a chrysanthemum's, and sprays of small daisy flowers with stubby white rays about a golden disc. Its bitter scent hangs about old cottage gardens, where it was planted close to the door — and to the medicine shelf.",
    uses: [
      "The migraine herb: leaves eaten to ward off sick headaches",
      "Anciently given to drive out fevers, whence its name",
      "Womb-herb of the midwives for obstructions and afterbirth pains",
      "Eases vertigo and 'the swimming of the head'",
      "Warm compresses for griping and colic"
    ],
    remedies: [
      "A fresh leaf or two eaten daily in bread and butter — the famous country custom against recurring megrim (migraine).",
      "The decoction of the herb in wine with nutmeg, drunk, 'is an especial remedy against all pains of the head coming of a cold cause.'",
      "The herb boiled in white wine was Culpeper's 'general strengthener of the womb,' set to 'cleanse it of all manner of obstructions.'",
      "Bruised leaves applied to the crown of the head were held to ease headache and vertigo (the leaves may blister — see warnings)."
    ],
    history:
      "Parthenium recalls the Parthenon: legend says the herb saved a workman who fell from its walls. Its English name is 'febrifuge' worn smooth by country tongues. Culpeper claimed it for 'Venus, who commands this herb' as a champion of women's ailments; three centuries later, controlled trials of feverfew leaf for migraine prevention made it one of the first folk remedies vindicated by modern medicine.",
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
      "HISTORICAL ONLY — Culpeper's ointments for scrofulous sores and fresh wounds",
      "HISTORICAL ONLY — violent purges, long abandoned",
      "Source of digitalis glycosides used in modern cardiology under strict medical control",
      "Grown today for beauty and for the bees — never for home medicine"
    ],
    remedies: [
      "Culpeper: an ointment of the herb 'is one of the best remedies for a scabby head that is.' — recorded for history, never to be repeated.",
      "The bruised herb or juice was applied to cleanse old sores and heal fresh wounds.",
      "In 1785 William Withering published his account of foxglove for dropsy — the discovery that its poison, exactly measured, strengthens a failing heart.",
      "There is no safe household preparation of foxglove. None."
    ],
    history:
      "The 'folks' gloves' — fairy gloves — of English woods, its bells said to ring for the little people. Culpeper placed it under Venus and used it outwardly, wisely noting it 'is of a gentle cleansing nature.' The true revolution came when Withering, tipped off by a Shropshire wise-woman's dropsy cure, tamed foxglove into digitalis: the drug that taught medicine the meaning of dosage, where remedy and poison are one plant apart.",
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
      "Cloves boiled in milk, or the juice in honey, taken nightly against tough coughs and 'to help the lungs.'",
      "Culpeper: it 'provokes urine and women's courses, helps the biting of mad dogs and other venomous creatures, kills worms in children.'",
      "A syrup of garlic and honey (equal parts, steeped) — the enduring cottage remedy for winter chest complaints.",
      "Bruised garlic bound to the soles of the feet was an old fever practice, drawing heat downward from the head."
    ],
    history:
      "The pyramid-builders were rationed garlic and once struck for more of it; Roman soldiers planted it wherever they camped, dedicating it to Mars — an assignment Culpeper kept, for it is hot and martial 'in the fourth degree.' He praised it as 'the poor man's treacle... a remedy for all diseases and hurts,' though he warned its heat could be 'very violent' in choleric men. Modern science confirms allicin's real antimicrobial power.",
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
      "Astringent haws for fluxes and loosenesses"
    ],
    remedies: [
      "A tea of the flowering tops in May, or of the crushed haws in autumn, taken daily as a slow, faithful strengthener of the heart.",
      "Culpeper: the seeds bruised and boiled in wine 'are good for inward tormenting pains,' and the distilled water of the flowers 'stays the lask' (flux).",
      "Syrup of haws — the berries simmered, strained, and thickened with honey — a winter cordial for heart and throat.",
      "Modern practice: standardised extracts of leaf and flower, taken over months, for the early failing heart (with medical guidance)."
    ],
    history:
      "Sacred and feared at once: hawthorn crowned the maypole and decked May Day, yet to bring its blossom indoors invited death, for its scent carried a whisper of the plague-pit. The Glastonbury Thorn, sprung from Joseph of Arimathea's staff, flowers each Christmas. Culpeper's age used the haws for the stone and dropsy under Mars; it was the physicians of the nineteenth century who crowned hawthorn the great heart tonic, a use trials now support.",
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
      "Culpeper (outward use only): the leaves boiled in wine and applied 'assuage all inflammations,' and the juice with vinegar eases the raging pain of the gout and headache.",
      "Quack tooth-drawers burned henbane seed and showed the 'worms' (mere seed-embryos) driven from patients' teeth — a fraud Culpeper's age already suspected.",
      "The 'soporific sponge' of mediaeval surgeons — henbane, opium, and mandrake — was breathed for crude anaesthesia.",
      "There is no safe household use of henbane. None."
    ],
    history:
      "Under baleful Saturn Culpeper set this herb, warning plainly: 'the herb is indeed under the dominion of Saturn, and I prove it by this argument: All the herbs which delight most to grow in saturnine places are saturnine herbs... whole cart loads of it may be found near the places where they empty the common Jakes.' Priestesses at Delphi may have breathed its smoke; Shakespeare's 'hebenon,' poured in the ear of Hamlet's father, is thought by many to be henbane. From this sinister plant modern medicine extracted scopolamine — poison turned, once more, to careful use.",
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

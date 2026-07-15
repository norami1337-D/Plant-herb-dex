import type { Herb } from "./types";

/** Dex entries 031–040: Poppy through Yarrow. */
export const HERBS_D: Herb[] = [
  {
    id: "poppy",
    dexNumber: 31,
    commonName: "Red Poppy",
    latinName: "Papaver rhoeas",
    planet: "moon",
    ailments: [
      "sleeplessness",
      "restless cough",
      "agitation",
      "pain (historical)",
      "fretful children (historical)"
    ],
    properties: ["sedative", "anodyne", "cooling", "quieting", "dreamful"],
    description:
      "The wild corn poppy: a wiry, bristly stem nodding in bud, then flinging open four silken scarlet petals, black-blotched at heart, that fall within a day. Sister to the opium poppy, far gentler, she carries a whisper of the same sleep in her crimson skirts.",
    uses: [
      "Syrup of the petals for restless coughs and wakeful nights",
      "Gentle quieter of agitation and overwrought nerves",
      "Cooling in hot fevers of old practice",
      "The famous scarlet dye of cordials and physic",
      "Emblem of sleep, dreams — and remembrance"
    ],
    remedies: [
      "Petal syrup: fresh petals steeped in hot water, strained, and thickened with sugar — the classic soothing spoonful for a tickling night cough and a restless head.",
      "Fever drink: petals infused in water with a little sugar made a pleasing cool drink in hot fevers and agitation.",
      "Flower water: the distilled water of the petals was kept for surfeits and hot inflammations.",
      "The old nursery conserve of poppy petals for fretful children is recorded for history — modern caution has retired it."
    ],
    history:
      "Poppies sprang red in every wheat-field of the old world — Demeter's flower, sleep's flower, and after Flanders, the flower of the fallen. The astrologers set the poppies under the Moon, mistress of sleep and dreams. The corn poppy holds only mild alkaloids, nothing of her dangerous sister's opium; her syrup coloured and calmed a thousand nursery nights. Meconopsis mecum — 'I bring sleep with me.'",
    warnings: [
      "Do not confuse with the opium poppy (Papaver somniferum) — that plant is dangerous and controlled",
      "Not for infants or in pregnancy; historical nursery uses are obsolete",
      "May deepen the effect of sedative medication",
      "Petals only; the green parts and seed-heads of poppies are to be avoided"
    ],
    relatedHerbs: ["valerian", "chamomile", "henbane"]
  },
  {
    id: "rosemary",
    dexNumber: 32,
    commonName: "Rosemary",
    latinName: "Salvia rosmarinus",
    planet: "sun",
    ailments: [
      "weak memory",
      "headache",
      "poor circulation",
      "hair loss",
      "low spirits",
      "cold stomach",
      "giddiness"
    ],
    properties: ["cephalic", "warming", "aromatic", "quickening", "preserving"],
    description:
      "Dew-of-the-sea: a resinous evergreen shrub of Mediterranean cliffs, needle-leaved, silver beneath, studded with small sea-blue flowers. Its piney, incense-like breath has stood for remembrance at weddings and funerals for two thousand years.",
    uses: [
      "The remembrance herb: quickens memory and a dull mind",
      "Warms cold heads — for headaches, giddiness, and drowsiness",
      "Rouses sluggish circulation and cold limbs",
      "The great hair herb: rinses to darken, thicken, and encourage growth",
      "Comforts a cold, windy stomach after meals",
      "Burned and strewn to sweeten sick-rooms"
    ],
    remedies: [
      "Memory tea: a daily infusion of the flowering tops — the herb's ancient office of helping a weak memory and quickening the senses, which modern studies of rosemary's scent have taken seriously and found something in.",
      "Hair rinse: a strong decoction of the herb, used as a final rinse, to strengthen the hair and rouse the scalp — a use that never left the folk repertoire.",
      "Queen of Hungary's water: rosemary tops distilled in spirit — the celebrated cordial rubbed on temples and stiff limbs, said to have restored an aged queen to youth.",
      "Warming rub: the oil, used very sparingly, on cold joints and the nape for tension headache — a little suffices."
    ],
    history:
      "Where rosemary flourishes, they said, the mistress rules the house. Ophelia's 'rosemary, that's for remembrance' spoke plain truth to Shakespeare's audience: scholars of Greece bound it in their hair at examinations. The astrological herbals give the Sun privilege in this herb — warming, drying, and quickening — and the modern laboratory, testing scent and memory, has returned a quiet nod to the old claim.",
    warnings: [
      "Culinary use is safe; very large medicinal doses can provoke seizures in the susceptible",
      "Essential oil must not be swallowed; avoid in epilepsy and pregnancy in concentrated forms",
      "May interact with blood thinners in medicinal quantity"
    ],
    relatedHerbs: ["sage", "lavender", "basil"]
  },
  {
    id: "sage",
    dexNumber: 33,
    commonName: "Sage",
    latinName: "Salvia officinalis",
    planet: "jupiter",
    ailments: [
      "sore throat",
      "night sweats",
      "sore gums",
      "weak memory",
      "grey hair",
      "excess phlegm",
      "hot flushes"
    ],
    properties: ["astringent", "drying", "wise", "preserving", "antiseptic"],
    description:
      "The grey-green sovereign of the herb bed: pebble-textured velvet leaves on woody stems, spires of violet-blue lipped flowers, and a warm camphor-and-balsam savour. Salvia is from salvere — to be saved, to be well — and its proverb asks: why should a man die, who has sage in his garden?",
    uses: [
      "The gargle without equal for sore throats and inflamed gums",
      "Dries night sweats and the flushes of change of life",
      "Steadies memory and the aging mind — modern trials concur",
      "Dries up excessive phlegm and catarrh",
      "Old rinses of sage to darken greying hair",
      "Cleansing smoke and strewing herb of the sick-room"
    ],
    remedies: [
      "The great gargle: sage leaves simmered in water with honey and a splash of vinegar — for sore throats, quinsy, and angry gums; hospital wards used it within living memory.",
      "Night-sweat tea: a strong infusion drunk cold in the evening checks night sweats and the flushes of mid-life — a use modern trials support.",
      "Memory leaves: a light daily tea of sage to warm and quicken the senses; trials on memory have vindicated the tradition.",
      "The old regimen: three sage leaves eaten fasting with a little salt, to preserve health through the damp months."
    ],
    history:
      "'Cur moriatur homo cui Salvia crescit in horto?' asked the school of Salerno — why should he die, with sage in the garden? The Dutch traded three chests of tea to China for one of sage. The astrologers assigned it to Jupiter, the preserver, and to every good housewife's physic. Latter-day trials on sage for memory, sore throat, and hot flushes have confirmed the old sovereign in three of her ancient offices.",
    warnings: [
      "Contains thujone: avoid large doses, long courses, and the essential oil internally",
      "Avoid medicinal doses in pregnancy and while breastfeeding (it dries milk)",
      "Caution in epilepsy; may interact with diabetic and sedative medication"
    ],
    relatedHerbs: ["rosemary", "hyssop", "betony"]
  },
  {
    id: "st-johns-wort",
    dexNumber: 34,
    commonName: "St John's Wort",
    latinName: "Hypericum perforatum",
    planet: "sun",
    ailments: [
      "melancholy",
      "low mood",
      "nerve pain",
      "sciatica",
      "wounds",
      "burns",
      "winter gloom"
    ],
    properties: ["nervine", "sunny", "vulnerary", "anodyne", "protective"],
    description:
      "A wiry golden herb of midsummer banks whose five-petalled yellow stars are fringed with black dots; hold a leaf to the light and it is pierced with a hundred translucent windows. Crush the flowers and they bleed a surprising red — the 'blood of St John.'",
    uses: [
      "The sunshine herb: for melancholy, low spirits, and the dark of winter",
      "Modern standardised extracts for mild and moderate low mood",
      "The red flower-oil for nerve pains, sciatica, and shingles",
      "Old wound-herb of the battlefield: cuts, punctures, and burns",
      "Hung at doors and windows at Midsummer against evil spirits"
    ],
    remedies: [
      "The red oil: fresh flowers steeped in olive oil in sunlight until the oil turns blood-red — anointed along aching nerves, on bruises, burns, and old scars; still a herbalist's staple.",
      "Wound salve: an ointment of the herb was long held singular for old sores and slow ulcers, closing the lips of fresh wounds.",
      "The old inward course — flowering tops in wine for inward hurts and bruises — survives today as the standardised extract.",
      "Modern practice: standardised extract taken daily over weeks for persistent low mood — with a pharmacist's counsel, for it quarrels with many medicines."
    ],
    history:
      "Fuga daemonum, the old books call it — 'flight of demons' — gathered on St John's Eve and hung against lightning and dark influence, its perforated leaves said to be pricked by the Devil's needle in spite. The astrologers set it under the celestial sign Leo and the dominion of the Sun — the light-bringer for dark moods. In our own day it became the most-studied herbal antidepressant in the world: the sun-herb, vindicated and disciplined at once.",
    warnings: [
      "Interacts with MANY medicines — contraceptive pills, antidepressants, anticoagulants, transplant and HIV drugs — always consult a pharmacist",
      "Never combine with prescription antidepressants (risk of serotonin syndrome)",
      "Causes photosensitivity in fair skins at high doses",
      "Depression is a medical matter: seek professional help alongside any herb"
    ],
    relatedHerbs: ["lemon-balm", "marigold", "vervain"]
  },
  {
    id: "thyme",
    dexNumber: 35,
    commonName: "Thyme",
    latinName: "Thymus vulgaris",
    planet: "venus",
    ailments: [
      "cough",
      "whooping cough",
      "sore throat",
      "chest infection",
      "wind",
      "nightmares",
      "worms"
    ],
    properties: ["antiseptic", "expectorant", "courageous", "warming", "aromatic"],
    description:
      "A tiny wiry shrub of hot hillsides and garden edges, its minute grey-green leaves packed with fierce sweet oil, hazed in summer with pale purple bloom and the hum of bees. Small as it is, it carries one of the strongest antiseptics in the plant world.",
    uses: [
      "The cough-mixture herb: for chest infections and whooping cough",
      "Antiseptic gargles for sore throats and mouths",
      "Settles wind and griping of the belly",
      "An old charm and pillow-herb against nightmares and melancholy",
      "Thymol, its oil, disinfects the modern mouthwash bottle",
      "Given anciently against worms in children"
    ],
    remedies: [
      "Honey infusion: thyme tops steeped in hot water with honey, taken by spoonfuls to loosen tough phlegm — the old herbals ranked it the noblest lung-strengthener that grows, above all for children's whooping cough.",
      "Antiseptic gargle: the herb simmered with honey and vinegar for putrid sore throats — thymol now does the same work in the mouthwash bottle.",
      "Wind-settling tea: a plain cup of thyme tea after meals for a windy, griping belly.",
      "The old thyme ointment — for hot swellings, warts, and sciatica — is a reminder of how broadly the little herb once served."
    ],
    history:
      "Thymus is Greek for courage and spirit: Greek men were complimented as 'smelling of thyme,' and mediaeval ladies embroidered a sprig of thyme and a bee on the sleeves of their knights. A bank of wild thyme was the fairies' dancing floor. The old herbals set it under Venus and trusted it above all with children's coughs; its oil thymol became one of the first proven antiseptics of the modern era — the surgeons of Lister's day owed the little herb a debt.",
    warnings: [
      "Culinary use is entirely safe; the neat essential oil must never be swallowed",
      "Concentrated preparations best avoided in pregnancy",
      "Whooping cough and chest infections in children require a doctor first — thyme is a comfort, not a substitute"
    ],
    relatedHerbs: ["hyssop", "horehound", "basil"]
  },
  {
    id: "valerian",
    dexNumber: 36,
    commonName: "Valerian",
    latinName: "Valeriana officinalis",
    planet: "mercury",
    ailments: [
      "insomnia",
      "anxiety",
      "nervous tension",
      "cramps",
      "hysteria",
      "palpitations"
    ],
    properties: ["sedative", "antispasmodic", "nervine", "grounding", "strange-scented"],
    description:
      "A tall, graceful herb of damp meadows with ferny leaves and domed heads of palest pink flowers, honey-sweet on the air. But the dried root is another matter — earthy, goatish, irresistible to cats and rats alike — and there the sleeping virtue lies.",
    uses: [
      "The herbal sleeping-draught: for insomnia without morning heaviness",
      "Calms anxiety, tension, and the shakes of overwrought nerves",
      "Eases cramps and nervous palpitations",
      "'All-heal' of the mediaeval apothecaries for wounds and coughs",
      "Given for shell-shock and air-raid nerves within living memory"
    ],
    remedies: [
      "The bedtime draught: the root as a cold overnight infusion or tincture, taken an hour before bed — the classic answer to a racing mind, and the form still sold in every European pharmacy.",
      "Cough decoction: the old recipe simmered the root with liquorice, raisins, and aniseed for tight chests and stubborn coughs.",
      "Headache root: warm decoctions were the traditional ease for tension headache, and the bruised root a poultice for its pricking pains.",
      "Nerves under fire: in both World Wars, tincture of valerian was dispensed for the shaken and the sleepless — the old root steady under bombardment."
    ],
    history:
      "Some say the Pied Piper of Hamelin baited his followers not with music alone but with valerian in his pockets — rats adore it as cats do. Anglo-Saxons called it all-heal; the astrologers gave the warming root to Mercury, governor of the nerves. Its sedative use, once folk wisdom, now fills pharmacy shelves in every country of Europe.",
    warnings: [
      "Do not combine with alcohol, sedatives, or sleeping tablets",
      "Causes paradoxical restlessness in a small minority",
      "Avoid before driving; not recommended in pregnancy",
      "For persistent insomnia seek medical advice"
    ],
    relatedHerbs: ["poppy", "lavender", "chamomile"]
  },
  {
    id: "vervain",
    dexNumber: 37,
    commonName: "Vervain",
    latinName: "Verbena officinalis",
    planet: "venus",
    ailments: [
      "nervous exhaustion",
      "tension headache",
      "melancholy",
      "poor milk supply",
      "fevers",
      "sore mouth"
    ],
    properties: ["nervine", "bitter", "sacred", "relaxing", "restorative"],
    description:
      "A plain, wiry herb of waysides — sparse toothed leaves and thin branching spikes set with tiny pale-lilac flowers — that no one would look at twice, had not druids, Romans, and wise-women all sworn it was the holiest plant that grows.",
    uses: [
      "Restores the nervously exhausted and the strung-too-tight",
      "Eases tension headaches and the gloom that follows long strain",
      "A bitter aid to digestion and the liver",
      "Traditionally given to nursing mothers for milk",
      "Mouthwashes for sore gums and mouth ulcers",
      "The great charm-herb: blessings, altars, and protection"
    ],
    remedies: [
      "Exhaustion tea: an infusion of the flowering tops, drunk warm — the wise-women's cure for frayed nerves, careworn heads, and the depletion that follows long strain.",
      "Honey wound-wash: the herb with honey was the traditional cleansing wash for cuts and slow sores, and a course for obstructions of liver and spleen.",
      "Temple compress: the bruised herb or a strong, cooled decoction pressed to the temples for stubborn tension headache.",
      "Mouth rinse: the decoction as a mouth-water for sore gums, ulcers, and swollen throats."
    ],
    history:
      "Herba sacra of the Romans, swept across their altars; the druids gathered vervain at the rising of the Dog Star, with honey paid to the earth in exchange. Legend laid it at the foot of the Cross to staunch sacred wounds — the 'herb of grace.' The astrologers, cutting through the incense, claimed it plainly for Venus and set it to work on the womb and the worn-out: sacred or not, every herb must earn its keep in physic.",
    warnings: [
      "Avoid during pregnancy — traditionally a womb-stirring herb (used only at birth under old midwives)",
      "May interact with blood-pressure medication and iron absorption",
      "Large doses can cause vomiting"
    ],
    relatedHerbs: ["betony", "st-johns-wort", "lemon-balm"]
  },
  {
    id: "willow",
    dexNumber: 38,
    commonName: "White Willow",
    latinName: "Salix alba",
    planet: "moon",
    ailments: [
      "aches",
      "fever",
      "headache",
      "rheumatism",
      "back pain",
      "inflammation"
    ],
    properties: ["anodyne", "febrifuge", "cooling", "astringent", "watery"],
    description:
      "The silver-leaved weeper of the riverbank, its long leaves flashing white in the wind, its roots in the water and its head in the rain. In its bitter grey bark sleeps salicin — the grandmother of aspirin — put there, as the old doctors reasoned, because the ague haunts the same damp places as the tree.",
    uses: [
      "Bark decoction for aches, pains, and rheumatic joints",
      "The original fever-bark of Europe against agues",
      "Eases headaches and pains of the back and hips",
      "Astringent washes for wounds and dandruff",
      "Its salicin gave the world aspirin in 1899"
    ],
    remedies: [
      "Fever bark: the bark simmered long in water and drunk for fevers and rheumatic aching — the Reverend Edward Stone's 1763 trial on fifty ague patients made the old folk cure famous.",
      "Ache decoction: a slower, gentler cousin of aspirin for aching backs, hips, and heads — never stacked with the modern pill.",
      "Cooling bath: leaves or bark boiled and the decoction used to bathe hot, aching, or sweating limbs — the monks also drank it, it was said, to cool the heat of lust.",
      "The old wart cure — bark ashes in vinegar — and the flower-water for dim eyes are recorded curiosities of the riverbank pharmacy."
    ],
    history:
      "The astrologers filed the willow under the Moon — the water-tree of water places — and the doctrine of signatures for once pointed true: where damp breeds ague, the cure grows over the water. From Hippocrates' willow-leaf tea to Stone's bark powder to the aspirin patented in 1899 runs one unbroken thread; no herb better tells the story of folk medicine becoming pharmacy.",
    warnings: [
      "All aspirin cautions apply: avoid with anticoagulants, stomach ulcers, and aspirin allergy",
      "Never give to children or teenagers with fevers (Reye's syndrome risk)",
      "Avoid in pregnancy and with kidney disease",
      "Gentler than aspirin but slower — do not stack the two"
    ],
    relatedHerbs: ["poppy", "cleavers", "feverfew"]
  },
  {
    id: "wormwood",
    dexNumber: 39,
    commonName: "Wormwood",
    latinName: "Artemisia absinthium",
    planet: "mars",
    ailments: [
      "worms",
      "weak digestion",
      "loss of appetite",
      "bruises",
      "melancholy",
      "bilious complaints"
    ],
    properties: ["bitter", "vermifuge", "tonic", "fierce", "cleansing"],
    description:
      "The bitterest herb of the garden: silver-silky, deeply cut leaves on pale stems, dusted all over as with moon-ash, with drooping strings of tiny dull-yellow flowers. Its taste is a proverb — 'bitter as wormwood' — and its green ghost haunted the absinthe glass.",
    uses: [
      "The great bitter: rouses appetite and a torpid digestion",
      "Time-honoured expeller of worms, as the name declares",
      "Strengthens the stomach against surfeits and rich living",
      "Bruised herb for bruises, sprains, and the stings of insects",
      "Strewn among clothes and books against moth — and fleas"
    ],
    remedies: [
      "The aperitif bitter: a weak infusion of the tops taken in small glassfuls before meals — the classic strengthener of a weak stomach and rouser of appetite, living on in every bottle of vermouth.",
      "The surfeit cure: wormwood was the old remedy for those who had eaten and drunk too well — wine infused with the herb was said to keep a drinker sober longer.",
      "Bruise herb: the fresh tops bruised and applied take down black-and-blue marks and ease wasp stings.",
      "The worm cures that named the plant — seed and tops given to children — are recorded for history; gentler medicines have long replaced them."
    ],
    history:
      "The wormwood chapter in the old herbals is the maddest and merriest of them all — a herb of Mars, its author winks, for wormwood delights in martial places: about forges and ironworks you may gather it by the cart-load. The star called Wormwood embitters the waters in Revelation; absinthe, the green fairy, made the plant infamous; the vermouth glass — Wermut — carries its name and a ghost of its bitterness still.",
    warnings: [
      "Contains thujone, a convulsant: never use the essential oil, strong doses, or long courses",
      "Strictly avoided in pregnancy, breastfeeding, and epilepsy",
      "Weak, short-term infusions only, if at all — modern herbalists treat it with respect",
      "Historic absinthe abuse showed what chronic excess does: tremors, fits, and worse"
    ],
    relatedHerbs: ["mugwort", "feverfew", "dandelion"]
  },
  {
    id: "yarrow",
    dexNumber: 40,
    commonName: "Yarrow",
    latinName: "Achillea millefolium",
    planet: "venus",
    ailments: [
      "wounds",
      "nosebleed",
      "fever",
      "colds",
      "heavy courses",
      "piles",
      "toothache"
    ],
    properties: ["styptic", "vulnerary", "diaphoretic", "astringent", "soldierly"],
    description:
      "The thousand-leaf of every meadow: tough stems clothed in feathery, finely-cut foliage, crowned with flat heads of small white or rose-tinged flowers, dry-scented and enduring. The soldier's woundwort — named for Achilles himself, who staunched his warriors' wounds with it.",
    uses: [
      "The battlefield styptic: staunches bleeding of wounds great and small",
      "Stops nosebleeds — or, country fashion, starts them to ease the head",
      "Hot yarrow tea to sweat out colds, fevers, and influenza",
      "Stays too-abundant courses and bleeding piles",
      "Ointments for old ulcers and inflamed veins",
      "Divining herb — of love in England, of the I Ching's fifty stalks in China"
    ],
    remedies: [
      "The field styptic: a fresh leaf bruised and pressed into a bleeding cut — the soldier's woundwort and carpenter's herb of every age of edged tools, and still sound first aid on the trail.",
      "The cold-breaking tea: yarrow, elderflower, and peppermint in equal parts, drunk scalding at bedtime at the first shiver of a cold — the classic sweating brew.",
      "Wound ointment: yarrow salves were long held among the best for inflamed wounds and stubborn ulcers; a wine decoction served for inward astringency.",
      "Nose and tooth: a leaf rolled and placed in the nostril stays a nosebleed — or provokes one to relieve a congested head, as the old wisdom had it; the chewed leaf eases toothache."
    ],
    history:
      "In the Iliad's shadow stands the herb: Achilles, taught by Chiron the centaur, dressed his Myrmidons' wounds with it, and Achillea it remains. Anglo-Saxon leeches, mediaeval barber-surgeons, and Civil War medics on two continents all packed wounds with yarrow. The astrologers, curiously, gave the soldier's herb to Venus — the lady who binds up what Mars has torn. Fifty yarrow stalks cast the hexagrams of the I Ching to this day: the wound-herb that also tells fortunes.",
    warnings: [
      "Avoid in pregnancy — a womb-stirring herb",
      "Allergy possible in the daisy-sensitive; can cause photosensitivity in some",
      "May increase the effect of blood thinners and blood-pressure drugs",
      "Serious bleeding is an emergency — yarrow is first aid, not last word"
    ],
    relatedHerbs: ["plantain", "elder", "mugwort"]
  }
];

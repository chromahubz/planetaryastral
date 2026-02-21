/**
 * Divine Timing - Core Engine v2.0
 * Precise astronomical calculations via SunCalc,
 * Web Speech API audio, full Vedic Nakshatra + Hermetic Olympic Spirit data.
 */

// ═══════════════════════════════════════════════════════════
// 1. CONFIGURATION & STATIC DATA
// ═══════════════════════════════════════════════════════════

const CHALDEAN_ORDER = ['Saturn', 'Jupiter', 'Mars', 'Sun', 'Venus', 'Mercury', 'Moon'];
const DAY_RULERS = { 0: 'Sun', 1: 'Moon', 2: 'Mars', 3: 'Mercury', 4: 'Jupiter', 5: 'Venus', 6: 'Saturn' };
const PLANET_SYMBOLS = { Sun: '☉', Moon: '☽', Mars: '♂', Mercury: '☿', Jupiter: '♃', Venus: '♀', Saturn: '♄' };

const ZODIAC_SIGNS = [
    { name: 'Aries', element: 'Fire', quality: 'Cardinal', start: 0, end: 30, ruler: 'Mars', exaltation: 'Sun', detriment: 'Venus', fall: 'Saturn' },
    { name: 'Taurus', element: 'Earth', quality: 'Fixed', start: 30, end: 60, ruler: 'Venus', exaltation: 'Moon', detriment: 'Mars', fall: null },
    { name: 'Gemini', element: 'Air', quality: 'Mutable', start: 60, end: 90, ruler: 'Mercury', exaltation: 'Rahu', detriment: 'Jupiter', fall: null },
    { name: 'Cancer', element: 'Water', quality: 'Cardinal', start: 90, end: 120, ruler: 'Moon', exaltation: 'Jupiter', detriment: 'Saturn', fall: 'Mars' },
    { name: 'Leo', element: 'Fire', quality: 'Fixed', start: 120, end: 150, ruler: 'Sun', exaltation: null, detriment: 'Saturn', fall: null },
    { name: 'Virgo', element: 'Earth', quality: 'Mutable', start: 150, end: 180, ruler: 'Mercury', exaltation: 'Mercury', detriment: 'Jupiter', fall: 'Venus' },
    { name: 'Libra', element: 'Air', quality: 'Cardinal', start: 180, end: 210, ruler: 'Venus', exaltation: 'Saturn', detriment: 'Mars', fall: 'Sun' },
    { name: 'Scorpio', element: 'Water', quality: 'Fixed', start: 210, end: 240, ruler: 'Mars', exaltation: 'Ketu', detriment: 'Venus', fall: 'Moon' },
    { name: 'Sagittarius', element: 'Fire', quality: 'Mutable', start: 240, end: 270, ruler: 'Jupiter', exaltation: null, detriment: 'Mercury', fall: null },
    { name: 'Capricorn', element: 'Earth', quality: 'Cardinal', start: 270, end: 300, ruler: 'Saturn', exaltation: 'Mars', detriment: 'Moon', fall: 'Jupiter' },
    { name: 'Aquarius', element: 'Air', quality: 'Fixed', start: 300, end: 330, ruler: 'Saturn', exaltation: null, detriment: 'Sun', fall: null },
    { name: 'Pisces', element: 'Water', quality: 'Mutable', start: 330, end: 360, ruler: 'Jupiter', exaltation: 'Venus', detriment: 'Mercury', fall: 'Mercury' }
];

// Vedic Friendship Matrix (Permanent Friendship - Naisargika Maitri)
const PLANETARY_FRIENDSHIPS = {
    Sun: { friends: ['Moon', 'Mars', 'Jupiter'], neutral: ['Mercury'], enemies: ['Venus', 'Saturn'] },
    Moon: { friends: ['Sun', 'Mercury'], neutral: ['Mars', 'Jupiter', 'Venus', 'Saturn'], enemies: [] },
    Mars: { friends: ['Sun', 'Moon', 'Jupiter'], neutral: ['Venus', 'Saturn'], enemies: ['Mercury'] },
    Mercury: { friends: ['Sun', 'Venus'], neutral: ['Mars', 'Jupiter', 'Saturn'], enemies: ['Moon'] },
    Jupiter: { friends: ['Sun', 'Moon', 'Mars'], neutral: ['Saturn'], enemies: ['Mercury', 'Venus'] },
    Venus: { friends: ['Mercury', 'Saturn'], neutral: ['Mars', 'Jupiter'], enemies: ['Sun', 'Moon'] },
    Saturn: { friends: ['Mercury', 'Venus'], neutral: ['Jupiter'], enemies: ['Sun', 'Moon', 'Mars'] }
};

// Simplified orbital data for classical planets (approximate for 2026)
const PLANET_EPHEMERIS_BASE = {
    Mercury: { period: 87.97, epoch: 250 },
    Venus: { period: 224.7, epoch: 180 },
    Mars: { period: 686.98, epoch: 10 },
    Jupiter: { period: 4332.59, epoch: 60 },
    Saturn: { period: 10759.22, epoch: 340 }
};

// Planetary actions / auspicious activities
const PLANETARY_ACTIONS = {
    Sun: {
        summary: "A time for visibility, vitality, and authority.",
        actions: [{ text: 'Leadership & authority', stars: 5 }, { text: 'Health & vitality', stars: 4 }, { text: 'Public recognition', stars: 4 }],
        goodFor: ["Asking for favors (especially from superiors)", "Public speaking & presentations", "Displaying wealth & confidence", "Socializing with influential people", "Launching new initiatives"],
        avoid: ["Modesty or hiding your light", "Secrecy", "Staying in the background", "Subservience", "Forming partnerships based on equality (Sun prefers hierarchy)"],
        nature: "Hot and dry. Masculine. Diurnal."
    },
    Moon: {
        summary: "Ideal for introspection, family, and emotional healing.",
        actions: [{ text: 'Emotional healing', stars: 5 }, { text: 'Dream work & intuition', stars: 5 }, { text: 'Family & nurturing', stars: 4 }],
        goodFor: ["Family gatherings", "Cooking & domestic matters", "Gardening & planting", "Emotional healing & therapy", "Self-care rituals", "Short trips"],
        avoid: ["Important business decisions", "Signing long-term contracts (conditions fluctuate)", "Buying clothes (you may not like them later)", "Construction (foundations may slip)"],
        nature: "Cold and moist. Feminine. Nocturnal."
    },
    Mars: {
        summary: "Focus on action, courage, and tackling difficult tasks.",
        actions: [{ text: 'Courage & willpower', stars: 5 }, { text: 'Physical training', stars: 4 }, { text: 'Overcoming obstacles', stars: 4 }],
        goodFor: ["Physical exercise & competition", "Tackling difficult/scary tasks", "Mechanical work & repairs", "Surgery (if well dignified)", "Confronting enemies/obstacles"],
        avoid: ["Diplomacy & peacemaking", "Fragile tasks", "Arguments (they will escalate)", "Starting a lawsuit (aggressor loses)", "Marriage"],
        nature: "Extremely hot and dry. Masculine. Nocturnal."
    },
    Mercury: {
        summary: "Perfect for study, communication, and business dealings.",
        actions: [{ text: 'Communication & writing', stars: 5 }, { text: 'Study & learning', stars: 5 }, { text: 'Commerce & contracts', stars: 3 }],
        goodFor: ["Writing, coding, & accounting", "Signing contracts", "Short-distance travel", "Buying/selling merchandise", "Sending important messages", "Study & research"],
        avoid: ["Marriage (fickle energy)", "Buying real estate", "Heavy emotional conversations (too mental)", "hiring employees (they may leave)"],
        nature: "Cold and dry. Neutral/Convertible."
    },
    Jupiter: {
        summary: "Expand your horizons, seek wisdom, and manifest abundance.",
        actions: [{ text: 'Abundance & prosperity', stars: 5 }, { text: 'Higher learning & wisdom', stars: 4 }, { text: 'Justice & legal matters', stars: 3 }],
        goodFor: ["Financial planning & investment", "Legal matters & lawsuits", "Higher education & philosophy", "Asking favors from wealthy people", "Generosity & charity", "Banquets"],
        avoid: ["Detailed micromanagement", "Surgery (excessive bleeding risk)", "Secrets (Jupiter reveals truth)", "Frugality"],
        nature: "Hot and moist. Masculine. Diurnal."
    },
    Venus: {
        summary: "Create beauty, foster harmony, and connect with loved ones.",
        actions: [{ text: 'Love & relationships', stars: 5 }, { text: 'Art & beauty', stars: 5 }, { text: 'Harmony & diplomacy', stars: 4 }],
        goodFor: ["Romance & dating", "Artistic creation & design", "Buying clothes, jewelry, perfumes", "Social parties & gatherings", "Mediation & peace-making", "Marriage"],
        avoid: ["Dirty/messy work", "Conflict & confrontation", "solitary confinement", "Heavy physical exertion"],
        nature: "Cold and moist. Feminine. Nocturnal."
    },
    Saturn: {
        summary: "Good for discipline, structure, and long-term planning.",
        actions: [{ text: 'Discipline & structure', stars: 5 }, { text: 'Long-term planning', stars: 4 }, { text: 'Endings & releasing', stars: 3 }],
        goodFor: ["Deep focus & study", "Farm work & gardening (digging)", "Dealing with elderly people", "Real estate & land deals", "Meditation on death/time", "Breaking bad habits"],
        avoid: ["Socializing & parties", "Asking for favors", "travel (delays likely)", "borrowing money", "Starting new fast-paced ventures"],
        nature: "Extremely cold and dry. Masculine. Diurnal."
    }
};

const INTENTION_MAPPING = {
    prosperity: ['Jupiter', 'Sun'],
    healing: ['Sun', 'Moon'],
    love: ['Venus'],
    wisdom: ['Mercury', 'Jupiter'],
    protection: ['Mars', 'Saturn'],
    creativity: ['Venus', 'Moon']
};

/**
 * Deep Ritual Protocols for seekers.
 * Based on Arbatel instructions and traditional correspondences.
 */
const INTENTION_GUIDES = {
    prosperity: {
        title: "The Path of Abundance",
        preparation: "Fast for 4 hours and meditate on the 'Seal of the Lord' (Psa. 145:16).",
        materials: "Anoint a Gold or Tin coin with oil. Burn Frankincense or Cedar.",
        ritual: "During the Jupiter hour, face Northeast. Recite the 30th Aphorism of the Arbatel. Call upon Bethor to govern your physical increases.",
        sealing: "Give a small secret charity to the first person in need you see tomorrow."
    },
    healing: {
        title: "The Rite of Restoration",
        preparation: "Cleanse your space with salt water. Avoid heavy foods for 24 hours.",
        materials: "A clear bowl of spring water. A sprig of Sage or Laurel.",
        ritual: "During the Solar hour, let the sunlight (even indirect) hit the water. Invoke Och. Visualize the divine light removing all blockages (vibrating at 126.22 Hz).",
        sealing: "Sip the water while pronouncing the name 'Pahaliah'."
    },
    love: {
        title: "The Art of Attraction",
        preparation: "Bathe with rose petals or sweet oils. Wear clean, light-colored clothing.",
        materials: "Two pink or green candles. A small piece of Copper.",
        ritual: "During the Venusian hour, light the candles. Invoke Hagith. Focus on the feeling of being loved, not a specific person (to respect will). Resonate at 221.23 Hz.",
        sealing: "Perform an act of kindness for a stranger without expecting anything in return."
    },
    wisdom: {
        title: "The Illumination of Mind",
        preparation: "Silence for 1 hour. Write down three questions you seek answers to.",
        materials: "A quill or fountain pen. Yellow candles. Bronze or Mercury (symbolic).",
        ritual: "During the Mercury hour, invoke Ophiel. Write your questions in a circle around the sigil of Mercury. Resonate at 141.27 Hz.",
        sealing: "Read a page from a sacred or philosophical book that you have never opened before."
    },
    protection: {
        title: "The Bastion of Will",
        preparation: "Exercise until the breath is deep. Meditate on a shield of light.",
        materials: "An Iron nail or key. Red or Black cloth. Dragon's Blood incense.",
        ritual: "During the Martial hour, wrap the Iron in the cloth. Invoke Phaleg. Demand that any lower influences depart from your sphere. Resonate at 144.72 Hz.",
        sealing: "Place the Iron object near the main entrance of your home."
    },
    creativity: {
        title: "The Spark of Inspiration",
        preparation: "Listen to wordless music. Sketch random shapes on a blank paper.",
        materials: "A fresh canvas, page, or instrument. Silver or Copper.",
        ritual: "During the Moon/Venus hour, invoke Phul or Hagith. Ask to be a vessel for the 'Great Muses.' Visualize a stream of silver light entering your crown.",
        sealing: "Produce one small piece of work immediately, even if it is imperfect."
    }
};

// ═══════════════════════════════════════════════════════════
// 2. VEDIC — 27 NAKSHATRAS (complete)
// ═══════════════════════════════════════════════════════════

const NAKSHATRAS = [
    { id: 1, name: 'Ashwini', deity: 'Ashwini Kumaras', ruler: 'Ketu', symbol: 'Horse head', nature: 'Deva', purpose: 'Swift healing, new beginnings, transportation', mantra: 'Om Ashwini Kumarabhyam Namaha' },
    { id: 2, name: 'Bharani', deity: 'Yama', ruler: 'Venus', symbol: 'Yoni (womb)', nature: 'Manushya', purpose: 'Transformation, fertility, carrying burdens', mantra: 'Om Yamaya Namaha' },
    { id: 3, name: 'Krittika', deity: 'Agni', ruler: 'Sun', symbol: 'Razor / flame', nature: 'Rakshasa', purpose: 'Purification, cutting away, courage', mantra: 'Om Agnaye Namaha' },
    { id: 4, name: 'Rohini', deity: 'Brahma / Prajapati', ruler: 'Moon', symbol: 'Chariot / ox cart', nature: 'Manushya', purpose: 'Growth, creativity, beauty, agriculture', mantra: 'Om Brahmane Namaha' },
    { id: 5, name: 'Mrigashira', deity: 'Soma / Chandra', ruler: 'Mars', symbol: 'Deer head', nature: 'Deva', purpose: 'Searching, curiosity, gentle pursuit', mantra: 'Om Somaya Namaha' },
    { id: 6, name: 'Ardra', deity: 'Rudra', ruler: 'Rahu', symbol: 'Teardrop / gem', nature: 'Manushya', purpose: 'Destruction of old, storm, intellectual effort', mantra: 'Om Rudraya Namaha' },
    { id: 7, name: 'Punarvasu', deity: 'Aditi', ruler: 'Jupiter', symbol: 'Bow & quiver', nature: 'Deva', purpose: 'Renewal, return of light, restoration', mantra: 'Om Aditye Namaha' },
    { id: 8, name: 'Pushya', deity: 'Brihaspati', ruler: 'Saturn', symbol: 'Cow udder / flower', nature: 'Deva', purpose: 'Nourishment, prosperity, spiritual practice', mantra: 'Om Brihaspataye Namaha' },
    { id: 9, name: 'Ashlesha', deity: 'Naga (Serpent)', ruler: 'Mercury', symbol: 'Coiled serpent', nature: 'Rakshasa', purpose: 'Mysticism, kundalini, hidden knowledge', mantra: 'Om Sarpebhyo Namaha' },
    { id: 10, name: 'Magha', deity: 'Pitris (Ancestors)', ruler: 'Ketu', symbol: 'Royal throne', nature: 'Rakshasa', purpose: 'Authority, ancestral blessings, ceremonies', mantra: 'Om Pitribhyo Namaha' },
    { id: 11, name: 'Purva Phalguni', deity: 'Bhaga', ruler: 'Venus', symbol: 'Hammock / bed', nature: 'Manushya', purpose: 'Pleasure, relaxation, romance, creativity', mantra: 'Om Bhagaya Namaha' },
    { id: 12, name: 'Uttara Phalguni', deity: 'Aryaman', ruler: 'Sun', symbol: 'Bed legs', nature: 'Manushya', purpose: 'Patronage, contracts, friendship, marriage', mantra: 'Om Aryamne Namaha' },
    { id: 13, name: 'Hasta', deity: 'Savitar (Sun god)', ruler: 'Moon', symbol: 'Open hand', nature: 'Deva', purpose: 'Skill, craftsmanship, healing hands', mantra: 'Om Savitre Namaha' },
    { id: 14, name: 'Chitra', deity: 'Tvashtar (Vishwakarma)', ruler: 'Mars', symbol: 'Bright jewel', nature: 'Rakshasa', purpose: 'Creativity, architecture, beauty, illusion', mantra: 'Om Tvashtre Namaha' },
    { id: 15, name: 'Swati', deity: 'Vayu', ruler: 'Rahu', symbol: 'Young sprout / coral', nature: 'Deva', purpose: 'Independence, movement, business, trade', mantra: 'Om Vayave Namaha' },
    { id: 16, name: 'Vishakha', deity: 'Indra & Agni', ruler: 'Jupiter', symbol: 'Triumphal archway', nature: 'Rakshasa', purpose: 'Determination, goal achievement, harvest', mantra: 'Om Indragnibhyam Namaha' },
    { id: 17, name: 'Anuradha', deity: 'Mitra', ruler: 'Saturn', symbol: 'Lotus', nature: 'Deva', purpose: 'Friendship, devotion, cooperation', mantra: 'Om Mitraya Namaha' },
    { id: 18, name: 'Jyeshtha', deity: 'Indra', ruler: 'Mercury', symbol: 'Earring / talisman', nature: 'Rakshasa', purpose: 'Seniority, protection, occult power', mantra: 'Om Indraya Namaha' },
    { id: 19, name: 'Mula', deity: 'Nirriti', ruler: 'Ketu', symbol: 'Tied roots', nature: 'Rakshasa', purpose: 'Uprooting, investigation, getting to the root', mantra: 'Om Nirritaye Namaha' },
    { id: 20, name: 'Purva Ashadha', deity: 'Apas (Waters)', ruler: 'Venus', symbol: 'Elephant tusk / fan', nature: 'Manushya', purpose: 'Invincibility, purification, declarations', mantra: 'Om Adbhyo Namaha' },
    { id: 21, name: 'Uttara Ashadha', deity: 'Vishvadevas', ruler: 'Sun', symbol: 'Elephant tusk / bed', nature: 'Manushya', purpose: 'Universal victory, lasting achievement', mantra: 'Om Vishvadevebhyo Namaha' },
    { id: 22, name: 'Shravana', deity: 'Vishnu', ruler: 'Moon', symbol: 'Three footprints / ear', nature: 'Deva', purpose: 'Learning through listening, connection, travel', mantra: 'Om Vishnove Namaha' },
    { id: 23, name: 'Dhanishtha', deity: 'Vasu (8 Vasus)', ruler: 'Mars', symbol: 'Drum / flute', nature: 'Rakshasa', purpose: 'Wealth, music, adaptability, fame', mantra: 'Om Vasubhyo Namaha' },
    { id: 24, name: 'Shatabhisha', deity: 'Varuna', ruler: 'Rahu', symbol: 'Empty circle', nature: 'Rakshasa', purpose: 'Healing, concealment, mystical knowledge', mantra: 'Om Varunaya Namaha' },
    { id: 25, name: 'Purva Bhadrapada', deity: 'Aja Ekapad', ruler: 'Jupiter', symbol: 'Sword / two-faced man', nature: 'Manushya', purpose: 'Spiritual fire, penance, transformation', mantra: 'Om Aja Ekapadaya Namaha' },
    { id: 26, name: 'Uttara Bhadrapada', deity: 'Ahir Budhnya', ruler: 'Saturn', symbol: 'Serpent in water', nature: 'Manushya', purpose: 'Deep wisdom, kundalini, cosmic ocean', mantra: 'Om Ahir Budhnyaya Namaha' },
    { id: 27, name: 'Revati', deity: 'Pushan', ruler: 'Mercury', symbol: 'Fish / drum', nature: 'Deva', purpose: 'Safe journeys, nourishment, completion', mantra: 'Om Pushne Namaha' }
];

// ═══════════════════════════════════════════════════════════
// 3. HERMETIC — 7 OLYMPIC SPIRITS (complete from Arbatel)
// ═══════════════════════════════════════════════════════════

const OLYMPIC_SPIRITS = {
    Saturn: {
        name: 'Aratron',
        provinces: 49,
        metal: 'Lead',
        color: '#2C3E50',
        gemstone: 'Onyx, Obsidian',
        sigil: '⛛',
        hierarchy: '36,000 Legions',
        powers: [
            'Convert objects into stone in a moment',
            'Convert treasures into coals, and coals into treasure',
            'Give familiars with definite power',
            'Teach Alchemy, Magick, and Physick',
            'Reconcile subterranean spirits (make hairy men)',
            'Grant the power of invisibility',
            'Make the barren fruitful and grant long life'
        ],
        invocation: 'I invoke thee, Aratron, governor of 49 provinces, master of Saturn. By the Most High, I call thy virtues.',
        desc: 'Aratron is the Great Architect of Saturn, governing the foundations of time, long life, and the conversion of matter.'
    },
    Jupiter: {
        name: 'Bethor',
        provinces: 42,
        metal: 'Tin',
        color: '#2980B9',
        gemstone: 'Sapphire, Lapis Lazuli',
        sigil: '♃',
        hierarchy: '29,000 Legions',
        powers: [
            'Raise to great dignities and cast open treasures',
            'Reconcile spirits of the air for true answers',
            'Transport precious stones from place to place',
            'Make medicines work miraculously',
            'Grant familiars of the firmament',
            'Prolong life to 700 years if God will'
        ],
        invocation: 'I invoke thee, Bethor, prince of 42 provinces, spirit of Jupiter. By thy Aerial rule, I call thy benevolence.',
        desc: 'Bethor is the Prince of Jupiter, overseeing abundance, success, and the administration of earthly honors.'
    },
    Mars: {
        name: 'Phaleg',
        provinces: 35,
        metal: 'Iron',
        color: '#C0392B',
        gemstone: 'Ruby, Garnet',
        sigil: '♂',
        hierarchy: 'Mighty Militia',
        powers: [
            'Raise to great honors in warlike affairs',
            'Governs the discipline of strength and strategy',
            'The Prince of Peace under Mars',
            'Armor against psychic and physical hostility'
        ],
        invocation: 'I invoke thee, Phaleg, prince of 35 provinces, spirit of Mars. By the sword of strength, I call thy valour.',
        desc: 'Phaleg is the Warrior of Mars, presiding over courage, martial discipline, and the preservation of peace through strength.'
    },
    Sun: {
        name: 'Och',
        provinces: 28,
        metal: 'Gold',
        color: '#F1C40F',
        gemstone: 'Diamond, Topaz',
        sigil: '☉',
        hierarchy: '36,536 Legions',
        powers: [
            'Grant 600 years with perfect health',
            'Bestow great wisdom and excellent Spirits',
            'Teach perfect Medicines',
            'Convert all things into pure gold and stones',
            'Give a purse springing with gold',
            'Cause one to be worshipped as a Deity by kings'
        ],
        invocation: 'I invoke thee, Och, prince of 28 provinces, spirit of the Sun. By the light of the Almighty, I call thy radiance.',
        desc: 'Och is the Radiant Spirit of the Sun, conferring health, solar wisdom, and the alchemy of gold.'
    },
    Venus: {
        name: 'Hagith',
        provinces: 21,
        metal: 'Copper',
        color: '#E08283',
        gemstone: 'Emerald, Rose Quartz',
        sigil: '♀',
        hierarchy: '4,000 Legions',
        powers: [
            'Make fair and adorned with all beauty',
            'Convert copper into gold and gold into copper',
            'Give faithful serving Spirits',
            'Inspire art, love, and joyful attraction'
        ],
        invocation: 'I invoke thee, Hagith, spirit of 21 provinces, governor of Venus. By the fires of love, I call thy grace.',
        desc: 'Hagith is the Spirit of Venus, governing love, beauty, artistic inspiration, and the harmony of nature.'
    },
    Mercury: {
        name: 'Ophiel',
        provinces: 14,
        metal: 'Mercury',
        color: '#9B59B6',
        gemstone: 'Agate, Opal',
        sigil: '☿',
        hierarchy: '100,000 Legions',
        powers: [
            'Easily give Familiar Spirits',
            'Teach all Arts and sciences',
            'Convert Quicksilver into the Philosophers stone',
            'Mastery of communication and magical speed'
        ],
        invocation: 'I invoke thee, Ophiel, spirit of 14 provinces, governor of Mercury. By the wisdom of Hermes, I summon thy intellect.',
        desc: 'Ophiel is the Messenger of Mercury, master of communication, alchemy, and the quickening of the mind.'
    },
    Moon: {
        name: 'Phul',
        provinces: 7,
        metal: 'Silver',
        color: '#BDC3C7',
        gemstone: 'Moonstone, Pearl',
        sigil: '☽',
        hierarchy: 'Mighty Hosts',
        powers: [
            'Change all metals into silver',
            'Heal the dropsy and govern Lunary cycles',
            'Give spirits of the water in corporeal form',
            'Make men live 300 years'
        ],
        invocation: 'I invoke thee, Phul, spirit of 7 provinces, governor of the Moon. By the silver light, I call thy fluid wisdom.',
        desc: 'Phul is the Guardian of the Moon, presiding over the cycles of the sublunary world, the tides, and the subconscious.'
    }
};

/**
 * ARBATEL_DATA: Authentic 49 Aphorisms.
 */
const ARBATEL_DATA = {
    aphorisms: {
        1: "Whosoever would know Secrets, let him know how to keep secret things secretly; and to reveal those things that are to be revealed, and to seal those things which are to be sealed.",
        2: "In all things call upon the Name of the Lord: and without prayer unto God through his onely-begotten son, do not thou undertake to do or think any thing.",
        3: "Live to thy self, and the Muses: avoid the friendship of the Multitude: be thou covetous of time, beneficial to all men.",
        4: "Be obedient to good Admonitions: avoid all procrastination: accustom thy self to Contancie and Gravity, both in thy words and deeds.",
        5: "Thou shalt love the Lord thy God with all thy heart, and with all thy strength, and thy neighbour as thy self.",
        6: "Whatsoever thou hast learned, frequently repeat, and fix the same in thy minde: and learn much, but not many things.",
        7: "Call upon me in the day of trouble, and I will hear thee, and thou shalt glorifie me, saith the Lord. For all Ignorance is tribulation of the minde.",
        8: "God appointeth names to things or persons, and with them hath distributed certain powers and offices out of his treasures.",
        9: "That is the chiefest wisdom, which is from God; and next, that which is in spiritual creatures; afterwards, in corporal creatures; fourthly, in Nature.",
        10: "God the Father Almighty teacheth us what is profitable, and what not; what we are to avoid, and what we are to embrace.",
        11: "A number of Four is Pythagorical, and the first Quadrate; therefore here let us place the foundation of all wisdom.",
        12: "There is no other maner of restoring these Arts, then by the doctrine of the holy Spirits of God; because true faith cometh by hearing.",
        13: "The Lord liveth; and all things which live, do live in him. He therefore knoweth the true strength and nature of things.",
        14: "Thy soul liveth for ever, through him that hath created thee: call therefore upon the Lord thy God, and him onely shalt thou serve.",
        15: "They are called Olympick spirits, which do inhabit in the firmament, and in the stars of the firmament: and the office of these spirits is to declare Destinies.",
        16: "There are seven different governments of the Spirits of Olympus, by whom God hath appointed the whole frame and universe of this world to be governed.",
        17: "Magically the Princes of the seven Governments are called simply, in that time, day and hour wherein they rule visibly or invisibly.",
        18: "Pray for a constant faith, and God will bring to pass all things in due season.",
        19: "Olympus and the inhabitants thereof, do of their own accord offer themselves to men in the forms of Spirits.",
        20: "All things are possible to them that believe them, and are willing to receive them; but to the incredulous and unwilling, all things are unpossible.",
        21: "When you would call any of the Olympick Spirits, observe the rising of the Sun that day, and of what nature the Spirit is which you desire.",
        22: "We call that a secret, which no man can attain unto by humane industry without revelation; which Science lieth obscured, hidden by God in the creature.",
        23: "Make a beginning of the nature of the secret, either by a Spirit in the form of a person, or by vertues separate.",
        24: "The greatest secrets are number seven: curing all diseases, prolonging life, obedience of creatures, knowledge of all things, self-governance, knowing God, and regeneration.",
        25: "The true and onely way to all secrets, is to have recourse unto God the Author of all good.",
        26: "There is another way which is more common, that secrets may be revealed unto thee also, when thou art unwitting thereof.",
        27: "The Oriental secret is the study of all wisdom; The West, of strength; The South, of tillage; The North, of more rigid life.",
        28: "Because all good is from God, who is onely good, those things which we would obtain of him, we ought to seek them by prayer.",
        29: "There is nothing done, whether good or evil, without a certain and determinate order and government.",
        30: "They which desire riches, glory of this world, Magistracy, honours, dignities magically, if they endeavour diligently after them, they shall obtain them.",
        31: "Call the Prince of the Kingdom, and lay a command upon him, and command what thou wilt, and it shall be done.",
        32: "The Lords of the Prince of a Kingdom do bestow the lesser Magistracies.",
        33: "He who coveteth contemptible dignities, as riches alone, let him call the Prince of riches, or one of his Lords.",
        34: "All manner of evocation is of the same kinde and form, and this way was familiar of old time to the Sibyls and chief Priests.",
        35: "The humane understanding is the onely effecter of all wonderful works, so that it be joyned to any Spirit.",
        36: "Care is to be taken, that experiments be not mixed with experiments; but that every one be onely simple and several.",
        37: "Order, Reason and Means, are the three things which do easily render all learning aswell of the visible as invisible creatures.",
        38: "Magick is twofold; the one is of God, which he bestoweth on the creatures of light; the other also is of God, but as it is the gift for the creatures of darkness.",
        39: "There is a seven-fold preparation to learn the Magick Art: knowledge of God, self-knowledge, worship in spirit, understanding one's calling, vigilance, faith, and justice.",
        40: "When the Magician determineth to do any incorporeal thing, let him govern himself according to the seven subsequent laws.",
        41: "Him then we count to be a Magician, to whom by the grace of God, the spiritual essences do serve.",
        42: "A Magitian is a person predestinated to this work from his mothers wombe; neither let him assume any such great things unless called divinely.",
        43: "The Magitian of God, which signifies a wise man of God, or one informed of God, is led forth by the hand of God unto all everlasting good.",
        44: "The passage from the common life of man unto a Magical life, is no other but a sleep, from that life; and an awaking to this life.",
        45: "The greatest precept of Magic is, to know what every man ought to receive for his use from the assisting Spirit, and what to refuse.",
        46: "There is nothing so much becometh a man, as constancy in his words and deeds. Even as every one governeth himself, so he allureth Spirits.",
        47: "He that is faithfully conversant in his vocation, shall have also the Spirits constant companions of his desires.",
        48: "All Magick is a revelation of Spirits of that kinde, of which sort the Magick is. There is nothing whereof any one may glory.",
        49: "The fear of God is the beginning of all wisdom, and the profit of all Magick; for obedience to the will of God followeth the fear of God."
    }
};


// ═══════════════════════════════════════════════════════════
// 3b. LUNAR MANSIONS (Arabic / Picatrix)
// ═══════════════════════════════════════════════════════════

const LUNAR_MANSIONS = [
    { id: 1, name: 'Al-Sharatain', meaning: 'The Two Signs', advice: 'Good for travel and taking medicine. Bad for marriage or partnerships.', img: 'A black man with his hair wrapped.' },
    { id: 2, name: 'Al-Butain', meaning: 'The Belly', advice: 'Good for finding treasure and buying captives. Hinders marriage.', img: 'A King crowned.' },
    { id: 3, name: 'Al-Thurayya', meaning: 'The Pleiades', advice: 'Good for hunting, alchemy, and planting. Safe for sea travel.', img: 'A woman with her right hand over her head.' },
    { id: 4, name: 'Al-Dabaran', meaning: 'The Follower', advice: 'Destruction and hindrance. Good for hostility, bad for love.', img: 'A soldier on a horse, holding a serpent.' },
    { id: 5, name: 'Al-Haq\'ah', meaning: 'The White Spot', advice: 'Good for artistic work, children, and social standing. Neutral for travel.', img: 'A head of a man.' },
    { id: 6, name: 'Al-Han\'ah', meaning: 'The Scar', advice: 'Excellent for love, friendship, and hunting. Bad for besieging cities.', img: 'Two images facing each other.' },
    { id: 7, name: 'Al-Dira', meaning: 'The Forearm', advice: 'Good for gain, profit, and sowing. Bad for law and government.', img: 'A man praying, hands raised.' },
    { id: 8, name: 'Al-Nathrah', meaning: 'The Gap', advice: 'Victory, love, and friendship. Good for travelers.', img: 'Ranking eagle or head of an eagle.' },
    { id: 9, name: 'Al-Tarf', meaning: 'The Gaze', advice: 'Causes hindrance and illness. Bad for most undertakings.', img: 'A man covering his eyes (or private parts).' },
    { id: 10, name: 'Al-Jabhah', meaning: 'The Forehead', advice: 'Good for healing, love, and building. Strengthens buildings.', img: 'Head of a lion.' },
    { id: 11, name: 'Al-Zubrah', meaning: 'The Mane', advice: 'Respect, reverence, and trade. Good for travelers and captives.', img: 'A man riding a lion, holding its ear.' },
    { id: 12, name: 'Al-Sarfah', meaning: 'The Changer', advice: 'Separation and agriculture. Good for harvest, bad for new friendship.', img: 'A man holding a dragon.' },
    { id: 13, name: 'Al-Awwa', meaning: 'The Barker', advice: 'Benevolence and love. Good for voyages and freeing captives.', img: 'A man holding a ram.' },
    { id: 14, name: 'Al-Simak', meaning: 'The Unarmed', advice: 'Marital love and healing. Bad for travel.', img: 'A dog with a tail in its mouth.' },
    { id: 15, name: 'Al-Ghafr', meaning: 'The Covering', advice: 'Good for digging, finding treasure, and magic. Hides things.', img: 'A man sitting with a scroll.' },
    { id: 16, name: 'Al-Zubana', meaning: 'The Claws', advice: 'Hinders travel and marriage. Good for stock-breeding.', img: 'A man making a sale.' },
    { id: 17, name: 'Al-Iklil', meaning: 'The Crown', advice: 'Friendship and love. Protects from thieves. Good for building.', img: 'A monkey holding its hands to its shoulders.' },
    { id: 18, name: 'Al-Qalb', meaning: 'The Heart', advice: 'Discord and conspiracy. Bad for most things except building.', img: 'A snake holding its tail above its head.' },
    { id: 19, name: 'Al-Shaulah', meaning: 'The Sting', advice: 'Hunting and besieging towns. Good for planting.', img: 'A woman holding her hands to her face.' },
    { id: 20, name: 'Al-Na\'am', meaning: 'The Ostriches', advice: 'Taming animals and keeping captives. Good for hunting.', img: 'A centaur showing a mirror to a woman.' },
    { id: 21, name: 'Al-Baldah', meaning: 'The City', advice: 'Building, harvest, and gain. Good for travel.', img: 'A man with two heads.' },
    { id: 22, name: 'Sa\'d al-Dhabih', meaning: 'Luck of the Slaughterer', advice: 'Healing and escaping. Good for medicine.', img: 'A man with wings.' },
    { id: 23, name: 'Sa\'d Bula', meaning: 'Luck of the Swallower', advice: 'Divorce and separation. Good for healing.', img: 'A cat head.' },
    { id: 24, name: 'Sa\'d al-Su\'ud', meaning: 'Luck of Lucks', advice: 'Married love and victory. Good for all things.', img: 'A woman nursing a child.' },
    { id: 25, name: 'Sa\'d al-Akhbiyah', meaning: 'Luck of Tents', advice: 'Siege and vengeance. Bad for pregnancy.', img: 'A man planting.' },
    { id: 26, name: 'Al-Fargh al-Awwal', meaning: 'The First Spout', advice: 'Love and protection. Good for trade and travel.', img: 'A woman washing her hair.' },
    { id: 27, name: 'Al-Fargh al-Thani', meaning: 'The Second Spout', advice: 'Trade, harvest, and commerce. Bad for building.', img: 'A winged fish.' },
    { id: 28, name: 'Batn al-Hut', meaning: 'Belly of the Fish', advice: 'Trade, marriage, and harvest. Good for river travel.', img: 'A fish holding a colored stone.' }
];

// ═══════════════════════════════════════════════════════════
// 3c. NAVAGRAHA
// ═══════════════════════════════════════════════════════════

// Vedic planetary data (Navagraha)
const NAVAGRAHA = {
    Sun: { vedic: 'Surya', sanskrit: 'सूर्य', mantra: 'Om Suryaya Namaha', mantranscription: 'Ohm SOOR-yah-yuh Nah-mah-hah', day: 'Ravivara (Sunday)', gemstone: 'Ruby', metal: 'Gold', element: 'Fire', direction: 'East' },
    Moon: { vedic: 'Chandra', sanskrit: 'चन्द्र', mantra: 'Om Chandraya Namaha', mantranscription: 'Ohm CHAN-drah-yuh Nah-mah-hah', day: 'Somavara (Monday)', gemstone: 'Pearl', metal: 'Silver', element: 'Water', direction: 'Northwest' },
    Mars: { vedic: 'Mangala', sanskrit: 'मंगल', mantra: 'Om Mangalaya Namaha', mantranscription: 'Ohm Mahn-gah-LAH-yuh Nah-mah-hah', day: 'Mangalavara (Tuesday)', gemstone: 'Red Coral', metal: 'Copper', element: 'Fire', direction: 'South' },
    Mercury: { vedic: 'Budha', sanskrit: 'बुध', mantra: 'Om Budhaya Namaha', mantranscription: 'Ohm BOO-dhah-yuh Nah-mah-hah', day: 'Budhavara (Wednesday)', gemstone: 'Emerald', metal: 'Bronze', element: 'Earth', direction: 'North' },
    Jupiter: { vedic: 'Guru', sanskrit: 'गुरु', mantra: 'Om Brihaspataye Namaha', mantranscription: 'Ohm Bree-hahs-PAH-tah-yeh Nah-mah-hah', day: 'Guruvara (Thursday)', gemstone: 'Yellow Sapphire', metal: 'Gold', element: 'Ether', direction: 'Northeast' },
    Venus: { vedic: 'Shukra', sanskrit: 'शुक्र', mantra: 'Om Shukraya Namaha', mantranscription: 'Ohm SHOO-krah-yuh Nah-mah-hah', day: 'Shukravara (Friday)', gemstone: 'Diamond', metal: 'Silver', element: 'Water', direction: 'Southeast' },
    Saturn: { vedic: 'Shani', sanskrit: 'शनि', mantra: 'Om Shanaischaraya Namaha', mantranscription: 'Ohm Shah-naihs-CHAH-rah-yuh Nah-mah-hah', day: 'Shanivara (Saturday)', gemstone: 'Blue Sapphire', metal: 'Iron', element: 'Air', direction: 'West' }
};

// ═══════════════════════════════════════════════════════════
// 4. APPLICATION STATE
// ═══════════════════════════════════════════════════════════

let angelsData = [];
let currentLocation = { lat: 44.7866, lng: 20.4489, name: 'Belgrade, Serbia' };
let audioCtx = null;
let userProfile = null; // { name, birthDate, birthTime, birthLat, birthLng, natalSun, natalMoon, natalAngel, natalNakshatra }
let isSpeaking = false;

// ═══════════════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════════
// 4b. USER PROFILE & NATAL CALCULATION
// ═══════════════════════════════════════════════════════════

function loadProfile() {
    const saved = localStorage.getItem('divine_timing_profile');
    if (saved) {
        userProfile = JSON.parse(saved);
        // Re-calculate derived data in case logic changes, or just trust storage?
        // Better to re-calc to ensure sync with latest code
        const date = new Date(userProfile.birthDate + 'T' + userProfile.birthTime);
        const natalData = calculateNatalData(date);
        userProfile = { ...userProfile, ...natalData };
        console.log("Loaded Profile:", userProfile);

        // Apply Theme
        applyElementalTheme(userProfile.natalSign?.element);
    }
}

function applyElementalTheme(element) {
    document.body.classList.remove('theme-fire', 'theme-water', 'theme-air', 'theme-earth');
    if (element) {
        document.body.classList.add(`theme-${element.toLowerCase()}`);
    }
}

function saveProfile(data) {
    // data: { name, birthDate, birthTime, birthLat, birthLng, birthLocationStep }
    const date = new Date(data.birthDate + 'T' + data.birthTime);
    const natalData = calculateNatalData(date);

    userProfile = {
        ...data,
        ...natalData
    };

    localStorage.setItem('divine_timing_profile', JSON.stringify(userProfile));

    // Apply Theme Immediately
    applyElementalTheme(userProfile.natalSign?.element);

    updateUI(); // Refresh to show personalization

    alert(`Profile saved! Your Natal Angel is ${userProfile.natalAngel?.name} and Nakshatra is ${userProfile.natalNakshatra?.name}.`);
}

function calculateNatalData(date) {
    const sunLong = getSunLongitude(date);
    const moonLong = getMoonLongitude(date); // Tropical moon? 
    // Wait, getMoonLongitude in this engine seems to be Sidereal or simplified? 
    // Line 300: 218.316 + ... This is likely Mean Longitude (Tropical). 
    // Nakshatras need Sidereal. 
    // We need an Ayanamsa (precession) correction.
    // Approx Ayanamsa for 2000 is ~24 degrees.
    // Rate: 50.29 arcseconds/year.
    const j2000 = new Date(Date.UTC(2000, 0, 1, 12, 0, 0));
    const days = (date - j2000) / 86400000;
    const ayanamsa = 23.85 + (days * 50.29 / 3600);

    let siderealMoon = moonLong - ayanamsa;
    if (siderealMoon < 0) siderealMoon += 360;

    // Angel (Solar, Tropical)
    // 72 angels cover 360 degrees (5 degrees each).
    // Angel 1 starts at 0 Aries (Tropical?). Yes, typically.
    // getActiveAngel(sunLong) works for this.
    const angel = getActiveAngel(sunLong);

    // Nakshatra (Lunar, Sidereal)
    // 27 nakshatras, 13.333 degrees each.
    // getCurrentNakshatra uses getMoonLongitude which is currently... simplistic.
    // Let's use the local nakshatra calculation but with our sidereal moon.
    const nakIdx = Math.floor(siderealMoon / 13.333333);
    const nakshatra = NAKSHATRAS[Math.min(nakIdx, 26)];

    // Lunar Mansion (Lunar, Tropical)
    // 28 mansions, 12.857 degrees each.
    const manIdx = Math.floor(moonLong / 12.857143);
    const mansion = LUNAR_MANSIONS[Math.min(manIdx, 27)];

    // Zodiac Sign (Solar, Tropical)
    const sign = getZodiacSign(sunLong);

    return {
        natalSun: sunLong,
        natalMoon: siderealMoon, // sidereal for Nakshatra
        natalMoonTropical: moonLong, // tropical for Mansion
        natalAngel: angel,
        natalNakshatra: nakshatra,
        natalMansion: mansion,
        natalSign: sign // { name, element, ruler ... }
    };
}

function getZodiacSign(lng) {
    // defined by start/end in ZODIAC_SIGNS
    // Or just math: floor(lng / 30)
    const idx = Math.floor(lng / 30);
    return ZODIAC_SIGNS[Math.min(idx, 11)];
}

function getLunarMansion(moonLong) {
    const idx = Math.floor(moonLong / 12.857143);
    return LUNAR_MANSIONS[Math.min(idx, 27)];
}

// ═══════════════════════════════════════════════════════════
// 5. ASTRONOMICAL ENGINE (SunCalc precision)
// ═══════════════════════════════════════════════════════════

/**
 * Get sunrise/sunset using SunCalc (loaded via CDN).
 * Falls back to a proper solar equation if SunCalc unavailable.
 */
function getSunriseSunset(date, lat, lng) {
    if (typeof SunCalc !== 'undefined') {
        const times = SunCalc.getTimes(date, lat, lng);
        return { sunrise: times.sunrise, sunset: times.sunset };
    }
    // Fallback: NOAA-style sunrise/sunset approximation (latitude-aware)
    return calcSunriseSunsetFallback(date, lat, lng);
}

/**
 * Latitude-aware sunrise/sunset using simplified NOAA solar equations.
 * Accurate to ~5 minutes for most inhabited latitudes.
 */
function calcSunriseSunsetFallback(date, lat, lng) {
    const RAD = Math.PI / 180;
    const DEG = 180 / Math.PI;
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();

    // Day of year
    const N1 = Math.floor(275 * month / 9);
    const N2 = Math.floor((month + 9) / 12);
    const N3 = 1 + Math.floor((year - 4 * Math.floor(year / 4) + 2) / 3);
    const N = N1 - (N2 * N3) + day - 30;

    // Sun's mean anomaly
    const M = (0.9856 * N) - 3.289;

    // Sun's true longitude
    let L = M + (1.916 * Math.sin(M * RAD)) + (0.020 * Math.sin(2 * M * RAD)) + 282.634;
    L = ((L % 360) + 360) % 360;

    // Sun's right ascension
    let RA = DEG * Math.atan(0.91764 * Math.tan(L * RAD));
    RA = ((RA % 360) + 360) % 360;
    const Lquad = Math.floor(L / 90) * 90;
    const RAquad = Math.floor(RA / 90) * 90;
    RA = RA + (Lquad - RAquad);
    RA = RA / 15; // to hours

    // Sun's declination
    const sinDec = 0.39782 * Math.sin(L * RAD);
    const cosDec = Math.cos(Math.asin(sinDec));

    // Zenith = 90.833 (official sunrise/sunset accounting for refraction)
    const cosH = (Math.cos(90.833 * RAD) - (sinDec * Math.sin(lat * RAD))) / (cosDec * Math.cos(lat * RAD));

    // Clamp for polar regions
    const cosHClamped = Math.max(-1, Math.min(1, cosH));

    // Sunrise
    const Hrise = 360 - DEG * Math.acos(cosHClamped);
    const Trise = Hrise / 15 + RA - (0.06571 * N) - 6.622;
    let UTrise = ((Trise - lng / 15) % 24 + 24) % 24;

    // Sunset
    const Hset = DEG * Math.acos(cosHClamped);
    const Tset = Hset / 15 + RA - (0.06571 * N) - 6.622;
    let UTset = ((Tset - lng / 15) % 24 + 24) % 24;

    // Convert UT hours to local Date
    const tzOffset = -date.getTimezoneOffset() / 60; // browser TZ offset in hours
    const localRise = UTrise + tzOffset;
    const localSet = UTset + tzOffset;

    const sunrise = new Date(date);
    sunrise.setHours(Math.floor(localRise), Math.round((localRise % 1) * 60), 0, 0);
    const sunset = new Date(date);
    sunset.setHours(Math.floor(localSet), Math.round((localSet % 1) * 60), 0, 0);

    return { sunrise, sunset };
}

/**
 * Calculate planetary hour using precise sunrise/sunset.
 */
function calculatePlanetaryHour(now) {
    const todaySun = getSunriseSunset(now, currentLocation.lat, currentLocation.lng);
    const dayOfWeek = now.getDay();
    const dayRuler = DAY_RULERS[dayOfWeek];
    const isDay = now >= todaySun.sunrise && now < todaySun.sunset;

    let hourDuration, periodStart, sequenceStartPlanet;

    if (isDay) {
        hourDuration = (todaySun.sunset - todaySun.sunrise) / 12;
        periodStart = todaySun.sunrise;
        sequenceStartPlanet = dayRuler;
    } else {
        let effectiveSunset, effectiveNextSunrise;
        if (now < todaySun.sunrise) {
            // After midnight, before sunrise — we are in last night's period
            const yesterday = new Date(now); yesterday.setDate(yesterday.getDate() - 1);
            effectiveSunset = getSunriseSunset(yesterday, currentLocation.lat, currentLocation.lng).sunset;
            effectiveNextSunrise = todaySun.sunrise;
            // Night ruler starts from yesterday's day ruler + 12 hours in Chaldean
            const yDayRuler = DAY_RULERS[yesterday.getDay()];
            const idx = CHALDEAN_ORDER.indexOf(yDayRuler);
            sequenceStartPlanet = CHALDEAN_ORDER[(idx + 5) % 7]; // night starts planet after 12th day hour
        } else {
            effectiveSunset = todaySun.sunset;
            const tomorrow = new Date(now); tomorrow.setDate(tomorrow.getDate() + 1);
            effectiveNextSunrise = getSunriseSunset(tomorrow, currentLocation.lat, currentLocation.lng).sunrise;
            const idx = CHALDEAN_ORDER.indexOf(dayRuler);
            sequenceStartPlanet = CHALDEAN_ORDER[(idx + 5) % 7];
        }
        hourDuration = (effectiveNextSunrise - effectiveSunset) / 12;
        periodStart = effectiveSunset;
    }

    const elapsed = now - periodStart;
    const hourIndex = Math.max(0, Math.min(11, Math.floor(elapsed / hourDuration)));
    const startIdx = CHALDEAN_ORDER.indexOf(sequenceStartPlanet);
    const rulingPlanet = CHALDEAN_ORDER[(startIdx + hourIndex) % 7];
    const hourStart = new Date(periodStart.getTime() + hourIndex * hourDuration);
    const hourEnd = new Date(periodStart.getTime() + (hourIndex + 1) * hourDuration);
    const progress = Math.max(0, Math.min(1, (now - hourStart) / (hourEnd - hourStart)));

    return { planet: rulingPlanet, number: hourIndex + 1, start: hourStart, end: hourEnd, isDay, progress };
}

/**
 * Approximate Sun ecliptic longitude (0-360).
 */
function getSunLongitude(date) {
    if (typeof SunCalc !== 'undefined') {
        const pos = SunCalc.getPosition(date, currentLocation.lat, currentLocation.lng);
        // SunCalc doesn't directly give ecliptic longitude; use day-of-year method instead
    }
    const start = new Date(date.getFullYear(), 0, 0);
    const diff = date - start;
    const dayOfYear = diff / 86400000;
    let lng = (dayOfYear - 80) * 0.9856;
    if (lng < 0) lng += 360;
    return lng % 360;
}

/**
 * Approximate Moon ecliptic longitude (0-360) for Nakshatra calculation.
 * Uses a simplified mean-motion model. Each Nakshatra spans 13°20' (13.333°).
 */
function getMoonLongitude(date) {
    // J2000 epoch: Jan 1.5, 2000
    const j2000 = new Date(Date.UTC(2000, 0, 1, 12, 0, 0));
    const daysSinceJ2000 = (date - j2000) / 86400000;
    // Mean lunar longitude (simplified): L = 218.316 + 13.176396 * d (degrees)
    let moonLng = (218.316 + 13.176396 * daysSinceJ2000) % 360;
    if (moonLng < 0) moonLng += 360;
    return moonLng;
}

/**
 * Get active angel for solar degree.
 */
function getActiveAngel(sunLong) {
    if (!angelsData.length) return null;
    const num = Math.floor(sunLong / 5) + 1;
    return angelsData.find(a => a.number === num) || angelsData[0];
}

/**
 * Get current Nakshatra from Moon longitude.
 */
function getCurrentNakshatra(date) {
    const moonLng = getMoonLongitude(date);
    const idx = Math.floor(moonLng / 13.333333);
    return NAKSHATRAS[Math.min(idx, 26)];
}

/**
 * Get approximate planetary longitude for classical planets.
 */
function getPlanetaryLongitude(planet, date) {
    if (planet === 'Sun') return getSunLongitude(date);
    if (planet === 'Moon') return getMoonLongitude(date);

    const data = PLANET_EPHEMERIS_BASE[planet];
    if (!data) return 0;

    // Days since J2000 (approx)
    const day = (date.getTime() - new Date(2000, 0, 1).getTime()) / (1000 * 60 * 60 * 24);
    let lng = (data.epoch + (360 / data.period) * day) % 360;
    return (lng + 360) % 360;
}

/**
 * Find Zodiac sign from longitude.
 */
function getZodiacSign(lng) {
    const angle = (lng + 360) % 360;
    return ZODIAC_SIGNS.find(s => angle >= s.start && angle < s.end) || ZODIAC_SIGNS[0];
}

/**
 * Calculate Essential Dignity score for a planet.
 */
function getEssentialDignity(planet, date) {
    const lng = getPlanetaryLongitude(planet, date);
    const sign = getZodiacSign(lng);

    let score = 0;
    let status = "Peregrine (Neutral)";

    if (sign.ruler === planet) {
        score = 5;
        status = "Domicile (Strongest)";
    } else if (sign.exaltation === planet) {
        score = 4;
        status = "Exalted (Highly Auspicious)";
    } else if (sign.detriment === planet) {
        score = -5;
        status = "Detriment (Debilitated)";
    } else if (sign.fall === planet) {
        score = -4;
        status = "Fall (Challenged)";
    }

    return { score, status, sign: sign.name };
}

/**
 * Calculate Lunar Phase and return Waxing/Waning status.
 */
function getLunarPhaseData(date) {
    const sunLng = getSunLongitude(date);
    const moonLng = getMoonLongitude(date);
    let diff = (moonLng - sunLng + 360) % 360;

    const isWaxing = diff < 180;
    const illumination = (1 - Math.cos(diff * (Math.PI / 180))) / 2;

    let phaseName = "";
    if (diff < 45) phaseName = "New Moon / Waxing Crescent";
    else if (diff < 90) phaseName = "First Quarter";
    else if (diff < 135) phaseName = "Waxing Gibbous";
    else if (diff < 180) phaseName = "Full Moon";
    else if (diff < 225) phaseName = "Waning Gibbous";
    else if (diff < 270) phaseName = "Last Quarter";
    else phaseName = "Waning Crescent";

    return { isWaxing, illumination, phaseName };
}

/**
 * Check if a planet is Retrograde (simplified).
 */
function getRetrogradeStatus(planet, date) {
    if (planet === 'Sun' || planet === 'Moon') return false;
    const l1 = getPlanetaryLongitude(planet, new Date(date.getTime() - 24 * 3600000));
    const l2 = getPlanetaryLongitude(planet, date);
    // Handle wrap-around at 360
    let diff = l2 - l1;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    return diff < 0;
}

/**
 * Simplified Ascendant calculation based on Sidereal Time.
 */
function getAscendant(date, lat, lng) {
    // Days since J2000
    const d = (date.getTime() - new Date(2000, 0, 1).getTime()) / (1000 * 3600 * 24);
    // Local Sidereal Time (approx)
    const LST = (100.46 + 0.985647 * d + lng + 15 * (date.getUTCHours() + date.getUTCMinutes() / 60)) % 360;
    const RAD = Math.PI / 180;
    const obliq = 23.439 * RAD;
    const LST_RAD = LST * RAD;
    const lat_RAD = lat * RAD;

    // Simplified Asc formula
    const asc_RAD = Math.atan2(Math.cos(LST_RAD), - (Math.sin(LST_RAD) * Math.cos(obliq) + Math.tan(lat_RAD) * Math.sin(obliq)));
    let asc_DEG = (asc_RAD * 180 / Math.PI + 360) % 360;
    return getZodiacSign(asc_DEG);
}

/**
 * Check for Combustion (within 8.5 deg of Sun) or Cazimi (within 0.28 deg).
 */
function checkCazimiCombustion(planet, date) {
    if (planet === 'Sun') return { status: 'Source', score: 0 };
    const pLng = getPlanetaryLongitude(planet, date);
    const sLng = getSunLongitude(date);
    let diff = Math.abs(pLng - sLng);
    if (diff > 180) diff = 360 - diff;

    if (diff < 0.283) return { status: 'Cazimi (Divine Miracle)', score: 10 };
    if (diff < 8.5) return { status: 'Combust (Severely Weakened)', score: -8 };
    if (diff < 17) return { status: 'Under Sun Beams (Weakened)', score: -4 };
    return { status: 'Free from Sun', score: 0 };
}

/**
 * Check if Moon is in Via Combusta (15 Lib to 15 Sco).
 */
function checkViaCombusta(date) {
    const mLng = getMoonLongitude(date);
    // 15 Libra = 195, 15 Scorpio = 225
    if (mLng >= 195 && mLng <= 225) return true;
    return false;
}

/**
 * Get Vedic Friendship multiplier.
 */
function getVedicFriendship(p1, p2) {
    if (p1 === p2) return 1.5; // Self-resonance
    const matrix = PLANETARY_FRIENDSHIPS[p1];
    if (!matrix) return 1.0;
    if (matrix.friends.includes(p2)) return 1.3;
    if (matrix.enemies.includes(p2)) return 0.7;
    return 1.0;
}

// ═══════════════════════════════════════════════════════════
// 6. AUDIO ENGINE (Web Speech API + Oscillator tones)
// ═══════════════════════════════════════════════════════════

/**
 * Speak text aloud using Web Speech API.
 * @param {string} text - Text to speak
 * @param {string} lang - BCP47 language tag, e.g. 'he-IL', 'sa-IN', 'la'
 * @param {number} rate - Speed (0.5 = slow, 1 = normal)
 */
function speakText(text, lang = 'en-US', rate = 0.85) {
    if (!('speechSynthesis' in window)) {
        console.warn('Web Speech API not supported');
        return Promise.resolve();
    }
    return new Promise((resolve) => {
        window.speechSynthesis.cancel(); // stop any current speech
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = lang;
        utter.rate = rate;
        utter.pitch = 0.9;
        utter.volume = 1.0;

        // Try to pick a voice for the language
        const voices = window.speechSynthesis.getVoices();
        const match = voices.find(v => v.lang.startsWith(lang.split('-')[0]));
        if (match) utter.voice = match;

        utter.onend = resolve;
        utter.onerror = resolve;
        window.speechSynthesis.speak(utter);
    });
}

/**
 * Play a resonant meditation tone.
 */
function playMeditationTone(frequency = 432, durationSec = 3) {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    // Add subtle harmonics for richness
    const osc2 = audioCtx.createOscillator();
    const gain2 = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.value = frequency;

    osc2.type = 'sine';
    osc2.frequency.value = frequency * 2; // Octave above

    gain.gain.setValueAtTime(0, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.3, audioCtx.currentTime + 0.1);
    gain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + durationSec);

    gain2.gain.setValueAtTime(0, audioCtx.currentTime);
    gain2.gain.linearRampToValueAtTime(0.05, audioCtx.currentTime + 0.5);
    gain2.gain.linearRampToValueAtTime(0, audioCtx.currentTime + durationSec);

    osc.connect(gain);
    osc2.connect(gain2);
    gain.connect(audioCtx.destination);
    gain2.connect(audioCtx.destination);

    osc.start();
    osc2.start();
    osc.stop(audioCtx.currentTime + durationSec);
    osc2.stop(audioCtx.currentTime + durationSec);
}

// Planetary resonance frequencies (based on Hans Cousto planetary octaves)
const PLANET_FREQUENCIES = {
    Sun: 126.22,
    Moon: 210.42,
    Mars: 144.72,
    Mercury: 141.27,
    Jupiter: 183.58,
    Venus: 221.23,
    Saturn: 147.85,
    Earth: 194.18,
    EarthYear: 136.10, // OM tone
    Uranus: 207.36,
    Neptune: 211.44,
    Pluto: 140.25
};

// Alchemical Metal Resonance Frequencies (Material Vibrations)
// These are distinct from the planetary orbital octaves.
const ALCHEMICAL_METAL_FREQUENCIES = {
    Sun: 316.0,  // Gold
    Moon: 376.0, // Silver
    Mars: 416.0, // Iron
    Venus: 464.0, // Copper
    Mercury: 141.27, // Quicksilver (shared with planet spin)
    Jupiter: 183.58, // Tin (planetary link)
    Saturn: 147.85  // Lead (planetary link)
};

// ═══════════════════════════════════════════════════════════
// 11. AUDIO MAPPING (Fixes for Data Offset/Naming)
// ═══════════════════════════════════════════════════════════

const ANGEL_AUDIO_FILES = {
    "1": "Prononciation_01Vehuiah.mp3",
    "2": "Prononciation_02Jeliel.mp3",
    "3": "Prononciation_03Sitael.mp3",
    "4": "Prononciation_04Elemiah.mp3",
    "5": "Prononciation_05Mahasiah.mp3",
    "6": "Prononciation_06Lelahel.mp3",
    "7": "Prononciation_07Achaiah.mp3",
    "8": "Prononciation_08Cahetel.mp3",
    "9": "Prononciation_09Haziel.mp3",
    "10": "Prononciation_10Aladiah.mp3",
    "11": "Prononciation_11Lauviah.mp3",
    "12": "Prononciation_12Hahaiah.mp3",
    "13": "Prononciation_13Iezalel.mp3",
    "14": "Prononciation_14Mebahel.mp3",
    "15": "Prononciation_15Hariel.mp3",
    "16": "Prononciation_16Hekamiah.mp3",
    "17": "Prononciation_17Lauviah.mp3",
    "18": "Prononciation_18Caliel.mp3",
    "19": "Prononciation_19Leuviah.mp3",
    "20": "Prononciation_20Pahaliah.mp3",
    "21": "Prononciation_21Nelkhael.mp3",
    "22": "Prononciation_22Yeiayel.mp3",
    "23": "Prononciation_23Melahel.mp3",
    "24": "Prononciation_24Haheuiah.mp3",
    "25": "Prononciation_25Nith-Haiah.mp3",
    "26": "Prononciation_26Haaiah.mp3",
    "27": "Prononciation_27Yerathel.mp3",
    "28": "Prononciation_28Seheiah.mp3",
    "29": "Prononciation_29Reiyel.mp3",
    "30": "Prononciation_30Omael.mp3",
    "31": "Prononciation_31Lecabel.mp3",
    "32": "Prononciation_32Vasariah.mp3",
    "33": "Prononciation_33Yehuiah.mp3",
    "34": "Prononciation_34Lehahiah.mp3",
    "35": "Prononciation_35Chavakhiah.mp3",
    "36": "Prononciation_36Menadel.mp3",
    "37": "Prononciation_37Aniel.mp3",
    "38": "Prononciation_39Rehael.mp3",
    "39": "Prononciation_40Ieiazel.mp3",
    "40": "Prononciation_41Hahahel.mp3",
    "41": "Prononciation_42Mikael.mp3",
    "42": "Prononciation_43Veuliah.mp3",
    "43": "Prononciation_44Yelahiah.mp3",
    "44": "Prononciation_45Sealiah.mp3",
    "45": "Prononciation_46Ariel.mp3",
    "46": "Prononciation_47Asaliah.mp3",
    "47": "Prononciation_49Vehuel.mp3",
    "48": "Prononciation_50Daniel.mp3",
    "49": "Prononciation_51Hahasiah.mp3",
    "50": "Prononciation_52Imamiah.mp3",
    "51": "Prononciation_53Nanael.mp3",
    "52": "Prononciation_52Imamiah.mp3",
    "53": "Prononciation_54Nithael.mp3",
    "54": "Prononciation_55Mebahiah.mp3",
    "55": "Prononciation_56Poyel.mp3",
    "56": "Prononciation_57Nemamiah.mp3",
    "57": "Prononciation_58Yeialel.mp3",
    "58": "Prononciation_59Harahel.mp3",
    "59": "Prononciation_60Mitzrael.mp3",
    "60": "Prononciation_61Umabel.mp3",
    "61": "Prononciation_60Mitzrael.mp3",
    "62": "Prononciation_63Anauel.mp3",
    "63": "Prononciation_64Mehiel.mp3",
    "64": "Prononciation_65Damabiah.mp3",
    "65": "Prononciation_66Manakel.mp3",
    "66": "Prononciation_67Eyael.mp3",
    "67": "Prononciation_68Habuhiah.mp3",
    "68": "Prononciation_69Rochel.mp3",
    "69": "Prononciation_70Jabamiah.mp3",
    "70": "Prononciation_71Haiaiel.mp3",
    "71": "Prononciation_71Haiaiel.mp3",
    "72": "Prononciation_72Mumiah.mp3"
};

/**
 * Get the local path for an angel's pronunciation audio.
 */
function getAngelAudioPath(angel) {
    if (!angel || !angel.number) return null;

    // Check mapping first (fixes numbering gaps)
    const filename = ANGEL_AUDIO_FILES[angel.number];
    if (filename) return `audio/${filename}`;

    // Fallback logic
    const num = String(angel.number).padStart(2, '0');
    return `audio/Prononciation_${num}${angel.name}.mp3`;
}


/**
 * Play a specific resonance frequency using the AudioContext.
 */
function playResonance(hz) {
    if (isSpeaking) return;
    playMeditationTone(hz, 2);
}

/**
 * Play angel pronunciation audio file.
 */
function playAngelPronunciation(angel, bypassLock = false) {
    return new Promise((resolve) => {
        if (!bypassLock && isSpeaking) {
            resolve();
            return;
        }
        const path = getAngelAudioPath(angel);
        if (!path) {
            resolve();
            return;
        }

        // Visual feedback on play button
        const btn = document.getElementById('play-angel-audio');
        if (btn) btn.classList.add('playing');

        const audio = new Audio(path);

        audio.onended = () => {
            if (btn) btn.classList.remove('playing');
            resolve();
        };

        audio.onerror = () => {
            console.warn("Audio file missing or failed. Falling back to TTS.");
            if (btn) btn.classList.remove('playing');
            // Fallback to speech synth
            speakText(angel.name, 'en-US', 0.8).then(resolve);
        };

        audio.play().catch(err => {
            console.error("Audio playback error:", err);
            speakText(angel.name, 'en-US', 0.8).then(resolve);
        });
    });
}



/**
 * Full invocation: tone + angel name + psalm.
 */
async function playFullInvocation(angel, planet) {
    if (isSpeaking) return;
    isSpeaking = true;
    const btn = document.getElementById('play-psalm');
    btn.innerHTML = '<span class="icon">🔊</span> Playing…';
    btn.classList.add('playing');

    try {
        // 1. Opening resonance tone
        playMeditationTone(PLANET_FREQUENCIES[planet] || 432, 3);
        await sleep(1500);

        // 2. Play angel pronunciation (using mp3 if available, else TTS)
        if (angel && angel.name) {
            await playAngelPronunciation(angel, true);
            await sleep(600);
        }

        // 3. Speak meaning
        if (angel && angel.meaning) {
            const cleanMeaning = angel.meaning.replace(/[\n\r,]+/g, ' ').trim();
            await speakText(cleanMeaning, 'en-US', 0.85);
            await sleep(600);
        }

        // 4. Speak psalm
        if (angel && angel.psalm && angel.psalm.english) {
            await speakText('Psalm ' + angel.psalm.reference + '.', 'en-US', 0.9);
            await sleep(400);
            await speakText(angel.psalm.english, 'en-US', 0.8);
            await sleep(500);
        }

        // 5. Closing tone
        playMeditationTone((PLANET_FREQUENCIES[planet] || 432) * 1.5, 2);
        await sleep(2500);
    } finally {
        isSpeaking = false;
        btn.innerHTML = '<span class="icon">▶</span> Hear Invocation';
        btn.classList.remove('playing');
    }
}

/**
 * Play Vedic mantra invocation.
 */
async function playMantraInvocation(planet) {
    if (isSpeaking) return;
    isSpeaking = true;
    const btn = document.getElementById('view-mantra');
    btn.innerHTML = '🔊 Chanting…';
    btn.classList.add('playing');

    try {
        const graha = NAVAGRAHA[planet];
        const nakshatra = getCurrentNakshatra(new Date());
        playMeditationTone(PLANET_FREQUENCIES[planet] || 432, 4);
        await sleep(1500);
        await speakText(graha.mantra, 'en-US', 0.65);
        await sleep(800);
        await speakText(`Nakshatra: ${nakshatra.name}. Deity: ${nakshatra.deity}. ${nakshatra.purpose}.`, 'en-US', 0.85);
        await sleep(600);
        // Repeat mantra 3 times
        for (let i = 0; i < 3; i++) {
            await speakText(graha.mantra, 'en-US', 0.6);
            await sleep(400);
        }
        playMeditationTone((PLANET_FREQUENCIES[planet] || 432) * 0.5, 3);
        await sleep(3000);
    } finally {
        isSpeaking = false;
        btn.innerHTML = '🕉 Hear Mantra';
        btn.classList.remove('playing');
    }
}

/**
 * Play Hermetic invocation.
 */
async function playHermeticInvocation(planet) {
    if (isSpeaking) return;
    isSpeaking = true;
    const btn = document.getElementById('view-seal');
    btn.innerHTML = '🔊 Invoking…';
    btn.classList.add('playing');
    try {
        const spirit = OLYMPIC_SPIRITS[planet];
        playMeditationTone(PLANET_FREQUENCIES[planet] || 432, 3);
        await sleep(1500);
        await speakText(`${spirit.name}. Olympic Spirit of ${planet}.`, 'en-US', 0.7);
        await sleep(500);
        await speakText(spirit.invocation, 'en-US', 0.8);
        await sleep(500);
        await speakText(`Powers: ${spirit.powers.slice(0, 3).join('. ')}.`, 'en-US', 0.85);
        await sleep(500);
        playMeditationTone((PLANET_FREQUENCIES[planet] || 432) * 2, 2);
        await sleep(2500);
    } finally {
        isSpeaking = false;
        btn.innerHTML = '🔯 Hear Invocation';
        btn.classList.remove('playing');
    }
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

// ═══════════════════════════════════════════════════════════
// 7. MODAL SYSTEM
// ═══════════════════════════════════════════════════════════

function openModal(html) {
    document.getElementById('modal-content').innerHTML = html;
    document.getElementById('modal-overlay').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('modal-overlay').classList.add('hidden');
}

function showAngelModal(angel) {
    if (!angel) return;
    const powersHtml = (angel.powers || []).map(p => `<li>${p}</li>`).join('');
    const corr = angel.correspondences || {};
    openModal(`
        <div class="modal-header-actions">
            <h2 class="modal-title">Angel ${angel.name}</h2>
            <button id="play-angel-audio" class="audio-play-btn" onclick="playAngelPronunciation(angelsData[${angel.number - 1}])" title="Play Pronunciation">🔊</button>
        </div>
        <p class="modal-subtitle">${angel.meaning ? angel.meaning.replace(/[\n\r]+/g, ' ').trim() : 'Divine Intelligence'}</p>
        <div class="modal-section">
            <h4>Hierarchy</h4>
            <div class="modal-grid">
                <span>Choir:</span><span>${angel.hierarchy?.choir || '—'}</span>
                <span>Archangel:</span><span>${angel.hierarchy?.archangel || '—'}</span>
                <span>Sephira:</span><span>${angel.hierarchy?.sephira || '—'}</span>
            </div>
        </div>
        <div class="modal-section">
            <h4>Psalm ${angel.psalm?.reference || ''}</h4>
            <p class="psalm-text">"${angel.psalm?.english || '—'}"</p>
            ${angel.psalm?.latin ? `<p class="psalm-latin">${angel.psalm.latin}</p>` : ''}
        </div>
        <div class="modal-section">
            <h4>Powers & Purposes</h4>
            <ul class="powers-list">${powersHtml}</ul>
        </div>
        <div class="modal-section">
            <h4>Correspondences</h4>
            <div class="modal-grid">
                ${corr.planet ? `<span>Planet:</span><span>${corr.planet}</span>` : ''}
                ${corr.element ? `<span>Element:</span><span>${corr.element}</span>` : ''}
                ${corr.color ? `<span>Color:</span><span>${corr.color}</span>` : ''}
                ${corr.tarot ? `<span>Tarot:</span><span>${corr.tarot}</span>` : ''}
                ${corr.gemstone ? `<span>Gemstone:</span><span>${corr.gemstone}</span>` : ''}
                ${corr.metal ? `<span>Metal:</span><span>${corr.metal}</span>` : ''}
                ${corr.herb ? `<span>Herb:</span><span>${corr.herb}</span>` : ''}
                ${corr.incense ? `<span>Incense:</span><span>${corr.incense}</span>` : ''}
            </div>
        </div>
    `);
}

function showNakshatraModal(nakshatra, planet) {
    const graha = NAVAGRAHA[planet];
    openModal(`
        <h2 class="modal-title">${graha.sanskrit} ${graha.vedic}</h2>
        <p class="modal-subtitle">${graha.mantra}</p>
        <p class="modal-pronunciation">${graha.mantranscription}</p>
        <div class="modal-section">
            <h4>Navagraha Details</h4>
            <div class="modal-grid">
                <span>Day:</span><span>${graha.day}</span>
                <span>Gemstone:</span><span>${graha.gemstone}</span>
                <span>Metal:</span><span>${graha.metal}</span>
                <span>Element:</span><span>${graha.element}</span>
                <span>Direction:</span><span>${graha.direction}</span>
            </div>
        </div>
        <div class="modal-section">
            <h4>Current Nakshatra: ${nakshatra.name}</h4>
            <div class="modal-grid">
                <span>Deity:</span><span>${nakshatra.deity}</span>
                <span>Ruler:</span><span>${nakshatra.ruler}</span>
                <span>Symbol:</span><span>${nakshatra.symbol}</span>
                <span>Nature:</span><span>${nakshatra.nature}</span>
            </div>
            <p class="nakshatra-purpose">${nakshatra.purpose}</p>
        </div>
        <div class="modal-section">
            <h4>Mantra for Chanting</h4>
            <p class="mantra-display">${nakshatra.mantra}</p>
        </div>
        <div class="modal-section">
            <h4>All 27 Nakshatras</h4>
            <div class="nakshatra-list">
                ${NAKSHATRAS.map(n => `<span class="nakshatra-chip ${n.id === nakshatra.id ? 'active' : ''}">${n.id}. ${n.name}</span>`).join('')}
            </div>
        </div>
    `);
}

function showSpiritModal(planet) {
    const spirit = OLYMPIC_SPIRITS[planet];
    const powersHtml = spirit.powers.map(p => `<li>${p}</li>`).join('');
    openModal(`
        <h2 class="modal-title">${spirit.sigil} ${spirit.name}</h2>
        <p class="modal-subtitle">Olympic Spirit of ${planet}</p>
        <div class="modal-section">
            <h4>Attributes</h4>
            <div class="modal-grid">
                <span>Provinces:</span><span>${spirit.provinces}</span>
                <span>Metal:</span><span>${spirit.metal}</span>
                <span>Color:</span><span>${spirit.color}</span>
                <span>Gemstone:</span><span>${spirit.gemstone}</span>
            </div>
        </div>
        <div class="modal-section">
            <h4>Powers (from the Arbatel)</h4>
            <ul class="powers-list">${powersHtml}</ul>
        </div>
        <div class="modal-section">
            <h4>Invocation</h4>
            <p class="invocation-text">${spirit.invocation}</p>
        </div>
        <div class="modal-section">
            <h4>All Seven Olympic Spirits</h4>
            <div class="spirits-list">
                ${Object.entries(OLYMPIC_SPIRITS).map(([p, s]) => `<span class="spirit-chip ${p === planet ? 'active' : ''}"><span class="chip-symbol">${PLANET_SYMBOLS[p]}</span> ${s.name}</span>`).join('')}
            </div>
        </div>
    `);
}

function showPlanetaryHourModal(planet) {
    const data = PLANETARY_ACTIONS[planet];
    if (!data) return;

    openModal(`
        <h2 class="modal-title">Hour of ${planet}</h2>
        <p class="modal-subtitle">${data.summary}</p>
        
        <div class="modal-section">
            <h4>✅ Good For</h4>
            <ul class="powers-list">
                ${data.goodFor.map(item => `<li>${item}</li>`).join('')}
            </ul>
        </div>

        <div class="modal-section">
            <h4>🚫 Best to Avoid</h4>
            <ul class="powers-list" style="color: #ff8fa3;">
                ${data.avoid.map(item => `<li>${item}</li>`).join('')}
            </ul>
        </div>

        <div class="modal-section">
            <h4>Elemental Nature</h4>
            <div class="modal-grid">
                <span>Quality:</span><span>${data.nature}</span>
            </div>
            <p style="margin-top:0.75rem; font-size:0.9rem; color:var(--text-muted);">
                Data sourced from Renaissance Astrology & The Key of Solomon.
            </p>
        </div>
    `);
}

function openProfileModal() {
    const template = document.getElementById('profile-modal-template');
    const clone = template.content.cloneNode(true);

    // Pre-fill if exists
    if (userProfile) {
        clone.getElementById('prof-name').value = userProfile.name || '';
        clone.getElementById('prof-date').value = userProfile.birthDate || '';
        clone.getElementById('prof-time').value = userProfile.birthTime || '';

        const results = clone.getElementById('natal-results');
        results.classList.remove('hidden');
        clone.getElementById('res-angel').innerText = userProfile.natalAngel?.name || '-';
        clone.getElementById('res-nakshatra').innerText = userProfile.natalNakshatra?.name || '-';
        clone.getElementById('res-sun').innerText = (userProfile.natalSun ? Math.floor(userProfile.natalSun) : '0') + '°';
        clone.getElementById('res-moon').innerText = (userProfile.natalMoon ? Math.floor(userProfile.natalMoon) : '0') + '°';

        // Mansion
        const mansion = userProfile.natalMansion;
        if (mansion) {
            clone.getElementById('res-mansion-name').innerText = mansion.id + '. ' + mansion.name;
            clone.getElementById('res-mansion-meaning').innerText = mansion.meaning;
            clone.getElementById('res-mansion-advice').innerText = mansion.advice;
        }

        // Cosmic Identity
        if (userProfile.natalSign) {
            const sign = userProfile.natalSign;
            const element = sign.element;
            const ruler = sign.ruler;
            const identityTitle = `${element} Guardian under ${ruler}`;

            const results = clone.getElementById('natal-results');
            // Check if identity header exists, if not create it
            let idHeader = results.querySelector('.cosmic-identity');
            if (!idHeader) {
                idHeader = document.createElement('h3');
                idHeader.className = 'cosmic-identity';
                idHeader.style.textAlign = 'center';
                idHeader.style.color = 'var(--text-primary)';
                idHeader.style.margin = '1rem 0';
                idHeader.style.fontStyle = 'italic';
                results.insertBefore(idHeader, results.firstChild);
            }
            cosmicIdentityHtml = `
                <h3 class="cosmic-identity" style="text-align:center; color:var(--text-primary); margin:1rem 0; font-style:italic;">
                    ✨ The ${sign.name} Soul ✨<br><span style="font-size:0.8em; opacity:0.8">${identityTitle}</span>
                </h3>
            `;
        }

        natalResultsHtml = `
            <div id="natal-results" class="modal-section" style="display:block; margin-top:20px; border-top:1px solid rgba(255,255,255,0.1); padding-top:20px;">
                ${cosmicIdentityHtml}
                <h4 style="color:var(--accent-gold); margin-top:10px; border-bottom:1px solid rgba(212,175,55,0.3); padding-bottom:5px;">Natal Chart Insights</h4>
                <div class="modal-grid" style="display:grid; grid-template-columns: 1fr 1fr; gap:10px; margin-top:15px;">
                    <div class="detail-row"><span>Natal Angel:</span> <strong>${natalAngelName}</strong></div>
                    <div class="detail-row"><span>Nakshatra:</span> <strong>${natalNakshatraName}</strong></div>
                    <div class="detail-row"><span>Sun Position:</span> <strong>${natalSun}°</strong></div>
                    <div class="detail-row"><span>Moon Position:</span> <strong>${natalMoon}°</strong></div>
                </div>
                ${mansionHtml}
            </div>
        `;
    }

    openModal(`
        <h2 class="modal-title">Your Cosmic Identity</h2>
        <div class="modal-section">
            <form id="profile-form" onsubmit="event.preventDefault();">
                <div class="profile-field">
                    <label for="prof-name">Your Name:</label>
                    <input type="text" id="prof-name" value="${profileName}" placeholder="e.g. John Doe">
                </div>
                <div class="profile-field">
                    <label for="prof-date">Birth Date:</label>
                    <input type="date" id="prof-date" value="${profileBirthDate}">
                </div>
                <div class="profile-field">
                    <label for="prof-time">Birth Time:</label>
                    <input type="time" id="prof-time" value="${profileBirthTime}">
                </div>
                <h4 style="color:var(--accent-gold); margin-top:20px; border-bottom:1px solid rgba(212,175,55,0.3); padding-bottom:5px;">Place of Birth</h4>
                <div class="profile-field" style="margin-top:10px;">
                    <label>City & Region:</label>
                    <input type="text" id="prof-birth-place" value="${userProfile.birthPlace || ''}" placeholder="e.g. Belgrade, Serbia">
                    <p style="font-size:0.75rem; opacity:0.6; margin-top:5px;">Required for high-precision Ascendant and local dawn calculations.</p>
                </div>

                <div style="text-align:center; margin-top:30px;">
                    <button class="btn-primary" style="min-width:200px;" onclick="handleSaveProfile()">Save Cosmic Identity</button>
                </div>
            </form>
        </div>
        ${natalResultsHtml}
    `);

    window.handleSaveProfile = () => {
        const name = document.getElementById('prof-name').value;
        const bDate = document.getElementById('prof-date').value;
        const bTime = document.getElementById('prof-time').value;
        const bPlace = document.getElementById('prof-birth-place').value;

        if (!name || !bDate || !bTime) {
            alert('Please enter at least Name, Date and Time.');
            return;
        }

        saveProfile({ name, birthDate: bDate, birthTime: bTime, birthPlace: bPlace });
        closeModal();
    };
}

// ═══════════════════════════════════════════════════════════
// 8. UI UPDATE LOOP
// ═══════════════════════════════════════════════════════════

let lastHourPlanet = null; // For detecting transitions

// ═══════════════════════════════════════════════════════════
// 7b. SCHEDULE & INTENTIONS LOGIC
// ═══════════════════════════════════════════════════════════

/**
 * Generate a schedule of planetary hours for the next X hours.
 */
function getDailySchedule(lookAheadHours = 24) {
    const schedule = [];
    let checkTime = new Date();
    const endTime = new Date(checkTime.getTime() + lookAheadHours * 3600000);

    while (checkTime < endTime) {
        const h = calculatePlanetaryHour(checkTime);
        // Avoid duplicates
        if (!schedule.length || schedule[schedule.length - 1].start.getTime() !== h.start.getTime()) {
            schedule.push(h);
        }
        checkTime = new Date(h.end.getTime() + 1000);
    }
    return schedule;
}

function showScheduleModal() {
    const schedule = getDailySchedule();
    const rows = schedule.map(h => `
        <div class="schedule-row ${h.start <= new Date() && h.end > new Date() ? 'current-row' : ''}">
            <span class="sr-time">${fmtTime(h.start)}</span>
            <span class="sr-planet" style="color:${getColorForPlanet(h.planet)}">
                <span class="sched-icon">${PLANET_SYMBOLS[h.planet]}</span> 
                ${h.planet}
            </span>
            <span class="sr-summary">${PLANETARY_ACTIONS[h.planet] ? PLANETARY_ACTIONS[h.planet].summary : ''}</span>
        </div>
    `).join('');

    openModal(`
        <h2 class="modal-title">Upcoming Schedule</h2>
        <div class="modal-section scrollable-schedule">
            ${rows}
        </div>
    `);
}

/**
 * Get the next optimized windows for a specific intention, looking ahead multiple days.
 */
function getSacredElections(intention, lookAheadDays = 7) {
    if (!INTENTION_MAPPING[intention]) return [];

    const targets = INTENTION_MAPPING[intention];
    const schedule = getDailySchedule(lookAheadDays * 24); // Look X days ahead
    const now = new Date();

    const candidates = schedule.filter(h => targets.includes(h.planet) && h.end > now);

    // Score them
    const scored = candidates.map(h => {
        let score = 10; // New base scale
        const reasons = [];

        // 1. ESSENTIAL DIGNITY (Domicile/Exaltation/Detriment/Fall)
        const dignity = getEssentialDignity(h.planet, h.start);
        score += dignity.score;
        if (dignity.score > 0) reasons.push(`High Dignity: ${dignity.status} in ${dignity.sign}`);
        else if (dignity.score < 0) reasons.push(`Low Dignity: ${dignity.status} in ${dignity.sign}`);
        else reasons.push(`${h.planet} is Peregrine in ${dignity.sign}`);

        // 2. ACCIDENTAL DIGNITY: Retrograde & Combustion
        if (getRetrogradeStatus(h.planet, h.start)) {
            score -= 6;
            reasons.push(`${h.planet} is Retrograde (Delayed Power)`);
        }
        const sunCheck = checkCazimiCombustion(h.planet, h.start);
        score += sunCheck.score;
        if (sunCheck.score !== 0) reasons.push(sunCheck.status);

        // 3. ANGULARITY (Is planet in an Angular Sign relative to Ascendant?)
        const asc = getAscendant(h.start, currentLocation.lat, currentLocation.lng);
        const pLng = getPlanetaryLongitude(h.planet, h.start);
        const pSign = getZodiacSign(pLng);

        // Simplified angularity check (Signs 1, 4, 7, 10 from Asc)
        const signs = ZODIAC_SIGNS.map(s => s.name);
        const ascIdx = signs.indexOf(asc.name);
        const pIdx = signs.indexOf(pSign.name);
        const relativeHouse = (pIdx - ascIdx + 12) % 12 + 1;

        if ([1, 4, 7, 10].includes(relativeHouse)) {
            score += 4;
            reasons.push(`${h.planet} is Angular (Action-Oriented)`);
        }

        // 4. DEEP LUNAR PRECISION: Via Combusta & Phase
        if (checkViaCombusta(h.start)) {
            score -= 7;
            reasons.push("CAUTION: Moon in Via Combusta (Unpredictable)");
        }
        const lunar = getLunarPhaseData(h.start);
        const growth = ['prosperity', 'love', 'wisdom', 'creativity'];
        const banish = ['protection', 'healing'];
        if (lunar.isWaxing && growth.includes(intention)) {
            score += 3;
            reasons.push("Waxing Moon (Expanding Energy)");
        } else if (!lunar.isWaxing && banish.includes(intention)) {
            score += 3;
            reasons.push("Waning Moon (Banishing/Restoring Energy)");
        }

        // 5. VEDIC MAITRI (Friendship with Day Ruler)
        const dayRuler = DAY_RULERS[h.start.getDay()];
        const maitri = getVedicFriendship(h.planet, dayRuler);
        if (maitri > 1) {
            score += 2;
            reasons.push(`Vedic Harmony with ${dayRuler} (Day Ruler)`);
        } else if (maitri < 1) {
            score -= 2;
            reasons.push(`Vedic Conflict with ${dayRuler} (Day Ruler)`);
        }

        // 6. PERSONAL RESONANCE
        if (userProfile && userProfile.natalSign) {
            const guardian = userProfile.natalSign.ruler;
            if (h.planet === guardian) {
                score += 5;
                reasons.push(`Personal Lord Resonance (${guardian})`);
            }
        }

        // Normalizing score to 1-10 scale
        const finalScore = Math.max(1, Math.min(10, Math.floor(score / 2.5)));

        return { ...h, score: finalScore, reasons };
    });

    // Sort by score then time
    return scored.sort((a, b) => b.score - a.score || a.start - b.start);
}

function handleIntentionClick(type) {
    showElectionGuide(type);
}

/**
 * Show the personalized Electional Guide modal.
 */
function showElectionGuide(intention) {
    const elections = getSacredElections(intention);
    if (!elections.length) {
        alert("No suitable windows found in the next 48 hours.");
        return;
    }

    // Group by date
    const grouped = {};
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    elections.forEach(el => {
        const d = new Date(el.start.getFullYear(), el.start.getMonth(), el.start.getDate());
        const dKey = d.getTime();
        if (!grouped[dKey]) grouped[dKey] = { date: d, windows: [] };
        grouped[dKey].windows.push(el);
    });

    const sortedDates = Object.keys(grouped).sort((a, b) => a - b);

    // Create Navigation
    const navHtml = sortedDates.map((dKey, i) => {
        const item = grouped[dKey];
        const dayOfWeek = item.date.getDay();
        const ruler = DAY_RULERS[dayOfWeek];
        const symbol = PLANET_SYMBOLS[ruler];
        const label = i === 0 ? "Today" : (i === 1 ? "Tomorrow" : dayNames[dayOfWeek]);

        return `
            <button class="day-btn ${i === 0 ? 'active' : ''}" data-date="${dKey}" onclick="switchElectionDay('${dKey}')">
                <span class="day-symbol">${symbol}</span>
                <span style="font-weight:600; font-size:0.8rem;">${label}</span>
                <span style="font-size:0.65rem; opacity:0.6;">${item.date.getMonth() + 1}/${item.date.getDate()}</span>
            </button>
        `;
    }).join('');

    // Create Windows HTML (grouped)
    const windowsHtml = sortedDates.map((dKey, diaIdx) => {
        const item = grouped[dKey];
        const innerHtml = item.windows.map((el, i) => {
            const spirit = OLYMPIC_SPIRITS[el.planet];
            const aphorismId = (CHALDEAN_ORDER.indexOf(el.planet) * 7) + 1;
            const aphorism = ARBATEL_DATA.aphorisms[aphorismId];

            // MASTER ELEVATION: Accuracy Markers
            const dignity = getEssentialDignity(el.planet, el.start);
            const lunar = getLunarPhaseData(el.start);

            return `
                <div class="election-window" data-start="${el.start.getTime()}" data-end="${el.end.getTime()}" style="background:rgba(255,255,255,0.03); padding:18px; border-radius:16px; border:1px solid rgba(212,175,55,0.2); margin-bottom:15px; position:relative;">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
                        <div>
                            <div style="font-size:0.75rem; color:var(--accent-gold); text-transform:uppercase; letter-spacing:1px; margin-bottom:4px;">
                                <span style="font-size:1.1rem; vertical-align:middle; margin-right:4px;">${PLANET_SYMBOLS[el.planet]}</span> 
                                Hour of ${el.planet}
                                <span style="opacity:0.7; margin-left:8px; font-size:0.65rem; color:#fff;">in ${dignity.sign} (${dignity.status})</span>
                            </div>
                            <div style="font-size:1.1rem; font-weight:bold;">${fmtTime(el.start)} — ${fmtTime(el.end)}</div>
                            <div style="font-size:0.65rem; color:var(--text-secondary); margin-top:4px; display:flex; align-items:center; gap:4px;">
                                🌙 ${lunar.phaseName}
                            </div>
                        </div>
                        <div class="countdown-timer" style="text-align:right; font-family:'Courier New', monospace; color:var(--accent-gold); border: 1px solid rgba(212,175,55,0.3); padding:4px 8px; border-radius:8px; background:rgba(0,0,0,0.2);">
                            --:--:--
                        </div>
                    </div>
                    
                    <div style="font-size:0.85rem; margin-bottom:12px; padding:10px; background:rgba(212,175,55,0.05); border-radius:8px; border:1px solid rgba(212,175,55,0.1);">
                        <strong style="color:var(--accent-gold);">Synergy Score: ${el.score}/10</strong><br>
                        <span style="font-size:0.8rem; opacity:0.8;">${el.reasons.join(' · ')}</span>
                    </div>

                    <div style="margin-top:12px; padding-top:12px; border-top:1px solid rgba(255,255,255,0.05);">
                        <div style="font-size:0.85rem; font-style:italic; opacity:0.7; margin-bottom:12px; line-height:1.4;">
                            " ${aphorism} "
                        </div>
                        <div style="display:flex; gap:8px;">
                            <button class="btn-sm btn-outline" style="flex:1; font-size:0.7rem; padding:8px;" onclick="playResonance(${PLANET_FREQUENCIES[el.planet]})">▶ Planet Tone</button>
                            <button class="btn-sm btn-outline" style="flex:1; font-size:0.7rem; padding:8px;" onclick="playResonance(${ALCHEMICAL_METAL_FREQUENCIES[el.planet]})">▶ ${spirit.metal} Tone</button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        return `
            <div id="day-group-${dKey}" class="day-group ${diaIdx === 0 ? 'active' : ''}">
                ${innerHtml}
            </div>
        `;
    }).join('');

    // Force immediate countdown update
    updateElectionCountdowns();

    const guide = INTENTION_GUIDES[intention];

    openModal(`
        <h2 class="modal-title">Divine Plan: ${guide.title}</h2>
        <div class="modal-section scroll-container" style="max-height:80vh; overflow-y:auto; padding-right:8px;">
            
            <!-- Ritual Protocol Manuscript -->
            <div class="ritual-manuscript">
                <h4 style="color:var(--accent-gold); margin-top:0; margin-bottom:20px; text-align:center; letter-spacing:3px; text-transform:uppercase; font-size:0.9rem;">🛡️ Sacred Protocol</h4>
                <div class="ritual-step">
                    <span class="ritual-label">I. Preparation</span>
                    <p class="ritual-text">${guide.preparation}</p>
                </div>
                <div class="ritual-step">
                    <span class="ritual-label">II. Physical Anchors</span>
                    <p class="ritual-text">${guide.materials}</p>
                </div>
                <div class="ritual-step">
                    <span class="ritual-label">III. The Great Work</span>
                    <p class="ritual-text">${guide.ritual}</p>
                </div>
                <div class="ritual-step">
                    <span class="ritual-label">IV. Sealing the Intent</span>
                    <p class="ritual-text">${guide.sealing}</p>
                </div>
            </div>

            <h4 style="color:var(--accent-gold); margin-bottom:15px; text-transform:uppercase; font-size:0.8rem; letter-spacing:1px;">7-Day Alchemical Calendar</h4>
            
            <div class="calendar-nav">
                ${navHtml}
            </div>

            <div class="calendar-windows">
                ${windowsHtml}
            </div>
        </div>
        <div style="text-align:center; padding-top:15px; border-top:1px solid rgba(255,255,255,0.1);">
            <button class="btn-primary" onclick="closeModal()">Accept Divine Plan</button>
        </div>
    `);
}

/**
 * Switch the displayed day in the election calendar.
 */
function switchElectionDay(dKey) {
    document.querySelectorAll('.day-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-date') === dKey);
    });
    document.querySelectorAll('.day-group').forEach(group => {
        group.classList.toggle('active', group.id === `day-group-${dKey}`);
    });
}

/**
 * Update all countdown timers in the election modal.
 */
function updateElectionCountdowns() {
    const containers = document.querySelectorAll('.election-window');
    const now = new Date().getTime();

    containers.forEach(el => {
        const start = parseInt(el.dataset.start);
        const end = parseInt(el.dataset.end);
        const timer = el.querySelector('.countdown-timer');

        let diff, label;
        if (now < start) {
            diff = start - now;
            label = "Starts in: ";
        } else if (now < end) {
            diff = end - now;
            label = "Ends in: ";
            el.style.borderColor = "var(--accent-gold)";
            el.style.background = "rgba(212,175,55,0.08)";
        } else {
            diff = 0;
            label = "EXPIRED";
        }

        if (diff > 0) {
            const h = Math.floor(diff / 3600000);
            const m = Math.floor((diff % 3600000) / 60000);
            const s = Math.floor((diff % 60000) / 1000);
            timer.innerHTML = `<div style="font-size:0.7rem; opacity:0.6;">${label}</div>${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
        } else {
            timer.innerHTML = `<span style="opacity:0.5;">${label}</span>`;
        }
    });
}

function updateUI() {
    updateElectionCountdowns();
    const now = new Date();
    const hour = calculatePlanetaryHour(now);
    const sunLong = getSunLongitude(now);
    const angel = getActiveAngel(sunLong);
    const nakshatra = getCurrentNakshatra(now);
    const spirit = OLYMPIC_SPIRITS[hour.planet];
    const graha = NAVAGRAHA[hour.planet];

    // Mastery Markers
    const dignity = getEssentialDignity(hour.planet, now);
    const lunar = getLunarPhaseData(now);
    const retrograde = getRetrogradeStatus(hour.planet, now);

    const dignityEl = document.getElementById('dignity-badge');
    if (dignityEl) {
        dignityEl.innerText = `${hour.planet} in ${dignity.sign}: ${dignity.status}${retrograde ? ' ℞' : ''}`;
        dignityEl.style.background = dignity.score > 0 ? 'rgba(212,175,55,0.2)' : (dignity.score < 0 ? 'rgba(211,47,47,0.2)' : 'rgba(255,255,255,0.05)');
    }

    const lunarEl = document.getElementById('lunar-status');
    if (lunarEl) {
        lunarEl.innerText = `🌙 ${lunar.phaseName}${lunar.isWaxing ? ' (Waxing)' : ' (Waning)'}`;
    }

    // --- Hero Section ---
    document.getElementById('current-day').innerText = now.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' });

    // Personalized Greeting
    if (userProfile && userProfile.name) {
        const guardian = userProfile.natalSign?.ruler || '';
        // Map ruler to symbol if poss
        const rulerSym = PLANET_SYMBOLS[guardian] || '';
        document.querySelector('header .logo').innerHTML = `✨ Cosmic Compass <span style="font-size:0.8em; opacity:0.8; margin-left:10px;">| ${userProfile.name} ${rulerSym}</span>`;
    }
    document.getElementById('current-hour-title').innerText = `Hour of ${hour.planet} `;

    // Improved Description
    const planetData = PLANETARY_ACTIONS[hour.planet];
    document.getElementById('hour-description').innerText = planetData ? planetData.summary : "Align with the cosmic rhythm.";

    document.getElementById('hour-time-range').innerText = `${fmtTime(hour.start)} — ${fmtTime(hour.end)} `;

    // Header pill
    const sunriseData = getSunriseSunset(now, currentLocation.lat, currentLocation.lng);
    let personalStatus = "";

    // Check Personal Congruences
    if (userProfile) {
        const isNatalAngel = userProfile.natalAngel && angel && userProfile.natalAngel.id === angel.id;
        const isNatalNakshatra = userProfile.natalNakshatra && nakshatra && userProfile.natalNakshatra.id === nakshatra.id;
        const isNatalSunHour = userProfile.natalSun && PLANETARY_ACTIONS[hour.planet] && Math.abs(getSunLongitude(now) - userProfile.natalSun) < 1; // Transit example? No, just hour ruler.
        // Actually, let's just check if current hour planet RULES natal sun/moon/asc.
        // Simplest: If Angel matches or Nakshatra matches.

        if (isNatalAngel) personalStatus += ` <span style="color:var(--accent-gold); font-weight:bold;">★ YOUR ANGEL HOUR</span>`;
        else if (isNatalNakshatra) personalStatus += ` <span style="color:var(--accent-gold); font-weight:bold;">★ YOUR NAKSHATRA</span>`;
    }

    document.getElementById('header-status').innerHTML =
        `<span class="status-dot" style="background:${getColorForPlanet(hour.planet)}"></span>` +
        `${hour.planet} Hour · ${angel ? angel.name : '…'} ${personalStatus} · ☀ ${fmtTime(sunriseData.sunrise)} / 🌙 ${fmtTime(sunriseData.sunset)}`;

    // Planet icon & timer
    const planetIcon = document.getElementById('ruling-planet-icon');
    planetIcon.innerText = PLANET_SYMBOLS[hour.planet];
    planetIcon.style.color = getColorForPlanet(hour.planet);
    planetIcon.style.textShadow = `0 0 40px ${getColorForPlanet(hour.planet)}55`;

    const circle = document.getElementById('timer-progress');
    circle.style.strokeDashoffset = 283 - (283 * hour.progress);
    circle.style.stroke = getColorForPlanet(hour.planet);

    const remMs = Math.max(0, hour.end - now);
    const remMin = Math.floor(remMs / 60000);
    const remSec = Math.floor((remMs % 60000) / 1000);
    document.getElementById('time-remaining').innerText = `${remMin}m ${remSec}s remaining`;

    // Show NEXT hour below timer (small)
    const nextHourStart = new Date(hour.end.getTime() + 1000);
    const nextHour = calculatePlanetaryHour(nextHourStart);
    // Add or update a 'next-hour' element if it exists, otherwise create it in the HTML structure first?
    // Actually, I'll append it to time-remaining for simpler logic without structural HTML changes
    // But user wants "which is after current".
    // I'll append a small span to .subtitle (line 44 in index.html, id=hour-time-range)
    document.getElementById('hour-time-range').innerHTML =
        `${fmtTime(hour.start)} — ${fmtTime(hour.end)} <span style="opacity:0.6; margin-left:10px;">(Next: ${nextHour.planet} at ${fmtTime(nextHour.start)})</span>`;

    // Favorable actions (dynamic per planet)
    const actionsEl = document.getElementById('action-list');
    const actions = planetData ? planetData.actions : [];
    actionsEl.innerHTML = actions.map(a => `<li>${a.text} ${'★'.repeat(a.stars)}${'☆'.repeat(5 - a.stars)}</li>`).join('');

    // --- Kabbalah Card ---
    if (angel) {
        document.getElementById('angel-name').innerText = `Angel ${angel.name}`;
        document.getElementById('angel-meaning').innerText = angel.meaning ? `"${angel.meaning.replace(/[\n\r,]+/g, ' ').trim()}"` : '"Divine Influence"';
        document.getElementById('angel-sephira').innerText = angel.hierarchy?.sephira || '—';
        document.getElementById('angel-psalm').innerText = angel.psalm?.reference || '—';
        document.getElementById('angel-choir').innerText = angel.hierarchy?.choir || '—';
        document.getElementById('angel-element').innerText = angel.correspondences?.element || '—';
    }

    // --- Vedic Card ---
    document.getElementById('vedic-planet').innerText = `${graha.vedic} (${hour.planet})`;
    document.getElementById('nakshatra-name').innerText = `☽ Nakshatra: ${nakshatra.name}`;
    document.getElementById('vedic-hora').innerText = graha.vedic;
    document.getElementById('vedic-deity').innerText = nakshatra.deity;
    document.getElementById('vedic-symbol').innerText = nakshatra.symbol;
    document.getElementById('vedic-gemstone').innerText = graha.gemstone;

    // --- Hermetic Card ---
    document.getElementById('olympic-spirit').innerText = spirit.name;
    document.getElementById('spirit-governance').innerText = `Olympic Spirit · ${spirit.provinces} Provinces`;
    document.getElementById('hermetic-metal').innerText = spirit.metal;
    document.getElementById('hermetic-gemstone').innerText = spirit.gemstone;
    document.getElementById('hermetic-color').innerText = spirit.color;
    document.getElementById('hermetic-sigil').innerText = spirit.sigil;

    // --- Lunar Mansion Card ---
    const currentMansion = getLunarMansion(getMoonLongitude(now)); // Tropical moon for Mansion
    if (currentMansion) {
        document.getElementById('mansion-name').innerText = currentMansion.id + '. ' + currentMansion.name;
        document.getElementById('mansion-meaning').innerText = currentMansion.meaning;
        document.getElementById('mansion-advice').innerText = currentMansion.advice;
        document.getElementById('mansion-img').innerText = "Image: " + currentMansion.img;
    }

    // Store current state for event handlers
    window.__currentAngel = angel;
    window.__currentPlanet = hour.planet;
    window.__currentNakshatra = nakshatra;

    // Detect hour transition for flash animation
    if (lastHourPlanet && lastHourPlanet !== hour.planet) {
        document.getElementById('hero').classList.add('transition-flash');
        setTimeout(() => document.getElementById('hero').classList.remove('transition-flash'), 1500);
    }
    lastHourPlanet = hour.planet;
}

function getColorForPlanet(planet) {
    const colors = { Sun: '#f59e0b', Moon: '#94a3b8', Mars: '#ef4444', Mercury: '#10b981', Jupiter: '#d4af37', Venus: '#ec4899', Saturn: '#6366f1' };
    return colors[planet] || '#d4af37';
}

function fmtTime(d) {
    return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
}

// ═══════════════════════════════════════════════════════════
// 9. GEOLOCATION & CITY SEARCH
// ═══════════════════════════════════════════════════════════

/**
 * Auto-detect location via browser GPS.
 */
function requestGPSLocation() {
    if (!navigator.geolocation) {
        alert('Geolocation is not supported by your browser.');
        return;
    }
    const gpsBtn = document.getElementById('gps-location');
    gpsBtn.innerText = '⏳ Detecting…';

    navigator.geolocation.getCurrentPosition(
        (pos) => {
            currentLocation.lat = pos.coords.latitude;
            currentLocation.lng = pos.coords.longitude;
            currentLocation.name = `${pos.coords.latitude.toFixed(2)}°, ${pos.coords.longitude.toFixed(2)}°`;
            setLocationDisplay(currentLocation.name);

            // Reverse-geocode to get city name
            fetch(`https://nominatim.openstreetmap.org/reverse?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}&format=json`)
                .then(r => r.json())
                .then(data => {
                    if (data.address) {
                        const city = data.address.city || data.address.town || data.address.village || '';
                        const country = data.address.country_code?.toUpperCase() || '';
                        if (city) {
                            currentLocation.name = `${city}, ${country}`;
                            setLocationDisplay(currentLocation.name);
                        }
                    }
                })
                .catch(() => { });
            updateUI();
            gpsBtn.innerText = '📡 GPS';
        },
        (err) => {
            console.warn('Geolocation denied:', err.message);
            gpsBtn.innerText = '📡 GPS';
            alert('GPS access denied. You can type a city name instead.');
        },
        { timeout: 8000 }
    );
}

// ═══════════════════════════════════════════════════════════
// 9b. LOCATION AUTOCOMPLETE
// ═══════════════════════════════════════════════════════════

let searchTimeout = null;
let autocompleteResults = [];

/**
 * Search for city suggestions using Nominatim.
 */
async function searchLocations(query) {
    if (!query || query.trim().length < 2) {
        hideAutocomplete();
        return;
    }
    try {
        const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query.trim())}&format=json&limit=5&addressdetails=1`;
        const response = await fetch(url);
        const results = await response.json();
        autocompleteResults = results;
        renderAutocomplete(results);
    } catch (err) {
        console.error('Location search failed:', err);
    }
}

/**
 * Render the autocomplete dropdown.
 */
function renderAutocomplete(results) {
    const dropdown = document.getElementById('location-dropdown');
    if (!results.length) {
        dropdown.innerHTML = '<div class="ac-item ac-empty">No results found</div>';
        dropdown.classList.remove('hidden');
        return;
    }
    dropdown.innerHTML = results.map((place, i) => {
        const parts = place.display_name.split(',');
        const city = parts[0].trim();
        const region = parts.slice(1, 3).map(s => s.trim()).join(', ');
        const lat = parseFloat(place.lat).toFixed(2);
        const lon = parseFloat(place.lon).toFixed(2);
        return `<div class="ac-item" data-index="${i}">
            <div class="ac-main">📍 ${city}</div>
            <div class="ac-sub">${region} &nbsp;·&nbsp; ${lat}°, ${lon}°</div>
        </div>`;
    }).join('');
    dropdown.classList.remove('hidden');

    // Attach click handlers
    dropdown.querySelectorAll('.ac-item[data-index]').forEach(el => {
        el.addEventListener('mousedown', (e) => {
            e.preventDefault(); // prevent input blur
            const idx = parseInt(el.dataset.index);
            selectLocation(autocompleteResults[idx]);
        });
    });
}

/**
 * Select a location from the autocomplete results.
 */
function selectLocation(place) {
    currentLocation.lat = parseFloat(place.lat);
    currentLocation.lng = parseFloat(place.lon);
    const parts = place.display_name.split(',');
    currentLocation.name = parts.slice(0, 2).map(s => s.trim()).join(', ');
    setLocationDisplay(currentLocation.name);
    hideLocationInput();
    updateUI();
    console.log(`📍 Location set: ${currentLocation.name} (${currentLocation.lat}, ${currentLocation.lng})`);
}

function hideAutocomplete() {
    document.getElementById('location-dropdown').classList.add('hidden');
}

/**
 * Show the text input for location editing.
 */
function showLocationInput() {
    const display = document.getElementById('location-name');
    const input = document.getElementById('location-input');
    display.classList.add('hidden');
    input.classList.remove('hidden');
    input.value = '';
    input.focus();
    hideAutocomplete();
}

/**
 * Hide the text input and show the display label.
 */
function hideLocationInput() {
    const display = document.getElementById('location-name');
    const input = document.getElementById('location-input');
    display.classList.remove('hidden');
    input.classList.add('hidden');
    hideAutocomplete();
}

/**
 * Update the location display text.
 */
function setLocationDisplay(name) {
    document.getElementById('location-name').innerText = name;
}

// ═══════════════════════════════════════════════════════════
// 10. EVENT LISTENERS & BOOTSTRAP
// ═══════════════════════════════════════════════════════════

function init() {
    loadProfile();

    // Load angel data from the pre-compiled global (avoids CORS on file://)
    if (typeof ANGELS_JSON_DATA !== 'undefined' && ANGELS_JSON_DATA.angels) {
        angelsData = ANGELS_JSON_DATA.angels;
        console.log(`✓ Loaded ${angelsData.length} angels from embedded data`);
    } else {
        console.error('ANGELS_JSON_DATA not found. Make sure angels_data.js is loaded.');
        document.getElementById('header-status').innerText = '⚠ Angel data not loaded — check angels_data.js';
        return;
    }

    // Ensure Web Speech voices are loaded
    if ('speechSynthesis' in window) {
        speechSynthesis.getVoices();
        speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices();
    }

    // Initial render
    setLocationDisplay(currentLocation.name);
    updateUI();

    // Tick every 1 second for live countdown
    setInterval(updateUI, 1000);
}

function showAudioInfo() {
    openModal(`
        <h2 class="modal-title">About the Audio</h2>
        <div class="modal-section">
            <h4>Planetary Resonance Tones</h4>
            <p>The musical tones you hear are tuned to the precise frequencies of the planets, based on the <strong>Cosmic Octave</strong> discovered by Swiss mathematician Hans Cousto.</p>
            <p>By raising the orbital period of a planet many octaves, we reach an audible frequency:</p>
            <ul class="powers-list frequency-list">
                <li><strong>Sun (126.22 Hz):</strong> Transcendence & vitality <button class="btn-sm btn-outline" onclick="playResonance(126.22)">▶ Play</button></li>
                <li><strong>Moon (210.42 Hz):</strong> Sexual & emotional energy <button class="btn-sm btn-outline" onclick="playResonance(210.42)">▶ Play</button></li>
                <li><strong>Mercury (141.27 Hz):</strong> Communication & intellect <button class="btn-sm btn-outline" onclick="playResonance(141.27)">▶ Play</button></li>
                <li><strong>Venus (221.23 Hz):</strong> Love & aesthetics <button class="btn-sm btn-outline" onclick="playResonance(221.23)">▶ Play</button></li>
                <li><strong>Earth Year / OM (136.10 Hz):</strong> Inner peace & grounding <button class="btn-sm btn-outline" onclick="playResonance(136.10)">▶ Play</button></li>
                <li><strong>Mars (144.72 Hz):</strong> Action & willpower <button class="btn-sm btn-outline" onclick="playResonance(144.72)">▶ Play</button></li>
                <li><strong>Jupiter (183.58 Hz):</strong> Creativity & abundance <button class="btn-sm btn-outline" onclick="playResonance(183.58)">▶ Play</button></li>
                <li><strong>Saturn (147.85 Hz):</strong> Discipline & structure <button class="btn-sm btn-outline" onclick="playResonance(147.85)">▶ Play</button></li>
                <li><strong>Uranus (207.36 Hz):</strong> Innovation & change <button class="btn-sm btn-outline" onclick="playResonance(207.36)">▶ Play</button></li>
                <li><strong>Neptune (211.44 Hz):</strong> Dreams & sensitivity <button class="btn-sm btn-outline" onclick="playResonance(211.44)">▶ Play</button></li>
                <li><strong>Pluto (140.25 Hz):</strong> Transformation & power <button class="btn-sm btn-outline" onclick="playResonance(140.25)">▶ Play</button></li>
            </ul>
        </div>
        <div class="modal-section">
            <h4>Sacred Names & Pronunciation</h4>
            <p>The 72 Angels of the Shem HaMephorash are voiced using authentic pronunciations. These audio files are integrated directly into the invocations to provide a more sacred and accurate spiritual experience.</p>
        </div>
    `);
}

// --- Event Wiring ---

// Kabbalah — Hear Invocation
document.getElementById('play-psalm').addEventListener('click', () => {
    playFullInvocation(window.__currentAngel, window.__currentPlanet);
});

// Kabbalah — click card to open modal
document.getElementById('kabbalah-card').addEventListener('click', (e) => {
    if (e.target.closest('button')) return;
    showAngelModal(window.__currentAngel);
});

// Vedic — Hear Mantra
document.getElementById('view-mantra').addEventListener('click', () => {
    playMantraInvocation(window.__currentPlanet);
});

// Vedic — click card for Nakshatra modal
document.getElementById('vedic-card').addEventListener('click', (e) => {
    if (e.target.closest('button')) return;
    showNakshatraModal(window.__currentNakshatra, window.__currentPlanet);
});

// Hermetic — Hear Invocation
document.getElementById('view-seal').addEventListener('click', (e) => {
    e.stopPropagation(); // Prevent card click from firing
    playHermeticInvocation(window.__currentPlanet);
});

// Hermetic — click card for Spirit modal
document.getElementById('hermetic-card').addEventListener('click', (e) => {
    if (e.target.closest('button')) return;
    showSpiritModal(window.__currentPlanet);
});

// Intentions
document.querySelectorAll('.intention-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.intention-btn.active')?.classList.remove('active');
        btn.classList.add('active');
        handleIntentionClick(btn.dataset.type);
    });
});
document.getElementById('my-profile-btn')?.addEventListener('click', openProfileModal);

// View Full Schedule Click (on Time Range)
document.getElementById('hour-time-range')?.addEventListener('click', showScheduleModal);
document.getElementById('hour-time-range').style.cursor = 'pointer';

// Location — Edit button (toggle input)
document.getElementById('change-location').addEventListener('click', () => {
    const input = document.getElementById('location-input');
    if (input.classList.contains('hidden')) {
        showLocationInput();
    } else {
        hideLocationInput();
    }
});

// Location — GPS button
document.getElementById('gps-location').addEventListener('click', () => {
    requestGPSLocation();
});

// Location input — live search as you type (debounced 400ms)
document.getElementById('location-input').addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        searchLocations(e.target.value);
    }, 400);
});

// Location input — keyboard navigation
document.getElementById('location-input').addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        hideLocationInput();
    } else if (e.key === 'Enter') {
        e.preventDefault();
        // Select first result if available
        if (autocompleteResults.length > 0) {
            selectLocation(autocompleteResults[0]);
        }
    }
});

// Location input — blur hides dropdown (slight delay for click registration)
document.getElementById('location-input').addEventListener('blur', () => {
    setTimeout(() => {
        hideLocationInput();
    }, 250);
});

// ═══════════════════════════════════════════════════════════
// 12. ESOTERIC GLOSSARY & GUIDES
// ═══════════════════════════════════════════════════════════

const ESOTERIC_GLOSSARY = {
    'Kabbalah': {
        title: 'Kabbalistic Timing & The 72 Names',
        desc: 'Based on the Hermetic Kabbalah and the <strong>Shem Ha-Mephorash</strong> ("The Explicit Name"). This master system calculates the 72 Angelic Names of God by extracting triples from Exodus 14:19-21. Each Angel governs a 5° arc of the Zodiac, providing specific spiritual assistance and guidance as the Sun progresses through the year. These are not merely "helpers" but cosmic intelligences that bridge the gap between human consciousness and the Divine.'
    },
    'Vedic': {
        title: 'Vedic Astrology (Jyotish)',
        desc: '<strong>Jyotish</strong>, or "The Science of Light," is a 5,000-year-old system from India. Unlike Western astrology, it uses the <strong>Sidereal Zodiac</strong> which accounts for the actual astronomical position of stars. It focuses deeply on the 27 Nakshatras (Lunar Mansions) and the Navagraha (9 cosmic influencers). Its primary goal is to help individuals align their Karma with the Dharma (Cosmic Order).'
    },
    'Hermetic': {
        title: 'Hermetic / Arbatel Tradition',
        desc: 'Based on the <strong>Arbatel de Magia Veterum</strong> (1575), a primary grimoire of the Renaissance. This tradition focuses on the 7 Olympic Spirits who govern the physical world under Divine Will. Rather than abstract forces, they are seen as the high governors of natural law, overseeing "provinces" of reality. This system represents a philosophical approach to planetary power.'
    },
    'Sephira': {
        title: 'Sephira (The Divine Emanations)',
        desc: 'A Sephira is a vessel of Divine Light on the <strong>Tree of Life</strong>. There are ten Sephirot, ranging from Keter (The Crown) to Malkhut (The Kingdom). Each one represents a stage in the manifestation of Divine Will. The Sephira associated with an Angel indicates the "octave" of its power (e.g., Yesod for dreams/astral, Tiferet for beauty/heart).'
    },
    'Choir': {
        title: 'Angelic Choir',
        desc: 'The celestial hierarchy is organized into <strong>nine Choirs</strong>. These range from the Seraphim (Burning Ones) who are closest to the Divine, down to the Angels who interact most directly with humanity. The Choir defines an Angel\'s specific "field of operation" in the cosmic administration, whether they govern nations, planets, or personal inspiration.'
    },
    'Psalm': {
        title: 'Sacred Psalm Resonance',
        desc: 'The 72 Angels are traditionally invoked through specific verses from the <strong>Book of Psalms</strong>. These verses are chosen because they contain the vibrational "DNA" of the Angel\'s name. Reciting the specific Psalm associated with an Angel creates a sonic bridge, allowing their influence to manifest more clearly in your personal reality.'
    },
    'Hora': {
        title: 'Hora (The Planetary Hour)',
        desc: 'A Hora is a planetary hour. The day is divided into 24 segments, each ruled by one of the seven classical planets following the <strong>Chaldean Order</strong>. The ruler of the current Hora colors the energetic climate of the time. For example, a Jupiter Hora is excellent for expansion and abundance, while a Mercury Hora is ideal for communication.'
    },
    'Deity': {
        title: 'Nakshatra Deity',
        desc: 'Each Nakshatra is presided over by a <strong>Vedic Deity (Devata)</strong> who provides the foundational myth and personality to that sector of space. Understanding the Deity is the key to unlocking the Nakshatra\'s deeper psychological and spiritual influence, revealing the "Source Code" of its energy.'
    },
    'Symbol': {
        title: 'Nakshatra Symbol',
        desc: 'Beside their Deity, each Nakshatra possesses a specific <strong>Symbol</strong> that serves as a visual shorthand for its power. These archetypes (e.g., a Chariot, a Cow, or a Sword) provide a non-verbal doorway to understanding how that celestial energy manifests in the physical world.'
    },
    'Gemstone': {
        title: 'Planetary Gemstones',
        desc: 'In Vedic <strong>Ratna-Chikitsa</strong>, gemstones are used as "remedies" because they vibrate at frequencies matching specific planets. By meditating with or wearing the associated stone (e.g., Ruby for Sun), one can balance or strengthen those specific planetary rays within their own energetic anatomy.'
    },
    'Sigil': {
        title: 'Sacred Sigil',
        desc: 'A Sigil is a geometric condensation of a spirit\'s name and power. In the Hermetic tradition, sigils are often derived from <strong>Magic Squares (Kameas)</strong>. The Sigil serves as a concentrated focal point (a "telepathic antenna") to focus the mind\'s intent on a specific cosmic sphere.'
    },
    'Metal': {
        title: 'Cosmic Metals',
        desc: 'Esoteric alchemy links the seven planets to specific metals: Sun-Gold, Moon-Silver, Mars-Iron, Mercury-Quicksilver, Jupiter-Tin, Venus-Copper, and Saturn-Lead. These are the physical <strong>"anchors"</strong> of planetary energy on Earth, used to ground celestial vibrations into tangible form.'
    },
    'Color': {
        title: 'Vibrational Color',
        desc: 'Everything in the universe is vibration, including color. Esoteric traditions assign specific colors to the planets to facilitate sensory alignment. For instance, the Royal Blue of Jupiter invokes expansion, while the Deep Red of Mars triggers courage and action.'
    },
    'Olympic Spirit': {
        title: 'The Olympic Spirits',
        desc: 'The <strong>seven Olympic Spirits</strong> (e.g., Aratron, Bethor, Phaleg) are the high governors of the world described in the Arbatel. They oversee the 49 provinces of the cosmos and govern the natural laws of the physical world. They represent the benevolent administration of natural science and spiritual virtue.'
    },
    'Element-Fire': {
        title: 'The Fire Element (Agni)',
        desc: 'Fire represents spiritual willpower, intuition, and the spark of creation. In the app, Fire Guardians resonate with the Sun, Mars, and Jupiter. Power: Transformation and Courage.'
    },
    'Element-Water': {
        title: 'The Water Element (Jala)',
        desc: 'Water represents the emotional depths, subconscious, and the astral light. Water Guardians resonate with the Moon and Venus. Power: Intuition and Healing.'
    },
    'Element-Air': {
        title: 'The Air Element (Vayu)',
        desc: 'Air represents the intellect, communication, and the breath of life. Air Guardians resonate with Mercury and higher-mind activities. Power: Communication and Logic.'
    },
    'Element-Earth': {
        title: 'The Earth Element (Prithvi)',
        desc: 'Earth represents stability, the physical body, and material manifestation. Earth Guardians resonate with Saturn and practical grounding. Power: Manifestation and Endurance.'
    }
};

/**
 * Show a master guide explaining the entire app's logic.
 */
function showMasterGuide() {
    openModal(`
        <h2 class="modal-title">📜 The Master Guide to Divine Timing</h2>
        <div class="modal-section">
            <p style="font-size: 1.1rem; line-height: 1.6;">This application is a <strong>Syncretic Alchemical Tool</strong> designed to align your physical actions with celestial cycles. It draws from four distinct traditions:</p>
            
            <div class="guide-grid" style="display:grid; grid-template-columns:1fr 1fr; gap:15px; margin-top:20px;">
                <div style="background:rgba(255,255,255,0.03); padding:15px; border-radius:12px; border:1px solid rgba(212,175,55,0.2);">
                    <h4 style="color:var(--accent-gold); margin-top:0;">✡️ Kabbalah</h4>
                    <p style="font-size:0.9rem;">The 72 Angels of the name govern the 5-degree segments of the year. They bridge the Divine Will to the Earthly plane.</p>
                </div>
                <div style="background:rgba(255,255,255,0.03); padding:15px; border-radius:12px; border:1px solid rgba(212,175,55,0.2);">
                    <h4 style="color:var(--accent-gold); margin-top:0;">🕉️ Vedic (Jyotish)</h4>
                    <p style="font-size:0.9rem;">Nakshatras track the Moon\'s emotional journey through the stars, revealing the "Mind of the World."</p>
                </div>
                <div style="background:rgba(255,255,255,0.03); padding:15px; border-radius:12px; border:1px solid rgba(212,175,55,0.2); cursor:pointer;" onclick="showHermeticGuide()">
                    <h4 style="color:var(--accent-gold); margin-top:0;">🔯 Hermeticism</h4>
                    <p style="font-size:0.85rem;">The Arbatel's Olympic Spirits and the 49 provinces of natural law. <strong>Click to open Archive.</strong></p>
                </div>
                <div style="background:rgba(255,255,255,0.03); padding:15px; border-radius:12px; border:1px solid rgba(212,175,55,0.2); cursor:pointer;" onclick="showLunarMansionGuide()">
                    <h4 style="color:var(--accent-gold); margin-top:0;">🌙 Lunar Mansions</h4>
                    <p style="font-size:0.85rem;">The 28 sectors of the Moon's path, tracking emotional currents. <strong>Click to open Guide.</strong></p>
                </div>
            </div>
        </div>

        <div class="modal-section">
            <h4 style="color:var(--accent-gold);">Why Sync Your Timing?</h4>
            <p>Traditional magic and spirituality posit that "As Above, So Below." By choosing to act (launch a business, write a letter, meditate) during the hour of the planet that governs that activity, you are <strong>amplifying your intent</strong> with the natural current of the universe.</p>
        </div>

        <div class="modal-section">
            <h4 style="color:var(--accent-gold);">Technical Precision</h4>
            <ul class="powers-list">
                <li><strong>SunCalc:</strong> We use precise GPS-based solar algorithms for sunrise/sunset.</li>
                <li><strong>Ayanamsa:</strong> Vedic calculations use the Lahiri Sidereal correction for accuracy.</li>
                <li><strong>Frequencies:</strong> Planetary tones use the <strong>Hans Cousto</strong> "Cosmic Octave" (e.g., Sun = 126.22 Hz).</li>
            </ul>
        </div>
    `);
}


/**
 * Show a comprehensive guide for Kabbalistic Timing.
 */
function showKabbalahGuide() {
    openModal(`
        <h2 class="modal-title">The 72 Angels of the Name</h2>
        <div class="modal-section">
            <p style="font-size: 1.1rem; line-height: 1.6;">The Kabbalistic system of the <strong>Shem Ha-Mephorash</strong> is a celestial map derived from the Hebrew Bible. It divides the 360° zodiac into 72 segments of 5°, each governed by an Angelic intelligence representing a specific divine attribute.</p>
            
            <h4 style="color:var(--accent-gold); margin-top:1.5rem;">The Three Pillars of Power</h4>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-top:10px;">
                <div style="background:rgba(255,255,255,0.03); padding:10px; border-radius:8px;">
                    <strong>1. The Name</strong><br>
                    Extracted from Exodus 14:19-21, each name consists of 3 Hebrew letters—a vibrational code.
                </div>
                <div style="background:rgba(255,255,255,0.03); padding:10px; border-radius:8px;">
                    <strong>2. The Resonance</strong><br>
                    The Psalm verse associated with the Angel is the "key" to unlock its specific influence.
                </div>
            </div>
        </div>

        <div class="modal-section">
            <h4 style="color:var(--accent-gold);">The Sephirot (Spheres of Influence)</h4>
            <p>Each Angel operates through a specific <strong>Sephira</strong> on the Tree of Life:</p>
            <div style="display:grid; grid-template-columns:1fr 1fr; font-size:0.9rem; gap:10px;">
                <div>• <strong>Keter:</strong> Pure Divine Will</div>
                <div>• <strong>Chokmah:</strong> Creative Intuition</div>
                <div>• <strong>Binah:</strong> Understanding/Structure</div>
                <div>• <strong>Chesed:</strong> Mercy/Expansion</div>
                <div>• <strong>Geburah:</strong> Strength/Discipline</div>
                <div>• <strong>Tiferet:</strong> Beauty/Harmony</div>
                <div>• <strong>Netzach:</strong> Victory/Creativity</div>
                <div>• <strong>Hod:</strong> Splendor/Intellect</div>
                <div>• <strong>Yesod:</strong> Foundation/Subconscious</div>
                <div>• <strong>Malkhut:</strong> Physical Kingdom</div>
            </div>
        </div>

        <div class="modal-section">
            <h4 style="color:var(--accent-gold);">Practical Use</h4>
            <p>By synchronizing with the "Active Angel," you align your personal efforts with the specific spiritual "stream" currently flowing through the cosmos.</p>
        </div>
    `);
}

/**
 * Show a comprehensive guide for Vedic Astrology (Jyotish).
 */
function showVedicGuide() {
    openModal(`
        <h2 class="modal-title">Jyotish: Science of the Stars</h2>
        <div class="modal-section">
            <p style="font-size: 1.1rem; line-height: 1.6;"><strong>Jyotish</strong> ("Light") is the traditional Vedic system of astrology. It focuses on the <strong>Navagraha</strong> (9 Planets) and their impact on our Karma.</p>
            
            <h4 style="color:var(--accent-gold); margin-top:1.5rem;">The 27 Nakshatras</h4>
            <p>Beyond the Sun signs, the Nakshatras (Lunar Mansions) provide the "Fine Detail" of the zodiac. Each is ruled by a planet and a deity:</p>
            <ul class="powers-list">
                <li><strong>The Mind:</strong> The Moon staying in a Nakshatra determines the emotional resonance of the day.</li>
                <li><strong>The Power:</strong> Each Nakshatra has a <em>Shakti</em> (power). e.g., Ashwini has the power to heal quickly.</li>
                <li><strong>The Archetype:</strong> The symbols help bridge the gap between stars and the subconscious.</li>
            </ul>
        </div>

        <div class="modal-section">
            <h4 style="color:var(--accent-gold);">The 9 Grahas (The Influencers)</h4>
            <p style="font-size:0.9rem;">The app tracks the Hora (Hour) of the 7 visible Grahas: Sun (Surya), Moon (Chandra), Mars (Mangala), Mercury (Budha), Jupiter (Guru), Venus (Shukra), and Saturn (Shani).</p>
        </div>
    `);
}

/**
 * Show a comprehensive guide for the Hermetic/Arbatel tradition.
 */
function showHermeticGuide() {
    const planets = CHALDEAN_ORDER;
    const gridHtml = planets.map(p => {
        const spirit = OLYMPIC_SPIRITS[p];
        return `
            <div class="archive-item" style="background:rgba(255,255,255,0.03); padding:12px; border-radius:10px; border:1px solid rgba(255,255,255,0.05); transition:all 0.3s ease;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:8px;">
                    <span style="font-weight:bold; color:var(--accent-gold);">${spirit.name}</span>
                    <span style="opacity:0.6; font-size:0.8rem;">${p}</span>
                </div>
                <p style="font-size:0.85rem; line-height:1.4; margin-bottom:12px; opacity:0.8;">${spirit.desc || "Governor of " + p}</p>
                <div style="display:flex; gap:8px;">
                    <button class="btn-outline btn-sm" style="flex:1; font-size:0.7rem; padding:4px;" onclick="showSeptenaryScroll('${p}')">📜 Septenary</button>
                    <button class="btn-outline btn-sm" style="flex:1; font-size:0.7rem; padding:4px;" onclick="showEsotericDetail('${spirit.name}')">🔯 Spirit</button>
                </div>
            </div>
        `;
    }).join('');

    openModal(`
        <h2 class="modal-title">The Hermetic Archive</h2>
        <div class="modal-section">
            <p style="margin-bottom:20px; opacity:0.8;">Access the complete wisdom of the seven Governors and their governed laws through the Septenaries of the Arbatel.</p>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
                ${gridHtml}
            </div>
        </div>
        <div class="modal-section" style="border-top:1px solid rgba(255,255,255,0.1); margin-top:20px; padding-top:15px;">
            <p style="font-size:0.85rem; opacity:0.6; text-align:center;">
                "Every Spirit is a Governor in his Office, but they all serve the Most High."
            </p>
        </div>
    `);
}

/**
 * Show a modal with definition for an esoteric term.
 */
function showEsotericDetail(term) {
    // If it's a major tradition, use the specialized guides
    if (term === 'Kabbalah') return showKabbalahGuide();
    if (term === 'Vedic') return showVedicGuide();
    if (term === 'Hermetic') return showHermeticGuide();

    // Check if it's an Olympic Spirit
    let spiritKey = null;
    for (const [key, val] of Object.entries(OLYMPIC_SPIRITS)) {
        if (val.name === term) {
            spiritKey = key;
            break;
        }
    }

    const data = ESOTERIC_GLOSSARY[term];
    let extraContent = '';

    if (spiritKey) {
        const spiritData = OLYMPIC_SPIRITS[spiritKey];
        extraContent = `
            <div class="modal-section spirit-expansion" style="border-top: 1px solid rgba(255,255,255,0.1); margin-top:15px; padding-top:15px;">
                <div style="display:grid; grid-template-columns: 1fr 1fr; gap:15px; margin-bottom:15px;">
                    <div style="background: rgba(255,255,255,0.05); padding: 10px; border-radius: 8px; text-align:center; position:relative;">
                        <label style="font-size:0.7rem; opacity:0.6; text-transform:uppercase; display:block; margin-bottom:4px;">Metal</label>
                        <div style="color:var(--accent-gold); font-weight:bold; font-size:1.1rem;">
                            ${spiritData.metal} 
                            <button class="btn-sm btn-outline" style="padding:2px 6px; position:absolute; right:5px; top:5px;" title="Resonate: ${ALCHEMICAL_METAL_FREQUENCIES[spiritKey]} Hz" onclick="playResonance(ALCHEMICAL_METAL_FREQUENCIES['${spiritKey}'])">🔊 ${ALCHEMICAL_METAL_FREQUENCIES[spiritKey]} Hz</button>
                        </div>
                    </div>
                </div>
                <h4 style="color:var(--accent-gold); font-size:0.9rem; margin-bottom:10px; text-transform:uppercase; letter-spacing:1px;">Benevolent Powers:</h4>
                <ul style="padding-left:18px; font-size:0.95rem; line-height:1.5; color:rgba(255,255,255,0.9);">
                    ${spiritData.powers.map(p => `<li style="margin-bottom:6px;">${p}</li>`).join('')}
                </ul>
                <div style="margin-top:15px; padding:10px; background:rgba(212,175,55,0.1); border-left: 3px solid var(--accent-gold); font-style:italic; font-size:0.9rem;">
                    "${spiritData.invocation}"
                </div>
            </div>
        `;
    }

    if (!data && !spiritKey) return;

    const title = data ? data.title : `${term} (Olympic Spirit)`;
    const desc = data ? data.desc : (spiritKey ? OLYMPIC_SPIRITS[spiritKey].desc : 'Information not available.');

    openModal(`
        <h2 class="modal-title">${title}</h2>
        <div class="modal-section">
            <p style="font-size: 1.1rem; line-height: 1.6; color: var(--text-primary);">${desc}</p>
            ${extraContent}
        </div>
    `);
}

/**
 * Show the full Septenary (7 Aphorisms) governed by a planet.
 * @param {string} [planetOverride] - Optional planet name to override the current hour.
 */
function showSeptenaryScroll(planetOverride) {
    const now = new Date();
    const hour = calculatePlanetaryHour(now);
    const planet = (typeof planetOverride === 'string') ? planetOverride : hour.planet;

    const planetIdx = CHALDEAN_ORDER.indexOf(planet);
    if (planetIdx === -1) return;

    // Extract the 7 Aphorisms governed by this planet (Vertical Septenary logic)
    const governedAphorisms = [];
    for (let i = 1; i <= 49; i++) {
        if ((i - 1) % 7 === planetIdx) {
            governedAphorisms.push({ id: i, text: ARBATEL_DATA.aphorisms[i] });
        }
    }

    const aphorismsHtml = governedAphorisms.map(aph => `
        <div style="margin-bottom: 25px; text-align: left; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 15px;">
            <div style="font-size: 0.75rem; color: var(--accent-gold); text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 8px;">
                Aphorism ${aph.id}
            </div>
            <p style="font-size: 1.15rem; line-height: 1.6; font-style: italic; color: #fff; margin: 0; font-weight: 300;">
                "${aph.text}"
            </p>
        </div>
    `).join('');

    openModal(`
        <h2 class="modal-title" style="font-family:'Cinzel', serif; display:flex; justify-content:space-between; align-items:center;">
            📜 The Septenary of ${planet}
            <button class="btn-sm btn-outline" style="font-size:0.7rem;" onclick="playResonance(ALCHEMICAL_METAL_FREQUENCIES['${planet}'])">🔊 Resonate ${OLYMPIC_SPIRITS[planet].metal} (${ALCHEMICAL_METAL_FREQUENCIES[planet]} Hz)</button>
        </h2>
        <div class="modal-section scroll-container" style="max-height: 60vh; overflow-y: auto; padding-right: 10px; margin-top: 10px;">
            <p style="font-size: 0.9rem; opacity: 0.7; margin-bottom: 25px; text-align:center; font-style: normal;">
                <em>These seven laws define the governance of ${OLYMPIC_SPIRITS[planet].name}.</em>
            </p>
            ${aphorismsHtml}
            <div style="text-align:center; margin-top: 20px; padding-bottom: 10px;">
                <button class="btn-primary" style="min-width: 180px;" onclick="closeModal()">Seal the Volume</button>
            </div>
        </div>
    `);
}


/**
 * Show a detailed guide about how Lunar Mansions work.
 */
function showLunarMansionGuide() {
    openModal(`
        <h2 class="modal-title">The 28 Lunar Mansions (Manazil)</h2>
        <div class="modal-section">
            <p style="font-size: 1.1rem; line-height: 1.6;">The <strong>Manazil al-Qamar</strong> are 28 sectors of the zodiac through which the Moon travels in its monthly orbit. Unlike the Sun-based Zodiac (which tracks the seasons), the Lunar Mansions track the <strong>emotional and subconscious currents</strong> of the Earth.</p>
            
            <h4 style="color:var(--accent-gold); margin-top:1.5rem;">Celestial Mechanics</h4>
            <p>While <strong>Planetary Hours</strong> are linked to the Earth's rotation (24 hours), <strong>Mansions</strong> are linked to the Moon's speed. A mansion changes every ~24.5 hours as the Moon moves roughly 12.8° through the sky.</p>
            
            <ul class="powers-list">
                <li><strong>Ancient Roots:</strong> Derived from the <em>Picatrix</em> (Ghayat al-Hakim), the Arabic grimoire of astral magic.</li>
                <li><strong>The 28-Day Cycle:</strong> Each day, the Moon "rests" in a different mansion, coloring the global "vibe."</li>
                <li><strong>Electional Magic:</strong> Traditionally used to time the creation of talismans, the planting of crops, and the beginning of journeys.</li>
            </ul>
        </div>
        <div class="modal-section">
            <h4 style="color:var(--accent-gold);">Working with the Advice</h4>
            <p>The "Advice" on your dashboard reflects the <strong>astral climate</strong>. Some mansions are "Dry" and "Inauspicious," while others are "Moist" and "Fortunate." By following these rhythms, you are swimming <em>with</em> the celestial tide rather than against it.</p>
        </div>
    `);
}


// Event Listeners
document.getElementById('audio-guide-btn')?.addEventListener('click', showAudioInfo);
document.getElementById('master-guide-btn')?.addEventListener('click', showMasterGuide);
document.getElementById('aphorism-oracle-btn')?.addEventListener('click', (e) => {
    e.preventDefault(); e.stopPropagation();
    showSeptenaryScroll();
});
document.getElementById('aphorism-oracle-footer-btn')?.addEventListener('click', (e) => {
    e.preventDefault(); e.stopPropagation();
    showSeptenaryScroll();
});

// Invocations & Mantras
document.getElementById('view-seal')?.addEventListener('click', () => {
    if (window.__currentPlanet) playHermeticInvocation(window.__currentPlanet);
});
document.getElementById('view-mantra')?.addEventListener('click', () => {
    if (window.__currentPlanet) playMantraInvocation(window.__currentPlanet);
});
document.getElementById('play-psalm')?.addEventListener('click', () => {
    if (window.__currentAngel && window.__currentPlanet) {
        playFullInvocation(window.__currentAngel, window.__currentPlanet);
    }
});




// Hour Description Click (Planetary Details)
document.getElementById('hour-description')?.addEventListener('click', () => {
    if (window.__currentPlanet) {
        showPlanetaryHourModal(window.__currentPlanet);
    }
});

// Profile Button
document.getElementById('my-profile-btn')?.addEventListener('click', openProfileModal);

// Intention Buttons
function initIntentionButtons() {
    document.querySelectorAll('.intention-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelectorAll('.intention-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const type = btn.getAttribute('data-type');
            console.log('Intention clicked:', type);
            showElectionGuide(type);
        });
    });
}
initIntentionButtons();

// Modal close
document.getElementById('close-modal').addEventListener('click', closeModal);
document.getElementById('modal-overlay').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeModal();
});

// Keyboard ESC closes modal
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

// Run
init();

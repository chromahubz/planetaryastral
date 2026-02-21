# Hermetic & Golden Dawn Sources - Extraction Guide

## Source Books Available

### 1. Stephen Skinner - Complete Magician's Tables
**Files:** 
- `Stephen_Skinner_-_The_Complete_Magicians_Tables.txt` (953KB)
- `StephenSkinner-TheCompleteMagiciansTables-2006.pdf` (22MB - has encoding issues)

**Status:** ✅ TEXT version usable (some OCR errors but readable)
**Priority:** ⭐⭐⭐⭐⭐ CRITICAL - 777+ correspondence tables

### 2. Picatrix (Ghayat Al-Hakim)
**Files:**
- `PicatrixGhayatAlHakim_text.pdf` (6.2MB)
- `Picatrix-books-1-2.txt` (349KB - corrupted)
- `Picatrix-books-3-4.txt` (585KB - corrupted)

**Status:** ✅ PDF readable, TXT corrupted
**Priority:** ⭐⭐⭐⭐⭐ CRITICAL - Lunar mansions, planetary magic

### 3. Lunar Mansions
**File:** `Book_2019_Christopher_Warnock_Mansions_of_the_Moon___Moon-Mansion_ephemeris_2019-2033.pdf` (1.8MB)

**Status:** ✅ Excellent PDF extraction
**Priority:** ⭐⭐⭐⭐⭐ CRITICAL - 28 lunar mansions detailed

---

## What We Need to Extract

## Part 1: Olympic Planetary Spirits (7 Spirits)

From Skinner's tables and historical grimoires:

### For EACH of the 7 Olympic Spirits:

#### Basic Information
```json
{
  "number": 1,
  "name": "Aratron",
  "pronunciation": "ah-RAH-tron",
  "alternative_spellings": ["Arathron", "Arathor"],
  "planet": "Saturn",
  "metal": "Lead",
  "day": "Saturday"
}
```

#### Governance & Authority
```json
{
  "provinces_ruled": 49,
  "description": "Great Duke presiding over 49 Olympic Provinces",
  "hierarchy_position": "One of the Seven Supreme Planetary Spirits",
  "subordinate_spirits": ["List if available"],
  "superior_authority": "Divine Providence"
}
```

#### Powers & Abilities
```json
{
  "primary_powers": [
    "Alchemy - can transmute substances",
    "Petrifaction - can turn anything instantly to stone",
    "Can make oneself invisible",
    "Can make any place invisible",
    "Teaching natural magic and physics",
    "Can make barren humans or animals fertile",
    "Grants familiars (spirits to serve)"
  ],
  
  "specific_applications": [
    "Finding hidden treasures",
    "Philosophical knowledge",
    "Reconciliation of opposites",
    "Understanding mineral kingdom"
  ],
  
  "duration_of_effects": "All works remain permanent",
  "limitations": "Bound by cosmic laws, cannot violate free will"
}
```

#### Invocation Methods
```json
{
  "best_times": {
    "day": "Saturday",
    "planetary_hour": "Saturn hours",
    "moon_phase": "Waning or Dark Moon (Saturn affinity)",
    "zodiac": "When Moon in Capricorn or Aquarius"
  },
  
  "ritual_requirements": {
    "location": "Isolated place, preferably earthy/cavernous",
    "direction": "West",
    "circle_construction": "Traditional magical circle",
    "symbols": "Saturn symbols, squares, geometric forms",
    "offerings": "Lead objects, black stones, myrrh"
  },
  
  "invocation_formula": "Traditional conjuration if available",
  "seal_sigil": "Description or reference to image",
  "character": "Planetary character of Saturn"
}
```

#### Correspondences
```json
{
  "planet": "Saturn",
  "zodiac_signs": ["Capricorn", "Aquarius"],
  "element": "Earth",
  "color": "Black, dark brown, indigo",
  "number": 3,
  "kamea_square": "3×3 magic square of Saturn",
  "intelligence": "Agiel",
  "spirit": "Zazel",
  
  "gemstones": ["Onyx", "Obsidian", "Jet", "Sapphire (dark)"],
  "metal": "Lead",
  "incense": ["Myrrh", "Civet", "Patchouli"],
  "plants": ["Cypress", "Comfrey", "Hemlock (caution)"],
  "animals": ["Goat", "Tortoise", "Crocodile"],
  
  "virtues_taught": ["Patience", "Endurance", "Wisdom through time"],
  "vices_warned": ["Melancholy", "Stagnation", "Excessive limitation"]
}
```

#### Historical Sources
```json
{
  "primary_source": "Arbatel De Magia Veterum",
  "supplementary_sources": [
    "Agrippa's Three Books of Occult Philosophy",
    "The Complete Magician's Tables",
    "Barrett's The Magus"
  ],
  "grimoire_references": ["Specific aphorism numbers if available"]
}
```

---

## Part 2: 28 Lunar Mansions (Arabic System)

From Christopher Warnock's book:

### For EACH of the 28 Mansions:

#### Basic Information
```json
{
  "number": 1,
  "name_arabic": "Al-Sharatain",
  "name_latin": "Alnath",
  "name_hebrew": "ביטן",
  "name_english": "The Two Signs / Horns of Aries",
  "pronunciation": "al-shah-rah-TANE"
}
```

#### Astrological Position
```json
{
  "zodiac_position": {
    "sign": "Aries",
    "degree_start": "0° 00' Aries",
    "degree_end": "12° 51' 26\" Aries",
    "span": "12° 51' 26\"",
    "calculation_method": "Equal 28 divisions of ecliptic"
  },
  
  "fixed_stars": [
    {
      "name": "Sheratan (Beta Arietis)",
      "position": "Approximately 4° Aries",
      "magnitude": 2.64
    },
    {
      "name": "Mesarthim (Gamma Arietis)", 
      "position": "Approximately 4° Aries",
      "magnitude": 3.9
    }
  ]
}
```

#### Ruling Forces
```json
{
  "planetary_ruler": "Mars",
  "angels": ["Geniel", "Eniel"],
  "djinn_spirits": "If mentioned in sources",
  "element": "Fire",
  "nature": "Movable, Hot, Dry"
}
```

#### Image & Talisman
```json
{
  "picatrix_image": "A black man, clothed in a white garment, girdled, erect, and very beautiful in appearance",
  
  "agrippa_image": "A man in a garment of red or white, with good eyes and a strong and well-proportioned body",
  
  "talisman_construction": {
    "material": "Silver or white cloth",
    "day_to_make": "Monday (when Moon enters mansion)",
    "hour": "Moon hour",
    "inscriptions": "Mansion symbols, angel names",
    "consecration": "Method from source"
  },
  
  "effects_of_talisman": [
    "Causes destruction and hindrance of buildings, fountains, wells",
    "Creates discord among people",
    "Brings infirmity to the body",
    "Drives people from their places"
  ],
  
  "positive_uses": [
    "Protection during travel",
    "Medical treatments (if approached correctly)",
    "Hunting and capturing"
  ]
}
```

#### Magical Operations
```json
{
  "favorable_for": [
    "Journeys and voyages",
    "Capturing and hunting",
    "Medical treatments (purging, bloodletting in tradition)",
    "Besieging towns",
    "Taking revenge on enemies"
  ],
  
  "unfavorable_for": [
    "Partnerships",
    "Matrimony",
    "Asking favors from great men",
    "Building foundations",
    "Planting"
  ],
  
  "special_considerations": "First mansion - new beginnings but aggressive energy"
}
```

#### Traditional Interpretations
```json
{
  "picatrix_interpretation": "Full quote from Picatrix Book III",
  "agrippa_interpretation": "From Three Books of Occult Philosophy",
  "al_biruni_interpretation": "If available",
  "medieval_sources": ["Liber Lunae notes", "Other grimoire references"]
}
```

#### Modern Applications
```json
{
  "contemporary_uses": [
    "Initiating new ventures with warrior energy",
    "Surgery and medical procedures",
    "Competitive situations",
    "Breaking through obstacles"
  ],
  
  "psychological_correspondences": [
    "Assertiveness",
    "Pioneer spirit",
    "Aggressive action",
    "New cycles"
  ],
  
  "cautions": "Aggressive mansion - use care with interpersonal matters"
}
```

---

## Part 3: 777 Correspondence Tables

From Skinner's Complete Magician's Tables:

### Key Tables to Extract:

#### Tree of Life Correspondences
```json
{
  "sephiroth": [
    {
      "number": 1,
      "name_hebrew": "Kether",
      "name_english": "Crown",
      "divine_name": "Eheieh",
      "archangel": "Metatron",
      "angelic_choir": "Chayoth ha-Qodesh",
      "planetary_correspondence": "Primum Mobile",
      "tarot": ["Four Aces"],
      "color_scales": {
        "king": "Brilliance",
        "queen": "White",
        "prince": "White",
        "princess": "White flecked gold"
      },
      "symbols": ["Point", "Crown", "Swastika"],
      "spiritual_experience": "Union with God",
      "virtue": "Attainment",
      "vice": "None (or extreme separation from manifestation)"
    }
    // ... for all 10 Sephiroth
  ],
  
  "paths": [
    {
      "number": 11,
      "connects": ["Kether", "Chokmah"],
      "letter_hebrew": "Aleph",
      "tarot": "The Fool",
      "element": "Air",
      "color": "Bright pale yellow",
      "planet_or_sign": "Air",
      "intelligence": "Scintillating Intelligence"
    }
    // ... for all 22 paths
  ]
}
```

#### Planetary Correspondences (Comprehensive)
```json
{
  "saturn": {
    "hebrew": "Shabbathai",
    "angel": "Cassiel",
    "intelligence": "Agiel",
    "spirit": "Zazel",
    "olympic_spirit": "Aratron",
    "color": "Black, Indigo",
    "metal": "Lead",
    "day": "Saturday",
    "number": 3,
    "kamea": "3×3 square",
    "gemstones": ["Onyx", "Jet", "Obsidian"],
    "plants": ["Cypress", "Yew", "Nightshade"],
    "animals": ["Crocodile", "Ass", "Basilisk"],
    "perfume": "Myrrh, Civet",
    "tarot": "The World, Four Threes",
    "greek_god": "Kronos",
    "roman_god": "Saturn",
    "egyptian_god": "Seb",
    "hindu_god": "Shani",
    "body_part": "Bones, teeth, spleen"
  }
  // ... for all 7 classical planets + luminaries
}
```

#### Elemental Correspondences
```json
{
  "fire": {
    "direction": "South",
    "color": "Red",
    "archangel": "Michael",
    "king": "Djinn",
    "quality": "Hot & Dry",
    "season": "Summer",
    "time_of_day": "Noon",
    "tattva": "Tejas",
    "tarot": "Wands",
    "zodiac_signs": ["Aries", "Leo", "Sagittarius"],
    "spirit_type": "Salamanders",
    "magical_tool": "Wand",
    "virtue": "Courage",
    "vice": "Wrath"
  }
  // ... for all 4 elements
}
```

---

## Extraction Process

### For Skinner's Tables (TXT file with OCR errors)

```python
def extract_skinner_tables(filepath):
    """
    Parse Complete Magician's Tables
    Note: OCR errors present, need manual verification
    """
    
    # Look for table structures:
    # Usually formatted as:
    # Header row
    # Data rows with clear delimiters
    
    tables = {}
    
    # Extract major table categories:
    tables['sephiroth'] = extract_table_section('Sephiroth', content)
    tables['paths'] = extract_table_section('Paths', content)
    tables['planets'] = extract_table_section('Planets', content)
    tables['elements'] = extract_table_section('Elements', content)
    tables['zodiac'] = extract_table_section('Zodiac', content)
    tables['tarot'] = extract_table_section('Tarot', content)
    tables['angels'] = extract_table_section('Angels', content)
    tables['demons'] = extract_table_section('Demons', content)
    tables['geomancy'] = extract_table_section('Geomancy', content)
    
    return tables

def clean_ocr_errors(text):
    """
    Common OCR errors to fix:
    - 0 vs O
    - 1 vs l vs I
    - rn vs m
    - etc.
    """
    corrections = {
        'Mercurv': 'Mercury',
        'Saturr': 'Saturn',
        # ... add as found
    }
    
    for wrong, right in corrections.items():
        text = text.replace(wrong, right)
    
    return text
```

### For Lunar Mansions (Warnock PDF)

```python
def extract_lunar_mansions(pdf_path):
    """
    Christopher Warnock's book is well-structured
    Each mansion has consistent format
    """
    
    mansions = []
    
    for i in range(1, 29):
        mansion = {
            "number": i,
            "names": extract_mansion_names(i),
            "position": extract_position(i),
            "image": extract_image_description(i),
            "operations": extract_operations(i),
            "picatrix_quote": extract_picatrix_text(i),
            "agrippa_quote": extract_agrippa_text(i),
            "elections": extract_election_rules(i)
        }
        mansions.append(mansion)
    
    return mansions
```

---

## Quality Checks

### Olympic Spirits:
- [ ] All 7 spirits present (Aratron, Bethor, Phaleg, Och, Hagith, Ophiel, Phul)
- [ ] Each has planet correspondence
- [ ] Powers clearly enumerated
- [ ] Provinces numbered correctly
- [ ] Invocation methods referenced

### Lunar Mansions:
- [ ] All 28 mansions present
- [ ] Degrees sum to 360° exactly
- [ ] No gaps or overlaps
- [ ] Each has image description
- [ ] Both Picatrix and Agrippa sources cited
- [ ] Angel names provided

### 777 Tables:
- [ ] 10 Sephiroth complete
- [ ] 22 Paths complete  
- [ ] Planetary correspondences cross-referenced
- [ ] Tarot attributions consistent
- [ ] Color scales complete

---

## Output Format

```json
{
  "tradition": "Hermetic-Golden_Dawn",
  "source": {
    "primary": "The Complete Magician's Tables by Stephen Skinner",
    "supplementary": [
      "Mansions of the Moon by Christopher Warnock",
      "Picatrix (Ghayat Al-Hakim)",
      "Arbatel De Magia Veterum"
    ]
  },
  "extracted_date": "2026-02-13",
  
  "olympic_spirits": [
    // 7 spirits
  ],
  
  "lunar_mansions_28": [
    // 28 mansions
  ],
  
  "sephiroth": [
    // 10 sephiroth
  ],
  
  "paths": [
    // 22 paths
  ],
  
  "correspondences": {
    "planetary": {},
    "elemental": {},
    "zodiacal": {},
    "tarot": {}
  }
}
```

---

## Priority for MVP

**Must Have:**
- 7 Olympic Spirits (names, planets, powers)
- 28 Lunar Mansions (names, positions, basic operations)
- Basic planetary correspondences

**Should Have:**
- Talisman construction details
- Detailed correspondences
- Angel names for mansions

**Nice to Have:**
- Complete 777 tables
- All historical source quotes
- Advanced magical theory

---

## Estimated Extraction Time

- **Olympic Spirits**: 4-6 hours
- **28 Lunar Mansions**: 15-20 hours (detailed)
- **777 Tables**: 20-30 hours (massive dataset)
- **Validation**: 8-10 hours
- **Total**: 47-66 hours

---

## Special Considerations

### OCR Cleanup:
- Skinner's TXT has errors
- Manual verification essential
- Cross-reference with PDF when text unclear

### Historical Accuracy:
- Multiple source variations exist
- Note discrepancies
- Cite specific editions

### Image Descriptions:
- Mansion images are detailed
- May want actual illustrations (copyright check)
- Descriptions must be precise for talisman making

---

Last Updated: February 13, 2026
Status: Ready for extraction
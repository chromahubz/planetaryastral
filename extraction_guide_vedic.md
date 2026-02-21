# Vedic Astrology Sources - Extraction Guide

## Source Books Available

### 1. Brihat Parashara Hora Shastra (BPHS)
**Files:** 
- `Brihat_Parāśara_Horā_Śhāstra_By_R__Santhanam.txt` (1.6MB)
- `Brihat_Parasara_Hora_Sastra...Volume_1.pdf` (20MB)

**Status:** ✅ TEXT - Excellent quality
**Priority:** ⭐⭐⭐⭐⭐ CRITICAL - Foundation text

### 2. Nakshatra Jyotish
**File:** `Nakshatra_Jyotish.txt` (794KB)
**Status:** ⚠️ Hindi + English mixed
**Priority:** ⭐⭐⭐⭐⭐ CRITICAL - Lunar mansions

### 3. Muhurta (Electional Astrology)
**File:** `2015_128092_Muhurtha-Or-Electional-Astrology.pdf` (3.2MB)
**Status:** ❌ Encrypted PDF, image-based
**Priority:** ⭐⭐⭐ NICE TO HAVE (can use BPHS instead)

---

## What We Need to Extract

## Part 1: Navagraha (9 Planets)

For EACH of the 9 planets, extract:

### Basic Information
```json
{
  "number": 1,
  "name_sanskrit": "Surya",
  "name_english": "Sun",
  "transliteration": "SOOR-yah",
  "alternative_names": ["Ravi", "Aditya", "Bhaskara"]
}
```

### Deity & Mythology
```json
{
  "presiding_deity": "Surya Deva",
  "deity_description": "God of the Sun, source of light and life",
  "mythology": "Son of sage Kashyapa and Aditi",
  "iconography": "Riding chariot with seven horses",
  "consort": "Sanjna (Shadow: Chhaya)"
}
```

### Mantra & Invocations
```json
{
  "beeja_mantra": "ॐ ह्रां ह्रीं ह्रौं सः सूर्याय नमः",
  "beeja_transliteration": "Om Hraam Hreem Hraum Sah Suryaya Namaha",
  "simple_mantra": "ॐ सूर्याय नमः",
  "simple_transliteration": "Om Suryaya Namaha",
  "gayatri_mantra": "Full Surya Gayatri if available",
  "repetitions": 108,
  "best_time_for_chanting": "Sunrise, Sunday"
}
```

### Astrological Correspondences
```json
{
  "nature": "Malefic (mild)",
  "gender": "Male",
  "element": "Fire (Agni)",
  "guna": "Sattva",
  "caste": "Kshatriya (Warrior)",
  "temperament": "Bilious (Pitta)",
  
  "exaltation": {
    "sign": "Aries",
    "degree": 10
  },
  "debilitation": {
    "sign": "Libra", 
    "degree": 10
  },
  "own_signs": ["Leo"],
  "mool_trikona": {
    "sign": "Leo",
    "degrees": "0-20"
  }
}
```

### Timing & Rulership
```json
{
  "day_of_week": "Sunday (Ravivara)",
  "hora_sequence_position": 1,
  "dasha_years": 6,
  "mahadasha_order": 1,
  
  "rules": {
    "houses": [5],
    "nakshatras": ["Krittika", "Uttara Phalguni", "Uttara Ashadha"],
    "hora_division": "Specific calculation method"
  }
}
```

### Physical Correspondences
```json
{
  "color": "Red, Orange, Copper",
  "gemstone": "Ruby (Manikya)",
  "metal": "Gold (Swarna)",
  "direction": "East",
  "taste": "Pungent (Katu)",
  "season": "Summer (Grishma)",
  
  "body_parts": [
    "Right eye",
    "Bone structure",
    "Heart",
    "Stomach"
  ],
  
  "physical_appearance": {
    "build": "Well-built, square body",
    "eyes": "Honey-colored",
    "hair": "Scanty, curly",
    "complexion": "Copper or red"
  }
}
```

### Significations
```json
{
  "positive_significations": [
    "Father",
    "Authority",
    "Government",
    "Soul (Atman)",
    "Vitality",
    "Confidence",
    "Leadership",
    "Truth",
    "Medicine",
    "Temples"
  ],
  
  "negative_significations": [
    "Ego",
    "Arrogance",
    "Anger",
    "Fever",
    "Heart disease",
    "Disputes with father/authority"
  ],
  
  "professions": [
    "Government service",
    "Politics",
    "Medicine",
    "Pharmacy",
    "Gold trading",
    "Temples/spiritual work"
  ]
}
```

### Relationships with Other Planets
```json
{
  "natural_friends": ["Moon", "Mars", "Jupiter"],
  "natural_enemies": ["Venus", "Saturn"],
  "natural_neutrals": ["Mercury"],
  
  "temporary_relationship_rules": "BPHS Chapter 3 rules",
  
  "compound_relationships": {
    "Moon": "Friend (natural) + varies (temporary)",
    // ... etc
  }
}
```

### Remedies
```json
{
  "gemstone_wearing": {
    "stone": "Ruby",
    "weight": "3-5 carats minimum",
    "metal": "Gold or copper",
    "finger": "Ring finger",
    "day_to_wear": "Sunday",
    "time": "Within 1 hour after sunrise",
    "mantra_before_wearing": "Om Suryaya Namaha (108 times)"
  },
  
  "other_remedies": [
    "Offer water to Sun at sunrise",
    "Chant Aditya Hridayam",
    "Fast on Sunday",
    "Donate wheat, jaggery, copper on Sunday",
    "Wear red/orange clothes on Sunday"
  ],
  
  "worship_method": "Surya Namaskar (Sun salutation)"
}
```

### Source Reference
```json
{
  "primary_source": "Brihat Parashara Hora Shastra",
  "chapter": "Chapter 3: Planetary Characters and Description",
  "translator": "R. Santhanam",
  "verses": "Specific shloka numbers",
  "supplementary_sources": []
}
```

---

## Part 2: Nakshatras (27 Lunar Mansions)

For EACH of the 27 nakshatras, extract:

### Basic Information
```json
{
  "number": 1,
  "name_sanskrit": "अश्विनी",
  "name_transliteration": "Ashwini",
  "name_meaning": "Horse woman / Born of a female horse",
  "symbol": "Horse's head",
  "alternative_symbols": ["Twin horse heads", "Chariot"]
}
```

### Astrological Position
```json
{
  "zodiac_sign": "Aries (Mesha)",
  "degree_start": "0° 00' Aries",
  "degree_end": "13° 20' Aries",
  "span_degrees": "13° 20'",
  
  "pada_divisions": [
    {
      "pada": 1,
      "navamsha": "Aries",
      "navamsha_lord": "Mars",
      "degrees": "0° 00' - 3° 20' Aries"
    },
    {
      "pada": 2,
      "navamsha": "Taurus",
      "navamsha_lord": "Venus",
      "degrees": "3° 20' - 6° 40' Aries"
    },
    {
      "pada": 3,
      "navamsha": "Gemini",
      "navamsha_lord": "Mercury",
      "degrees": "6° 40' - 10° 00' Aries"
    },
    {
      "pada": 4,
      "navamsha": "Cancer",
      "navamsha_lord": "Moon",
      "degrees": "10° 00' - 13° 20' Aries"
    }
  ]
}
```

### Ruling Forces
```json
{
  "ruling_planet": "Ketu",
  "ruling_deity": "Ashwini Kumaras (Divine Physicians)",
  "deity_description": "Twin sons of Surya, celestial healers",
  "deity_powers": ["Healing", "Swift action", "Magical rejuvenation"],
  
  "animal_symbol": "Male horse (Ashwa)",
  "gana": "Deva (Divine)",
  "nature": "Laghu (Light), Sheeta (Cool)",
  "gunas": "Rajas-Rajas-Rajas"
}
```

### Characteristics & Significations
```json
{
  "primary_motivation": "Dharma (Righteousness)",
  "primary_desire": "Spiritual liberation",
  
  "positive_qualities": [
    "Swift action",
    "Healing ability",
    "Magical powers",
    "Adventurous",
    "Independent",
    "Attractive appearance",
    "Love of nature",
    "Helping others"
  ],
  
  "negative_qualities": [
    "Impatient",
    "Impulsive",
    "Restless",
    "Stubborn",
    "Aggressive when challenged"
  ],
  
  "professions": [
    "Physicians",
    "Healers",
    "Veterinarians", 
    "Military",
    "Athletes",
    "Transport/travel industry",
    "Herbalists"
  ]
}
```

### Muhurta (Electional) Uses
```json
{
  "favorable_for": [
    "Starting new ventures",
    "Healing treatments",
    "Buying vehicles/horses",
    "Beginning journeys",
    "Sports/athletics",
    "Medical procedures",
    "Wearing new clothes/ornaments"
  ],
  
  "unfavorable_for": [
    "Marriages (not ideal)",
    "Lending money",
    "Long-term investments",
    "Activities requiring patience"
  ]
}
```

### Compatibility
```json
{
  "yoni_animal": "Horse (male)",
  "compatible_nakshatras": ["Hasta", "Ashlesha"],
  "incompatible_nakshatras": ["Bharani", "Pushya"],
  
  "marriage_compatibility": {
    "best_matches": ["List based on nakshatra matching"],
    "worst_matches": []
  }
}
```

### Spiritual Aspects
```json
{
  "shakti_power": "Shidhra Vyapani Shakti",
  "power_meaning": "Power to quickly reach things",
  "spiritual_lesson": "Swift action with healing intent",
  
  "result_of_shakti": "Attainment of desired objects",
  "activity": "Reaching",
  
  "tree_species": "Butea monosperma (Flame of the forest)",
  "caste": "Vaishya (Merchant class)",
  "sound_syllables": ["Chu", "Che", "Cho", "La"]
}
```

### Source Reference
```json
{
  "primary_source": "Nakshatra Jyotish",
  "author": "Raghunandan Prasad Gaud",
  "supplementary": "BPHS references",
  "traditional_sources": ["Muhurta Chintamani", "Jataka Parijata"]
}
```

---

## Part 3: Hora System (Vedic Planetary Hours)

### Calculation Method
```text
FROM BPHS Chapter 5: "Special Ascendants"

Hora Lagna = Ascendant for each planetary hour

EXTRACTION NEEDED:
- How Hora differs from Western planetary hours
- Calculation methodology
- Special considerations
- Use in predictions
```

### Hora Lord Sequence
```json
{
  "day_sequence": ["Sun", "Venus", "Mercury", "Moon", "Saturn", "Jupiter", "Mars"],
  "night_sequence": "Same as day",
  
  "sunday_hours": {
    "day": ["Sun", "Venus", "Mercury", "Moon", "Saturn", "Jupiter", "Mars", "Sun", "Venus", "Mercury", "Moon", "Saturn"],
    "night": ["Jupiter", "Mars", "Sun", "Venus", "Mercury", "Moon", "Saturn", "Jupiter", "Mars", "Sun", "Venus", "Mercury"]
  },
  // ... for all 7 days
}
```

---

## Extraction Process

### For BPHS (Primary Source)

```python
def extract_navagraha_from_bphs(filepath):
    """
    Extract from Chapter 3: Planetary Characters and Description
    """
    
    planets = {
        "Surya": {},
        "Chandra": {},
        "Mangala": {},
        "Budha": {},
        "Guru": {},
        "Shukra": {},
        "Shani": {},
        "Rahu": {},
        "Ketu": {}
    }
    
    # Extract from structured sections:
    # - Names of planets
    # - Benefics and malefics
    # - Planetary governances
    # - Deities
    # - Colors, etc.
    
    for planet in planets:
        planets[planet] = {
            "name": extract_name(planet),
            "deity": extract_deity(planet),
            "nature": extract_nature(planet),
            "exaltation": extract_exaltation(planet),
            "debilitation": extract_debilitation(planet),
            # ... etc
        }
    
    return planets
```

### For Nakshatra Jyotish

```python
def extract_nakshatras(filepath):
    """
    Extract all 27 nakshatras
    Note: File has Hindi text mixed with English
    """
    
    nakshatras = []
    
    # Look for pattern:
    # Each nakshatra has:
    # - Name in Devanagari
    # - Transliteration
    # - Description
    # - Deity
    # - Characteristics
    
    for i in range(1, 28):
        nakshatra = {
            "number": i,
            "name_sanskrit": extract_devanagari(i),
            "name_transliteration": extract_transliteration(i),
            "deity": extract_deity(i),
            "pada_divisions": extract_padas(i),
            "ruling_planet": extract_ruler(i),
            # ... etc
        }
        nakshatras.append(nakshatra)
    
    return nakshatras
```

---

## Quality Checks

### Navagraha Validations:
- [ ] All 9 planets present
- [ ] Each has deity
- [ ] Each has mantra (Sanskrit + transliteration)
- [ ] Exaltation/debilitation degrees specified
- [ ] Natural relationships complete
- [ ] Day of week assigned
- [ ] Hora sequence position noted

### Nakshatra Validations:
- [ ] All 27 nakshatras present
- [ ] Degrees span exactly 360° (27 × 13°20')
- [ ] Each has 4 padas
- [ ] Ruling planets assigned (repeating pattern)
- [ ] Deities named
- [ ] Symbols described
- [ ] No gaps or overlaps in degree coverage

---

## Output Format

### JSON Structure
```json
{
  "tradition": "Vedic",
  "source": {
    "primary": "Brihat Parashara Hora Shastra",
    "translator": "R. Santhanam",
    "supplementary": ["Nakshatra Jyotish by Raghunandan Prasad Gaud"]
  },
  "extracted_date": "2026-02-13",
  
  "navagraha": [
    {
      // Surya (Sun)
    },
    {
      // Chandra (Moon)
    },
    // ... 9 total
  ],
  
  "nakshatras": [
    {
      // 1. Ashwini
    },
    {
      // 2. Bharani
    },
    // ... 27 total
  ],
  
  "hora_system": {
    "calculation_method": "...",
    "day_sequences": {},
    "applications": []
  }
}
```

---

## Priority Fields for MVP

**Must Have:**
- Planet/nakshatra names (Sanskrit + English)
- Deities
- Basic mantras
- Ruling planets
- Degree positions
- Primary significations

**Should Have:**
- Detailed correspondences
- Pada divisions
- Exaltation/debilitation
- Remedies

**Nice to Have:**
- Mythology stories
- Detailed remedies
- Compatibility tables
- Professional associations

---

## Estimated Extraction Time

- **Navagraha (9 planets)**: 6-8 hours
- **Nakshatras (27)**: 12-15 hours
- **Hora system**: 3-4 hours
- **Validation & cross-check**: 5-6 hours
- **Total**: 26-33 hours

---

## Special Considerations

### Sanskrit Text Handling:
- Devanagari script requires UTF-8
- Transliteration standards (IAST vs simple)
- Diacritical marks preservation

### Hindi Sections:
- Nakshatra Jyotish has Hindi mixed with English
- May need translation or extraction from English portions only
- Cross-reference with English BPHS text

### Pronunciation:
- Critical for mantras
- Need native Sanskrit speaker for audio
- IPA notation helpful

---

Last Updated: February 13, 2026
Status: Ready for extraction
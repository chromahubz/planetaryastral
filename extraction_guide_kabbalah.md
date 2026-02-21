# Kabbalah Sources - Extraction Guide

## Source Books Available

### 1. Book of The Hidden Name (Maximus Avery)
**File:** `Book_of_The_Hidden_Name_Magic_of_The_Shem_Ha-Mephorash_Angels_Maximus_Avery.txt`
**Status:** ✅ TEXT - Clean extraction
**Priority:** ⭐⭐⭐⭐⭐ CRITICAL

---

## What We Need to Extract

### 72 Angels of Shem Ha-Mephorash

For EACH of the 72 angels, extract:

#### Basic Information
```json
{
  "number": 1,
  "name": "Vehuiah",
  "hebrew": "והו",
  "transliteration": "Vav-Hey-Vav",
  "meaning": "God Who is Higher Than All Creatures",
  "pronunciation_guide": "veh-WHO-yah"
}
```

#### Hierarchical Position
```json
{
  "choir": "Seraphim",
  "archangel": "Metatron",
  "sephira": "Kether",
  "decan": 1,
  "quinance": 1,
  "position_in_choir": 1
}
```

#### Astrological Correspondences
```json
{
  "zodiac_sign": "Aries",
  "degree_start": 0,
  "degree_end": 5,
  "element": "Fire",
  "planet": "Mars",
  "tarot_card": "2 of Wands"
}
```

#### Timing
```json
{
  "planetary_hour": {
    "time_start": "12:00 AM",
    "time_end": "12:20 AM",
    "duration_minutes": 20
  },
  "dates_of_regency": [
    "March 21-25",
    "March 20",
    "May 31",
    "August 11",
    "October 22",
    "January 2"
  ]
}
```

#### Physical Correspondences
```json
{
  "color": "Red",
  "gemstone": "Chrysocolla",
  "metal": "Neptunium, Bronze",
  "herb": "Iris Root, Gardenia",
  "incense": "1/3 Frankincense, 2/3 Amber",
  "direction": "East",
  "gematria": 32
}
```

#### Invocation
```json
{
  "psalm_reference": "3:4",
  "psalm_hebrew": "ואתה ה' מגן בעדי כבודי ומרים ראשי",
  "psalm_latin": "Et tu Domine susceptor meues es, gloria mea et exaltans caput meum",
  "psalm_english": "And thou, O Lord, art my guardian, and exaltest my head"
}
```

#### Powers & Purposes
```json
{
  "primary_purposes": [
    "Leadership and new beginnings",
    "Willpower and determination",
    "Breaking bad habits",
    "Healing physical ailments",
    "Confidence and charisma",
    "Focus on groundbreaking projects"
  ],
  "detailed_powers": [
    "Advises being bold and transcendent in one's specialization",
    "Creates aura of charisma around those who use this seal",
    "Teaches ways to create opportunities for success by transforming mindset",
    "Provides tremendous abilities of focus and concentration",
    "Strengthens resolve and emboldens to conclude difficult work",
    "Helps to break a habit or create a new one",
    "Creates aura of confidence, charisma, and daring",
    "Provides powerful array of abilities for treatment of physical ailments or depression",
    "Encourages meditation before taking action",
    "Helps avoid starting into ill-fated enterprise",
    "Provides support to generate energy and avoid laziness",
    "Helps cancel stubbornness and authoritarian tendencies"
  ]
}
```

#### Counterbalance
```json
{
  "opposing_demon": "Bael",
  "shadow_aspects": "Stubbornness, authoritarian tendencies, impulsiveness"
}
```

#### Source Reference
```json
{
  "book": "Book of The Hidden Name",
  "author": "Maximus Avery",
  "publisher": "Empyrus Publishing",
  "year": 2020,
  "line_reference": "3194-3400",
  "page_equivalent": "Angel 1 section"
}
```

---

## Extraction Process

### Step 1: Locate Angel Sections
```bash
# Each angel follows this pattern:
# ANGEL NAME (all caps)
# Followed by description
# Ends with "INVOCATION OF [NAME]"

grep -n "^[A-Z][A-Z]* *$" file.txt | head -80
```

### Step 2: Extract Structured Data
For each angel (1-72):

1. **Find section boundaries**
   - Start: Angel name in caps
   - End: "INVOCATION OF" or next angel name

2. **Parse correspondences table**
   - Look for pattern: "Correspondence_name: .... value"
   - Extract systematically

3. **Extract powers list**
   - Bullet points starting with "•" or "e"
   - Clean formatting

4. **Extract invocation**
   - Psalm reference
   - Three language versions

### Step 3: Validate Data
- Ensure all 72 angels extracted
- Check for missing fields
- Verify gematria calculations
- Cross-reference zodiac positions (should be continuous 0-360°)

---

## Sample Extraction Script Structure

```python
import re

def extract_angel(text, angel_number):
    """Extract single angel data"""
    
    angel_data = {
        "number": angel_number,
        "name": extract_name(text),
        "hebrew": extract_hebrew(text),
        "meaning": extract_meaning(text),
        "choir": extract_choir(text),
        "archangel": extract_archangel(text),
        "sephira": extract_sephira(text),
        "zodiac": extract_zodiac(text),
        "planetary_hour": extract_hour(text),
        "dates": extract_dates(text),
        "correspondences": {
            "color": extract_correspondence(text, "Color"),
            "gemstone": extract_correspondence(text, "Gemstone"),
            "metal": extract_correspondence(text, "Metal"),
            # ... etc
        },
        "psalm": extract_psalm(text),
        "powers": extract_powers(text),
        "demon": extract_demon(text),
        "source": {
            "book": "Book of The Hidden Name",
            "author": "Maximus Avery",
            "line_ref": get_line_numbers(text)
        }
    }
    
    return angel_data

def extract_all_72_angels(filepath):
    """Main extraction function"""
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    angels = []
    
    # Find all angel sections
    sections = split_into_angels(content)
    
    for i, section in enumerate(sections[:72]):
        angel = extract_angel(section, i + 1)
        angels.append(angel)
        validate_angel(angel)
    
    return angels
```

---

## Quality Checks

### Mandatory Validations:
- [ ] All 72 angels present
- [ ] No duplicate names
- [ ] Zodiac positions continuous (0° to 360°)
- [ ] All dates valid
- [ ] All psalms have 3 translations
- [ ] No missing critical fields
- [ ] Gematria values calculated correctly
- [ ] Choir assignments valid (8-9 angels per choir)
- [ ] Archangels match traditional associations

### Cross-Reference Checks:
- [ ] Verify against Sepher Raziel
- [ ] Compare with traditional sources
- [ ] Check Hebrew spelling accuracy
- [ ] Validate psalm references

---

## Output Format

### JSON Structure
```json
{
  "tradition": "Kabbalah",
  "system": "Shem Ha-Mephorash",
  "total_entities": 72,
  "source": {
    "primary": "Book of The Hidden Name by Maximus Avery",
    "supplementary": ["Sepher Raziel Hemelach"]
  },
  "extracted_date": "2026-02-13",
  "angels": [
    {
      // Angel 1 - Vehuiah
    },
    {
      // Angel 2 - Jeliel
    },
    // ... through 72
  ],
  "metadata": {
    "choirs": [
      {
        "name": "Seraphim",
        "archangel": "Metatron",
        "sephira": "Kether",
        "angels": [1, 2, 3, 4, 5, 6, 7, 8]
      },
      // ... 9 total choirs
    ]
  }
}
```

### Database SQL
```sql
-- Insert script template
INSERT INTO entities (
    type, tradition, number, name, 
    hebrew, meaning, pronunciation,
    choir, archangel, sephira,
    zodiac_sign, degree_start, degree_end,
    element, planet, color, gemstone, metal,
    herb, incense, direction, gematria,
    psalm_ref, psalm_hebrew, psalm_latin, psalm_english,
    powers, opposing_demon,
    source_book, source_author, source_reference
) VALUES (
    'angel', 'kabbalah', 1, 'Vehuiah',
    'והו', 'God Who is Higher Than All Creatures', 'veh-WHO-yah',
    'Seraphim', 'Metatron', 'Kether',
    'Aries', 0, 5,
    'Fire', 'Mars', 'Red', 'Chrysocolla', 'Neptunium, Bronze',
    'Iris Root, Gardenia', '1/3 Frankincense, 2/3 Amber', 'East', 32,
    '3:4', '...', '...', '...',
    '["Leadership", "New beginnings", ...]', 'Bael',
    'Book of The Hidden Name', 'Maximus Avery', 'line 3194-3400'
);
```

---

## Additional Tables Needed

### Correspondence Cross-Reference
```sql
-- Maps purposes to angels
CREATE TABLE purpose_angel_mapping (
    purpose VARCHAR(100),
    angel_id INT,
    effectiveness_rating INT -- 1-5
);

-- Example data
INSERT INTO purpose_angel_mapping VALUES
('Prosperity', 4, 5),  -- Angel 4 (Jeliel) excellent for prosperity
('Healing', 1, 4),      -- Angel 1 (Vehuiah) good for healing
-- etc.
```

### Planetary Hour Schedule
```sql
-- Pre-calculated for quick lookup
CREATE TABLE planetary_hours (
    day_of_week INT,
    is_day BOOLEAN,
    hour_number INT,
    ruling_planet VARCHAR(20),
    angel_id INT
);
```

---

## Next Steps After Extraction

1. **Validate with Expert**
   - Send to Kabbalah consultant
   - Verify Hebrew accuracy
   - Check traditional alignment

2. **Create Audio Script**
   - List all names needing pronunciation
   - List all psalms needing recording
   - Prepare for voice actor

3. **Generate Content**
   - Entity detail pages
   - Learning modules
   - Ritual templates

4. **Build Search Index**
   - Tag by purpose
   - Tag by timing
   - Tag by correspondences

---

## Estimated Extraction Time

- **Manual extraction**: 40-60 hours (very tedious)
- **Semi-automated**: 10-15 hours (scripting + validation)
- **Fully automated**: 2-4 hours (if script works perfectly)

**Recommendation:** Semi-automated approach
- Write extraction script
- Manual validation
- Expert review

---

## Priority Fields for MVP

**Must Have:**
- Name, meaning
- Zodiac position
- Planetary hour
- Primary purposes (top 3-5)
- Psalm invocation

**Should Have:**
- All correspondences
- Detailed powers
- Dates of regency

**Nice to Have:**
- Gematria
- Opposing demon
- Extended descriptions

---

Last Updated: February 13, 2026
Status: Ready for extraction
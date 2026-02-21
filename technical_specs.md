# Divine Timing - Technical Specifications

## System Architecture

### Overall Structure

```
┌─────────────────────────────────────────────────────────────┐
│                     CLIENT LAYER                            │
│  ┌──────────┬──────────┬──────────┬──────────┬──────────┐  │
│  │   Web    │   iOS    │ Android  │ Browser  │  Voice   │  │
│  │   App    │   App    │   App    │   Ext    │   API    │  │
│  └──────────┴──────────┴──────────┴──────────┴──────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      API GATEWAY                            │
│                  (REST + GraphQL + WebSocket)               │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   APPLICATION LAYER                         │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Core Services                                       │  │
│  │  ├─ Astronomical Calculation Engine                  │  │
│  │  ├─ Angel/Deity Matching Service                     │  │
│  │  ├─ Notification Orchestration                       │  │
│  │  ├─ User Personalization Engine                      │  │
│  │  ├─ Ritual Builder Service                           │  │
│  │  ├─ Audio Streaming Service                          │  │
│  │  ├─ Learning Path Manager                            │  │
│  │  └─ Community Service                                │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      DATA LAYER                             │
│  ┌─────────────┬──────────────┬──────────────────────────┐ │
│  │ PostgreSQL  │    Redis     │    MongoDB (optional)    │ │
│  │ (primary)   │   (cache)    │    (logs/analytics)      │ │
│  └─────────────┴──────────────┴──────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   EXTERNAL SERVICES                         │
│  ├─ Swiss Ephemeris (astronomical data)                    │
│  ├─ CDN (audio/images - Cloudflare)                        │
│  ├─ Push Notifications (Firebase/APNs)                     │
│  ├─ Email Service (SendGrid)                               │
│  ├─ Analytics (Mixpanel/PostHog)                           │
│  └─ Error Tracking (Sentry)                                │
└─────────────────────────────────────────────────────────────┘
```

---

## Core Calculation Engine

### Astronomical Calculation Service

```python
class AstronomicalEngine:
    """
    Core service for all astronomical calculations
    Uses Swiss Ephemeris for precision
    """
    
    def __init__(self):
        self.ephemeris = SwissEph()
        self.cache = RedisCache()
    
    def get_planetary_positions(
        self, 
        datetime: DateTime, 
        location: Location
    ) -> Dict[Planet, Position]:
        """
        Calculate current positions of all planets
        
        Returns:
        {
            'Sun': {'longitude': 323.45, 'latitude': 0.0, ...},
            'Moon': {'longitude': 156.78, 'latitude': 5.2, ...},
            'Mercury': {...},
            ...
        }
        
        Caches results for 1 minute (planets don't move that fast)
        """
        cache_key = f"positions:{datetime.isoformat()}:{location.id}"
        cached = self.cache.get(cache_key)
        if cached:
            return cached
            
        positions = {}
        for planet in PLANETS:
            jd = self.datetime_to_julian_day(datetime)
            pos = self.ephemeris.calc_ut(jd, planet)
            positions[planet] = {
                'longitude': pos[0],
                'latitude': pos[1],
                'distance': pos[2],
                'speed': pos[3]
            }
        
        self.cache.set(cache_key, positions, ttl=60)
        return positions
    
    def calculate_planetary_hour(
        self,
        datetime: DateTime,
        location: Location,
        method: str = "classical"
    ) -> PlanetaryHour:
        """
        Calculate current planetary hour
        
        Args:
            method: "classical" (unequal) or "equal"
        
        Returns:
            PlanetaryHour object with:
            - ruling_planet
            - start_time
            - end_time
            - hour_number (1-12)
            - day_or_night
        """
        # Get sunrise/sunset for location
        sunrise = self.calculate_sunrise(datetime.date(), location)
        sunset = self.calculate_sunset(datetime.date(), location)
        
        # Determine if day or night
        is_day = sunrise <= datetime.time() < sunset
        
        if method == "classical":
            # Unequal hours (traditional)
            if is_day:
                total_duration = sunset - sunrise
                hour_duration = total_duration / 12
                start_time = sunrise
            else:
                next_sunrise = self.calculate_sunrise(
                    datetime.date() + timedelta(days=1), 
                    location
                )
                total_duration = next_sunrise - sunset
                hour_duration = total_duration / 12
                start_time = sunset
                
        else:  # equal hours
            hour_duration = timedelta(hours=1)
            start_time = datetime.replace(hour=0, minute=0)
        
        # Calculate which hour we're in
        elapsed = datetime.time() - start_time
        hour_number = int(elapsed / hour_duration) + 1
        
        # Get ruling planet based on day and hour
        day_planet = self.get_day_ruler(datetime.weekday())
        hour_planet = self.get_hour_ruler(day_planet, hour_number)
        
        return PlanetaryHour(
            planet=hour_planet,
            start=start_time + (hour_duration * (hour_number - 1)),
            end=start_time + (hour_duration * hour_number),
            number=hour_number,
            is_day=is_day
        )
    
    def calculate_lunar_mansion(
        self,
        datetime: DateTime,
        system: str = "tropical"  # or "sidereal"
    ) -> LunarMansion:
        """
        Calculate current lunar mansion (1-28 or 1-27)
        
        Args:
            system: "tropical" (28 mansions) or "sidereal" (27 nakshatras)
        """
        moon_pos = self.get_planetary_positions(datetime, None)['Moon']
        moon_longitude = moon_pos['longitude']
        
        if system == "tropical":
            # 28 mansions, 12°51'26" each
            mansion_size = 360 / 28
            mansion_number = int(moon_longitude / mansion_size) + 1
            return LUNAR_MANSIONS_28[mansion_number]
            
        else:  # sidereal
            # Apply ayanamsa correction
            ayanamsa = self.calculate_ayanamsa(datetime)
            sidereal_longitude = (moon_longitude - ayanamsa) % 360
            
            # 27 nakshatras, 13°20' each
            nakshatra_size = 360 / 27
            nakshatra_number = int(sidereal_longitude / nakshatra_size) + 1
            return NAKSHATRAS_27[nakshatra_number]
    
    def get_active_angels(
        self,
        datetime: DateTime,
        location: Location,
        tradition: str = "all"
    ) -> List[Angel]:
        """
        Get all angels/deities active at this moment
        """
        active = []
        
        # Planetary hour angel
        hour = self.calculate_planetary_hour(datetime, location)
        if tradition in ["all", "kabbalah"]:
            active.append(PLANETARY_ANGELS[hour.planet])
        
        # Quinance angel (72 angels)
        if tradition in ["all", "kabbalah"]:
            sun_pos = self.get_planetary_positions(datetime, location)['Sun']
            sun_longitude = sun_pos['longitude']
            quinance = int(sun_longitude / 5)  # 5° divisions
            active.append(SHEM_HA_MEPHORASH[quinance])
        
        # Vedic hora deity
        if tradition in ["all", "vedic"]:
            vedic_hour = self.calculate_vedic_hora(datetime, location)
            active.append(NAVAGRAHA[vedic_hour.planet])
        
        # Lunar mansion deity
        if tradition in ["all", "vedic"]:
            nakshatra = self.calculate_lunar_mansion(datetime, "sidereal")
            active.append(nakshatra.deity)
        
        # Hermetic Olympic spirit
        if tradition in ["all", "hermetic"]:
            active.append(OLYMPIC_SPIRITS[hour.planet])
        
        return active
```

---

## Database Schema

### PostgreSQL Tables

```sql
-- Users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE,
    created_at TIMESTAMP DEFAULT NOW(),
    last_login TIMESTAMP,
    
    -- Birth data (encrypted)
    birth_date DATE,
    birth_time TIME,
    birth_location_lat DECIMAL(10, 8),
    birth_location_lng DECIMAL(11, 8),
    birth_location_name VARCHAR(255),
    timezone VARCHAR(50),
    
    -- Preferences
    preferred_traditions JSONB,  -- ['kabbalah', 'vedic', ...]
    notification_settings JSONB,
    ayanamsa_preference VARCHAR(20),  -- 'lahiri', 'raman', etc.
    
    -- Learning progress
    learning_level INT DEFAULT 1,
    completed_lessons JSONB,
    
    -- Privacy
    is_anonymous BOOLEAN DEFAULT false,
    
    -- Subscription
    subscription_tier VARCHAR(20) DEFAULT 'free',
    subscription_expires_at TIMESTAMP
);

-- Angels & Deities master table
CREATE TABLE entities (
    id SERIAL PRIMARY KEY,
    type VARCHAR(50),  -- 'angel', 'deity', 'spirit'
    tradition VARCHAR(50),  -- 'kabbalah', 'vedic', 'hermetic'
    name VARCHAR(255),
    name_transliteration VARCHAR(255),
    name_native TEXT,  -- Hebrew, Sanskrit, etc.
    
    meaning TEXT,
    description TEXT,
    powers JSONB,  -- Array of powers/purposes
    
    -- Correspondences
    planet VARCHAR(20),
    element VARCHAR(20),
    direction VARCHAR(20),
    color VARCHAR(50),
    gemstone VARCHAR(50),
    metal VARCHAR(50),
    herb VARCHAR(100),
    incense VARCHAR(100),
    
    -- Timing
    zodiac_start DECIMAL(5, 2),  -- 0-360 degrees
    zodiac_end DECIMAL(5, 2),
    planetary_hours JSONB,  -- Which hours they rule
    days_of_week JSONB,
    
    -- References
    source_texts JSONB,
    
    -- Media
    audio_pronunciation_url VARCHAR(500),
    audio_invocation_url VARCHAR(500),
    audio_guided_blessing_url VARCHAR(500),
    image_url VARCHAR(500)
);

-- Lunar Mansions table
CREATE TABLE lunar_mansions (
    id SERIAL PRIMARY KEY,
    number INT,  -- 1-28 or 1-27
    system VARCHAR(20),  -- 'tropical' or 'sidereal'
    
    name_arabic VARCHAR(100),
    name_latin VARCHAR(100),
    name_sanskrit VARCHAR(100),
    name_hebrew VARCHAR(100),
    
    degree_start DECIMAL(6, 4),
    degree_end DECIMAL(6, 4),
    
    ruling_planet VARCHAR(20),
    deity_id INT REFERENCES entities(id),
    
    symbol TEXT,
    meaning TEXT,
    
    purposes JSONB,
    favorable_activities JSONB,
    unfavorable_activities JSONB,
    
    talisman_description TEXT,
    talisman_image_url VARCHAR(500)
);

-- User intentions
CREATE TABLE user_intentions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT NOW(),
    
    intention_type VARCHAR(50),  -- 'prosperity', 'healing', etc.
    description TEXT,
    is_active BOOLEAN DEFAULT true,
    
    -- AI matching
    recommended_entities JSONB,  -- Which angels/deities
    optimal_times JSONB  -- Calculated optimal windows
);

-- Rituals
CREATE TABLE rituals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT NOW(),
    
    title VARCHAR(255),
    intention VARCHAR(255),
    
    -- Timing
    optimal_datetime TIMESTAMP,
    duration_minutes INT,
    
    -- Structure
    steps JSONB,  -- Array of ritual steps
    
    -- Entities involved
    entities JSONB,  -- Angels/deities to invoke
    
    -- Completed
    completed_at TIMESTAMP,
    user_notes TEXT
);

-- Notifications log
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT NOW(),
    
    type VARCHAR(50),  -- 'hour_change', 'personal_angel', etc.
    title VARCHAR(255),
    body TEXT,
    
    delivered_at TIMESTAMP,
    opened_at TIMESTAMP,
    action_taken VARCHAR(50)  -- 'dismissed', 'viewed_blessing', etc.
);

-- User activity log
CREATE TABLE activity_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT NOW(),
    
    activity_type VARCHAR(50),
    entity_id INT REFERENCES entities(id),
    
    metadata JSONB  -- Additional context
);

-- Synchronicity tracking
CREATE TABLE synchronicities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    occurred_at TIMESTAMP,
    logged_at TIMESTAMP DEFAULT NOW(),
    
    description TEXT,
    
    -- Cosmic context at time of event
    planetary_hour VARCHAR(50),
    active_entities JSONB,
    moon_phase DECIMAL(5, 2),
    
    -- User tags
    tags JSONB,
    significance_rating INT  -- 1-5
);

-- Caching table for expensive calculations
CREATE TABLE calculation_cache (
    cache_key VARCHAR(255) PRIMARY KEY,
    result JSONB,
    created_at TIMESTAMP DEFAULT NOW(),
    expires_at TIMESTAMP
);

CREATE INDEX idx_cache_expires ON calculation_cache(expires_at);

-- Indexes for performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_entities_tradition ON entities(tradition);
CREATE INDEX idx_entities_planet ON entities(planet);
CREATE INDEX idx_lunar_mansions_system ON lunar_mansions(system);
CREATE INDEX idx_notifications_user_delivered ON notifications(user_id, delivered_at);
CREATE INDEX idx_activity_user_created ON activity_log(user_id, created_at);
```

---

## API Endpoints

### REST API Structure

```
BASE URL: https://api.divinetiming.app/v1

AUTHENTICATION:
- JWT tokens
- Refresh token rotation
- Optional anonymous mode (limited features)

RATE LIMITING:
- Free tier: 100 requests/hour
- Premium: 1000 requests/hour
- Burst: 20 requests/minute

ENDPOINTS:

┌─────────────────────────────────────────────────────────────┐
│ COSMIC TIMING                                               │
├─────────────────────────────────────────────────────────────┤
│ GET  /current-moment                                        │
│      Returns: All active energies right now                 │
│      Query params: ?location=lat,lng&traditions=...         │
│                                                             │
│ GET  /planetary-hour                                        │
│      Returns: Current planetary hour details                │
│                                                             │
│ GET  /lunar-mansion                                         │
│      Returns: Current lunar mansion                         │
│                                                             │
│ GET  /active-angels                                         │
│      Returns: All active angels/deities                     │
│                                                             │
│ GET  /upcoming-transitions                                  │
│      Returns: Next 24-48 hours of transitions               │
│      Query params: ?hours=24                                │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ ENTITIES (Angels, Deities, Spirits)                        │
├─────────────────────────────────────────────────────────────┤
│ GET  /entities                                              │
│      Returns: List of all entities                          │
│      Query params: ?tradition=kabbalah&type=angel           │
│                                                             │
│ GET  /entities/:id                                          │
│      Returns: Full entity details                           │
│                                                             │
│ GET  /entities/:id/audio                                    │
│      Returns: Audio file URLs                               │
│                                                             │
│ GET  /entities/search                                       │
│      Query params: ?q=healing&tradition=vedic               │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ PERSONALIZATION                                             │
├─────────────────────────────────────────────────────────────┤
│ POST /users/birth-chart                                     │
│      Body: {date, time, location}                           │
│      Returns: Natal angels, nakshatras, etc.                │
│                                                             │
│ GET  /users/natal-angels                                    │
│      Returns: User's natal angel assignments                │
│                                                             │
│ GET  /users/transits                                        │
│      Returns: Current transits to natal chart               │
│                                                             │
│ POST /users/intentions                                      │
│      Body: {type, description}                              │
│      Returns: AI-matched recommendations                    │
│                                                             │
│ GET  /users/optimal-times                                   │
│      Query: ?intention_id=uuid                              │
│      Returns: Upcoming optimal timing windows               │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ RITUALS                                                     │
├─────────────────────────────────────────────────────────────┤
│ POST /rituals                                               │
│      Body: {intention, preferences}                         │
│      Returns: AI-generated ritual structure                 │
│                                                             │
│ GET  /rituals/:id                                           │
│      Returns: Ritual details                                │
│                                                             │
│ PUT  /rituals/:id                                           │
│      Body: Modified ritual                                  │
│                                                             │
│ POST /rituals/:id/complete                                  │
│      Body: {notes, experience}                              │
│      Logs completion                                        │
│                                                             │
│ GET  /rituals/templates                                     │
│      Returns: Pre-made ritual templates                     │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ LEARNING                                                    │
├─────────────────────────────────────────────────────────────┤
│ GET  /learning/path                                         │
│      Returns: User's current learning progression           │
│                                                             │
│ GET  /learning/lessons                                      │
│      Returns: Available lessons                             │
│                                                             │
│ POST /learning/lessons/:id/complete                         │
│      Marks lesson as complete                               │
│                                                             │
│ GET  /learning/progress                                     │
│      Returns: Overall progress stats                        │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ COMMUNITY (Premium)                                         │
├─────────────────────────────────────────────────────────────┤
│ GET  /community/collective-intentions                       │
│      Returns: Current global focuses                        │
│                                                             │
│ POST /community/join                                        │
│      Body: {intention_type}                                 │
│                                                             │
│ GET  /community/insights                                    │
│      Returns: Shared wisdom (anonymous)                     │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ NOTIFICATIONS                                               │
├─────────────────────────────────────────────────────────────┤
│ POST /notifications/register                                │
│      Body: {device_token, platform, preferences}            │
│                                                             │
│ PUT  /notifications/preferences                             │
│      Body: {frequency, types, quiet_hours}                  │
│                                                             │
│ GET  /notifications/history                                 │
│      Returns: Past notifications                            │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ ANALYTICS & INSIGHTS                                        │
├─────────────────────────────────────────────────────────────┤
│ GET  /insights/patterns                                     │
│      Returns: Detected synchronicity patterns               │
│                                                             │
│ GET  /insights/retroactive                                  │
│      Query: ?date=2026-02-10                                │
│      Returns: What energies were active                     │
│                                                             │
│ POST /insights/log-event                                    │
│      Body: {event, timestamp}                               │
│      Logs for pattern detection                             │
└─────────────────────────────────────────────────────────────┘
```

---

## WebSocket Events

For real-time updates:

```javascript
// Connect
const ws = new WebSocket('wss://api.divinetiming.app/ws');

// Subscribe to events
ws.send(JSON.stringify({
  type: 'subscribe',
  events: ['hour_change', 'mansion_change', 'personal_transit']
}));

// Receive events
ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  
  switch(data.type) {
    case 'hour_change':
      // {planet, start_time, end_time, angels: [...]}
      updateUI(data);
      break;
      
    case 'personal_transit':
      // {transit_type, planet, aspect, natal_point}
      showNotification(data);
      break;
  }
};
```

---

## Frontend Architecture

### Tech Stack

```
Framework: React (Next.js for web)
State Management: Zustand or Redux Toolkit
Styling: Tailwind CSS + Shadcn UI components
Audio: Howler.js
Charts/Visualizations: D3.js or Recharts
Maps: Mapbox (for location selection)
Animations: Framer Motion
PWA: Workbox (offline support)
```

### Component Structure

```
src/
├── components/
│   ├── cosmic/
│   │   ├── CurrentMoment.tsx
│   │   ├── PlanetaryHour.tsx
│   │   ├── LunarMansion.tsx
│   │   ├── ActiveEntities.tsx
│   │   └── UpcomingTransitions.tsx
│   │
│   ├── entities/
│   │   ├── EntityCard.tsx
│   │   ├── EntityDetail.tsx
│   │   ├── EntityComparison.tsx
│   │   └── AudioPlayer.tsx
│   │
│   ├── ritual/
│   │   ├── RitualBuilder.tsx
│   │   ├── RitualStep.tsx
│   │   ├── RitualTimer.tsx
│   │   └── RitualHistory.tsx
│   │
│   ├── learning/
│   │   ├── LearningPath.tsx
│   │   ├── Lesson.tsx
│   │   ├── Quiz.tsx
│   │   └── ProgressBar.tsx
│   │
│   ├── notifications/
│   │   ├── NotificationCenter.tsx
│   │   ├── NotificationCard.tsx
│   │   └── NotificationSettings.tsx
│   │
│   └── common/
│       ├── AudioPlayer.tsx
│       ├── TraditionToggle.tsx
│       ├── LocationPicker.tsx
│       └── DateTimePicker.tsx
│
├── hooks/
│   ├── useCosmic.ts
│   ├── useAudio.ts
│   ├── useNotifications.ts
│   └── usePersonalization.ts
│
├── services/
│   ├── api.ts
│   ├── websocket.ts
│   ├── astronomical.ts
│   └── storage.ts
│
└── utils/
    ├── formatters.ts
    ├── calculations.ts
    └── validators.ts
```

---

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      CLOUDFLARE                             │
│                   (CDN + DDoS Protection)                   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      LOAD BALANCER                          │
│                   (AWS ALB or similar)                      │
└─────────────────────────────────────────────────────────────┘
                              │
                 ┌────────────┴────────────┐
                 ▼                         ▼
┌────────────────────────┐   ┌────────────────────────┐
│   API SERVERS          │   │   WEB SERVERS          │
│   (Auto-scaling)       │   │   (Static hosting)     │
│   - Docker containers  │   │   - Vercel/Netlify     │
│   - Kubernetes pods    │   │   - S3 + CloudFront    │
└────────────────────────┘   └────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────────┐
│                      DATABASES                              │
│   ┌──────────────┬──────────────┬────────────────────────┐ │
│   │ PostgreSQL   │    Redis     │   S3                   │ │
│   │ (RDS)        │  (ElastiCache)│  (Audio/Images)       │ │
│   │ Multi-AZ     │   Cluster    │   CDN-backed           │ │
│   └──────────────┴──────────────┴────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────────────────────────────┐
│                  BACKGROUND WORKERS                         │
│   - Notification dispatcher                                 │
│   - Calculation pre-warming                                 │
│   - Email sender                                            │
│   - Analytics processor                                     │
└─────────────────────────────────────────────────────────────┘
```

---

## Security Measures

```
┌─────────────────────────────────────────────────────────────┐
│ AUTHENTICATION                                              │
├─────────────────────────────────────────────────────────────┤
│ • JWT tokens (15-min expiry)                                │
│ • Refresh tokens (rotation on use)                          │
│ • OAuth integration (Google, Apple)                         │
│ • 2FA optional (TOTP)                                       │
│ • Device fingerprinting                                     │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ DATA PROTECTION                                             │
├─────────────────────────────────────────────────────────────┤
│ • Birth data encrypted at rest (AES-256)                    │
│ • TLS 1.3 in transit                                        │
│ • Database encryption                                       │
│ • Secrets in AWS Secrets Manager                            │
│ • PII anonymization for analytics                           │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ API SECURITY                                                │
├─────────────────────────────────────────────────────────────┤
│ • Rate limiting (per user/IP)                               │
│ • Input validation & sanitization                           │
│ • SQL injection prevention (parameterized queries)          │
│ • XSS protection                                            │
│ • CSRF tokens                                               │
│ • CORS configuration                                        │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ MONITORING                                                  │
├─────────────────────────────────────────────────────────────┤
│ • Error tracking (Sentry)                                   │
│ • Performance monitoring (New Relic/Datadog)                │
│ • Security scanning (Snyk)                                  │
│ • Penetration testing (quarterly)                           │
│ • Incident response plan                                    │
└─────────────────────────────────────────────────────────────┘
```

---

## Performance Targets

```
┌─────────────────────────────────────────────────────────────┐
│ API RESPONSE TIMES                                          │
├─────────────────────────────────────────────────────────────┤
│ GET /current-moment          <  200ms (p95)                 │
│ GET /entities                <  300ms (p95)                 │
│ POST /rituals                < 1000ms (p95)                 │
│ Astronomical calculations    <  100ms                       │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ WEB APP                                                     │
├─────────────────────────────────────────────────────────────┤
│ First Contentful Paint       < 1.5s                         │
│ Time to Interactive          < 3.0s                         │
│ Lighthouse Score             > 90                           │
│ Core Web Vitals              All "Good"                     │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ AVAILABILITY                                                │
├─────────────────────────────────────────────────────────────┤
│ Uptime SLA                   99.9% (43.8 min/month)         │
│ Database backup              Every 6 hours                  │
│ Disaster recovery            RPO: 1 hour, RTO: 4 hours      │
└─────────────────────────────────────────────────────────────┘
```

---

## Scalability Considerations

```
CURRENT (MVP):
├─ 100-1,000 users
├─ Single region (US-East)
├─ 2 API servers
├─ 1 database instance
└─ Monthly cost: ~$500

GROWTH (10K users):
├─ Multi-region (US, EU)
├─ Auto-scaling: 5-20 servers
├─ Database read replicas
├─ Redis cluster
└─ Monthly cost: ~$3,000

SCALE (100K users):
├─ Global CDN
├─ 50+ servers across regions
├─ Database sharding
├─ Dedicated cache layer
├─ Separate notification service
└─ Monthly cost: ~$15,000

ENTERPRISE (1M+ users):
├─ Multi-cloud (AWS + GCP backup)
├─ Hundreds of servers
├─ Distributed database
├─ Separate microservices
└─ Monthly cost: ~$80,000+
```

---

## Development Workflow

```
┌─────────────────────────────────────────────────────────────┐
│ ENVIRONMENTS                                                │
├─────────────────────────────────────────────────────────────┤
│ Local        → Developer machines                           │
│ Development  → dev.divinetiming.app (auto-deploy from dev) │
│ Staging      → staging.divinetiming.app (pre-production)   │
│ Production   → divinetiming.app (stable)                   │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ CI/CD PIPELINE                                              │
├─────────────────────────────────────────────────────────────┤
│ 1. Code push to GitHub                                      │
│ 2. Automated tests run (Jest, Pytest)                       │
│ 3. Linting (ESLint, Black)                                  │
│ 4. Build Docker image                                       │
│ 5. Security scan                                            │
│ 6. Deploy to staging                                        │
│ 7. Integration tests                                        │
│ 8. Manual approval for production                           │
│ 9. Blue-green deployment                                    │
│ 10. Smoke tests                                             │
│ 11. Rollback ready                                          │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ TESTING STRATEGY                                            │
├─────────────────────────────────────────────────────────────┤
│ Unit tests          → 80% coverage minimum                  │
│ Integration tests   → Critical paths                        │
│ E2E tests           → User journeys (Playwright/Cypress)    │
│ Performance tests   → Load testing with k6                  │
│ Manual QA           → Before production release             │
└─────────────────────────────────────────────────────────────┘
```

---

Last Updated: February 13, 2026
Version: 1.0
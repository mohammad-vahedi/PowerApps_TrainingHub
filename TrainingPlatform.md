# Power Platform Training Platform — Backbone Structure

## Vision

A local React web app powered by Ollama that acts as a **persistent, intelligent tutor** for Power Platform consulting (PL-100, PL-200, PL-400). The tutor remembers everything — topics covered, strengths, weaknesses, last session date — so picking up after days or weeks feels like resuming with a real mentor.

---

## 1. Certification Tracks

### PL-100 — Power Platform App Maker
- Canvas Apps fundamentals
- Power Fx formulas & functions
- Variables: global (`Set`) and context (`UpdateContext`)
- Collections: `Collect`, `ClearCollect`, `Filter`, `LookUp`
- Data sources & delegation
- SharePoint Lists as data source
- Gallery, Form, and Screen navigation
- Working with JSON in Power Apps
- Basic Power Automate triggers

### PL-200 — Power Platform Functional Consultant
- Solution architecture & environment strategy
- Model-driven apps concepts
- Business process flows
- Power Automate cloud flows (triggers, actions, conditions)
- Connectors & connection references
- SharePoint integration patterns
- Dataverse fundamentals (tables, columns, relationships)
- JSON in Power Automate (Parse JSON, Compose, expressions)
- Security roles & sharing (within student account limits)
- ALM basics (solutions, export/import)

### PL-400 — Power Platform Developer
- JavaScript web resources & client scripting
- Client API: `Xrm.Page`, `formContext`, event handlers
- PCF (Power Apps Component Framework) concepts
- Custom connectors with OpenAPI/Swagger (JSON schema)
- Power Automate custom connectors
- Plugin concepts (theory — limited by student account)
- Advanced Power Fx & component libraries
- JSON: parsing, building, transforming in all contexts
- Testing & debugging strategies
- Performance optimization & delegation deep-dives

---

## 2. Learning Modes

### 2.1 Learn Mode
- Ollama explains a concept with examples
- Tutor adapts depth based on learner profile (beginner → advanced)
- Includes Power Fx code snippets, JavaScript samples, JSON examples
- Each lesson ends with a quick comprehension check (1-2 questions)

### 2.2 Quiz Mode
- Multiple choice, fill-in-the-blank, and scenario-based questions
- Difficulty adjusts based on past performance per topic
- Immediate feedback with explanations
- Wrong answers are tracked and revisited in future sessions

### 2.3 Scenario Builder
- Ollama presents a business requirement
- User writes a Power Fx formula, describes a flow, or writes JavaScript
- Tutor evaluates the approach, suggests improvements
- Examples:
  - "A manager needs to approve leave requests over 5 days"
  - "Filter a gallery to show only items created this week"
  - "Parse an API response JSON to extract order details"

### 2.4 Code Challenge
- Fix broken Power Fx formulas
- Debug JavaScript web resource snippets
- Correct malformed JSON structures
- Spot delegation warnings in formulas

### 2.5 Consultant Simulation
- Ollama plays a client with a business problem
- User proposes a solution using Power Platform
- Tutor evaluates: feasibility, best practices, limitations
- Scoped to student account capabilities

### 2.6 Flashcard Mode
- Quick-fire concept review
- Spaced repetition based on confidence scores
- Covers: functions, delegation rules, connector types, JavaScript API methods

---

## 3. Working with JSON (Dedicated Section)

JSON is central to Power Platform development. This section weaves through all cert tracks.

### 3.1 JSON in Power Apps
- `JSON()` function — converting tables/records to JSON strings
- Parsing JSON responses from connectors
- `ParseJSON()` and untyped objects
- Using JSON with `Patch`, `Collect`, and custom connectors

### 3.2 JSON in Power Automate
- Parse JSON action — defining schemas
- Compose action — building JSON payloads
- Expressions: `json()`, `string()`, `array()`
- Working with nested JSON objects and arrays
- Dynamic content from parsed JSON
- Schema generation from sample payloads

### 3.3 JSON in JavaScript (Client Scripting)
- `JSON.parse()` / `JSON.stringify()`
- Fetching and sending JSON via Web API (`Xrm.WebApi`)
- Building request bodies for CRUD operations
- Handling JSON responses and error objects

### 3.4 JSON in Custom Connectors
- OpenAPI/Swagger JSON definitions
- Request/response schema definitions
- Policy templates in JSON format
- Testing connectors with JSON payloads

### 3.5 Practice Scenarios
- "Given this API response JSON, write a Power Automate flow to extract all orders over $100"
- "Create a JSON schema for a custom connector that accepts employee records"
- "Fix this malformed JSON that's breaking your Parse JSON action"
- "Convert a SharePoint list response into a structured collection using ParseJSON()"

---

## 4. Tutor Memory System (Persistent Intelligence)

The core differentiator: **the tutor never forgets.** This is NOT just saving scores — it's building a learner profile that Ollama uses as context for every interaction.

### 4.1 Learner Profile (`data/learner-profile.json`)
```json
{
  "name": "",
  "startDate": "2026-04-24",
  "currentTrack": "PL-100",
  "totalSessions": 0,
  "totalStudyMinutes": 0,
  "lastSessionDate": null,
  "lastSessionSummary": "",
  "overallConfidence": 0,
  "preferredLearningStyle": "scenario-based",
  "notes": []
}
```

### 4.2 Topic Mastery (`data/topic-mastery.json`)
```json
{
  "PL-100": {
    "variables": {
      "status": "in-progress",
      "confidence": 65,
      "questionsAttempted": 12,
      "questionsCorrect": 8,
      "lastPracticed": "2026-04-24",
      "weakPoints": ["UpdateContext vs Set confusion"],
      "strongPoints": ["Global variable declaration"],
      "nextReviewDate": "2026-04-27"
    }
  }
}
```

### 4.3 Session History (`data/sessions.json`)
```json
[
  {
    "id": "session-001",
    "date": "2026-04-24",
    "duration": 45,
    "track": "PL-100",
    "mode": "quiz",
    "topicsCovered": ["variables", "collections"],
    "score": 75,
    "keyMistakes": ["Confused ClearCollect with Collect — didn't realize ClearCollect replaces"],
    "keyInsights": ["Understood delegation limits with SharePoint (2000 items)"],
    "aiSummary": "Good grasp of basic collections. Needs more practice on ClearCollect vs Collect distinction. Ready to move to filtering."
  }
]
```

### 4.4 Weak Areas Queue (`data/review-queue.json`)
```json
[
  {
    "topic": "collections",
    "specificGap": "ClearCollect vs Collect",
    "track": "PL-100",
    "addedDate": "2026-04-24",
    "reviewCount": 0,
    "resolved": false
  }
]
```

### 4.5 How Memory Feeds Into Ollama
Every prompt to Ollama includes a **context block** built from these files:
- Current learner confidence per topic
- Days since last session (adjusts tone: welcome back vs. continuation)
- Unresolved weak areas to weave into new lessons
- What was covered last time (avoid repetition)
- Recommended next topics based on mastery progression

Example system prompt injection:
```
You are a Power Platform tutor. Here is the learner context:
- Last session: 5 days ago, covered Power Fx variables (scored 65%)
- Weak areas: UpdateContext vs Set, delegation with large lists
- Current track: PL-100, next recommended topic: Collections
- Overall confidence: 62%
- Learning style: prefers scenario-based questions

Adjust your teaching accordingly. Reference their weak areas naturally.
Don't repeat what they already know well. Challenge them on weak spots.
```

---

## 5. App Architecture

```
PowerPlatform-Learning/
├── client/                     # React + Vite + Tailwind
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout/         # Sidebar, Header, Navigation
│   │   │   ├── Dashboard/      # Progress overview, welcome back
│   │   │   ├── Learn/          # Lesson viewer, concept cards
│   │   │   ├── Quiz/           # Question display, answer input
│   │   │   ├── Scenario/       # Business scenario builder
│   │   │   ├── CodeChallenge/  # Code editor, fix-the-code UI
│   │   │   ├── Flashcards/     # Flashcard carousel
│   │   │   └── Consultant/     # Client simulation chat
│   │   ├── hooks/              # useOllama, useLearnerProfile, useSession
│   │   ├── context/            # LearnerContext, SessionContext
│   │   ├── utils/              # prompt builders, scoring logic
│   │   └── App.tsx
│   └── index.html
├── server/                     # Node.js + Express
│   ├── routes/
│   │   ├── ollama.js           # Proxy to Ollama API
│   │   ├── learner.js          # CRUD learner profile
│   │   ├── sessions.js         # Session management
│   │   └── progress.js         # Progress & mastery tracking
│   ├── services/
│   │   ├── promptBuilder.js    # Builds context-aware prompts
│   │   ├── sessionManager.js   # Tracks active session, auto-saves
│   │   └── memoryManager.js    # Reads/writes all JSON data files
│   └── server.js
├── data/                       # Persistent JSON storage
│   ├── learner-profile.json
│   ├── topic-mastery.json
│   ├── sessions.json
│   ├── review-queue.json
│   └── flashcards.json
├── prompts/                    # Reusable prompt templates
│   ├── learn.txt
│   ├── quiz.txt
│   ├── scenario.txt
│   ├── code-challenge.txt
│   ├── consultant-sim.txt
│   └── system-context.txt      # Base system prompt with memory injection
└── TrainingPlatform.md         # This file
```

---

## 6. Key Behaviors

### Welcome Back Intelligence
- < 1 day gap: "Let's continue where we left off..."
- 1-3 day gap: "Welcome back! Last time we covered X..."
- 3-7 day gap: "Good to see you again! Quick refresh on X before we continue..."
- 7+ day gap: "It's been a while! Let's do a quick review to warm up..."

### Adaptive Difficulty
- Confidence < 40%: explain fundamentals, simple examples
- Confidence 40-70%: mixed questions, introduce edge cases
- Confidence > 70%: advanced scenarios, tricky delegation questions, consultant-level problems

### Session Auto-Summary
At end of each session (or on app close), the server:
1. Summarizes what was covered via Ollama
2. Identifies new weak areas
3. Updates topic mastery scores
4. Calculates next review dates (spaced repetition)
5. Saves everything to JSON files

### Certification Readiness Score
Per cert track, calculated from:
- Topic mastery averages
- Number of scenarios completed
- Weak areas resolved vs. outstanding
- Days of consistent practice

Display: "PL-100 Readiness: 72% — Focus areas: delegation, collections"

---

## 7. Student Account Constraints

All content respects these limitations:
- No Azure AD / Entra ID administration
- No environment creation or management
- No premium connector access (unless trial)
- No Dataverse direct access (theory only)
- Available: Canvas Apps, Power Automate (standard), SharePoint Lists, Forms
- All scenarios and exercises must be doable within these bounds
- Theory questions can cover admin topics (for cert exams) but practical exercises stay within reach

---

## 8. Recommended Ollama Model

**Primary**: `qwen3.5:9b` — best balance of quality and speed for tutoring
**Fallback**: `qwen3:8b` — lighter, still capable for quiz generation
**Code tasks**: `qwen2.5-coder:7b` — better for JavaScript and JSON challenges

The app can switch models per mode (e.g., coder model for Code Challenges, general model for Learn mode).

# Power Platform Training Hub — Project Structure

## Overview

A full-stack local web application that acts as a persistent, intelligent tutor for Microsoft Power Platform certifications (PL-100, PL-200, PL-400). The AI backend runs entirely on-device via Ollama, ensuring all data stays local. The tutor maintains a memory system across sessions — it remembers what you've studied, where you struggled, and adapts accordingly.

---

## Tech Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **Frontend** | React | 19.x | UI framework (functional components, hooks) |
| **Build tool** | Vite | 8.x | Dev server, HMR, proxy, production bundler |
| **Styling** | Tailwind CSS | 4.x | Utility-first CSS (via `@tailwindcss/vite` plugin) |
| **Routing** | react-router-dom | 7.x | Available but not currently used (manual page state) |
| **Markdown** | react-markdown | 10.x | Renders AI lesson content as formatted HTML |
| **Language** | TypeScript | 6.x | Type safety across the entire client codebase |
| **Backend** | Node.js + Express | 5.x | REST API server |
| **AI Engine** | Ollama | Local | Runs LLMs locally — no cloud API keys needed |
| **AI Models** | qwen3.5:9b, qwen2.5-coder:7b | — | General tutoring / code challenges respectively |
| **Data store** | JSON files on disk | — | Flat-file persistence in `data/` directory |
| **Linting** | ESLint | 10.x | Code quality (React hooks, refresh rules) |

---

## Directory Tree

```
PowerPlatform-Learning/
│
├── client/                          # ── FRONTEND ──────────────────────
│   ├── index.html                   # SPA entry point, mounts #root
│   ├── vite.config.ts               # Vite config: React plugin, Tailwind plugin, API proxy
│   ├── tsconfig.json                # TS project references (app + node configs)
│   ├── tsconfig.app.json            # App TS config: ES2023, react-jsx, bundler resolution
│   ├── tsconfig.node.json           # Node-side TS config (vite.config.ts)
│   ├── eslint.config.js             # ESLint flat config
│   ├── package.json                 # Dependencies & scripts (dev, build, lint, preview)
│   ├── public/
│   │   ├── favicon.svg              # Browser tab icon
│   │   └── icons.svg                # Shared SVG icon sprite
│   └── src/
│       ├── main.tsx                 # React DOM entry — renders <App /> inside StrictMode
│       ├── App.tsx                  # Root component — page router + layout shell
│       ├── index.css                # Global styles: Tailwind import, theme tokens, markdown styles
│       │
│       ├── context/
│       │   └── LearnerContext.tsx    # Global state provider — profile, mastery, stats, readiness
│       │
│       ├── utils/
│       │   ├── curriculum.ts        # Full curriculum data: all modules, sections, subtopics for 3 tracks
│       │   ├── topics.ts            # Type re-exports + mastery interfaces (ModuleMastery, AllMastery)
│       │   └── api.ts               # HTTP client — all server endpoints + SSE streaming for Ollama
│       │
│       ├── components/
│       │   ├── Layout/
│       │   │   └── Sidebar.tsx      # Fixed left nav: cert track selector, page links, session stats
│       │   ├── Dashboard/
│       │   │   └── Dashboard.tsx    # Home: greeting, stat cards, track overview, module progress list
│       │   ├── Learn/
│       │   │   └── Learn.tsx        # Sequential lesson viewer: module → subtopic stepper with progress bar
│       │   ├── Quiz/
│       │   │   └── Quiz.tsx         # AI-generated quiz per module: MCQ, scenario, code-fix types
│       │   ├── Scenario/
│       │   │   └── Scenario.tsx     # Business problem simulator: AI presents scenario, user proposes solution
│       │   ├── CodeChallenge/
│       │   │   └── CodeChallenge.tsx # Fix broken code: Power Fx, JavaScript, JSON — with hints & solution
│       │   └── Consultant/
│       │       └── Consultant.tsx   # Client meeting roleplay: AI plays client, user is consultant
│       │
│       ├── hooks/                   # (Reserved for custom hooks)
│       └── assets/
│           ├── hero.png             # Dashboard hero image
│           ├── react.svg            # React logo
│           └── vite.svg             # Vite logo
│
├── server/                          # ── BACKEND ───────────────────────
│   ├── server.js                    # Express entry: CORS, JSON body parser, route mounting
│   ├── package.json                 # Dependencies: express 5.x, cors
│   ├── routes/
│   │   ├── ollama.js                # POST /api/ollama/chat — SSE streaming proxy to Ollama
│   │   │                            # POST /api/ollama/evaluate — non-streaming answer evaluation
│   │   ├── learner.js               # GET/PUT profile, GET mastery, POST complete-subtopic, flashcards
│   │   ├── sessions.js              # GET sessions, POST start/end session
│   │   └── progress.js              # GET readiness (per-track aggregates), GET stats
│   └── services/
│       ├── memoryManager.js         # JSON file CRUD: profile, mastery, sessions, review queue, flashcards
│       ├── sessionManager.js        # In-memory active session: tracks duration, topics, answers
│       └── promptBuilder.js         # Builds context-aware prompts from templates + learner memory
│
├── data/                            # ── PERSISTENT STORAGE ────────────
│   ├── learner-profile.json         # Name, current track, total sessions, study time, last session
│   ├── topic-mastery.json           # Per-module mastery: completedSubtopics[], confidence, quiz scores
│   ├── sessions.json                # Session history: date, duration, mode, topics, score, AI summary
│   ├── review-queue.json            # Weak areas queue: topic, specific gap, resolved status
│   └── flashcards.json              # User-created flashcards with spaced repetition data
│
├── prompts/                         # ── AI PROMPT TEMPLATES ───────────
│   ├── system-context.txt           # Base system prompt — tutor persona + {{LEARNER_CONTEXT}} injection
│   ├── learn.txt                    # Learn mode: structured lesson with examples and comprehension check
│   ├── quiz.txt                     # Quiz mode: generates JSON-formatted questions by difficulty
│   ├── scenario.txt                 # Scenario mode: business problem + solution evaluation criteria
│   ├── code-challenge.txt           # Code challenge: generates JSON with broken code, hints, solution
│   ├── consultant-sim.txt           # Consultant sim: AI plays non-technical client with hidden requirements
│   └── evaluate-answer.txt          # Answer evaluator: scores response and identifies weak/strong points
│
├── TrainingPlatform.md              # Original vision document and backbone specification
└── Structure.md                     # This file
```

---

## Architecture

### Data Flow

```
┌──────────────────────────────────────────────────────────────────┐
│  Browser (localhost:5173)                                        │
│                                                                  │
│  React App                                                       │
│  ┌─────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────────┐  │
│  │Sidebar  │  │Dashboard │  │ Learn    │  │ Quiz / Scenario  │  │
│  │         │  │          │  │          │  │ CodeChallenge    │  │
│  └────┬────┘  └────┬─────┘  └────┬─────┘  │ Consultant      │  │
│       │            │             │         └────────┬─────────┘  │
│       └────────────┴─────────────┴──────────────────┘            │
│                         │                                        │
│              LearnerContext (global state)                        │
│                         │                                        │
│                    api.ts (HTTP client)                           │
└─────────────────────────┼────────────────────────────────────────┘
                          │
          ┌───────────────┼───────────────────┐
          │ Vite proxy    │ Direct connection  │
          │ /api/* ───────┤ (Ollama calls)     │
          │               │                    │
          ▼               ▼                    │
┌─────────────────────────────────────────┐    │
│  Express Server (localhost:3001)        │    │
│                                         │    │
│  /api/learner/*     ── learner.js       │    │
│  /api/sessions/*    ── sessions.js      │    │
│  /api/progress/*    ── progress.js      │    │
│  /api/ollama/*      ── ollama.js ───────┼────┘
│                            │            │
│       ┌────────────────────┘            │
│       │                                 │
│  ┌────▼──────┐  ┌──────────────────┐    │
│  │ prompt    │  │ memoryManager.js │    │
│  │ Builder   │  │ (JSON file I/O)  │    │
│  └────┬──────┘  └───────┬──────────┘    │
│       │                 │               │
│       │          ┌──────▼──────┐        │
│       │          │  data/*.json │        │
│       │          └─────────────┘        │
│       │                                 │
└───────┼─────────────────────────────────┘
        │
        ▼
┌───────────────────┐
│  Ollama           │
│  localhost:11434   │
│                   │
│  qwen3.5:9b       │  ← General tutoring, quiz, scenario
│  qwen2.5-coder:7b │  ← Code challenges
└───────────────────┘
```

### Request Lifecycle — Learn Mode (Example)

1. User clicks a subtopic in the Learn module list
2. `Learn.tsx` calls `api.startSession()` → Vite proxy → Express → `sessionManager.startSession()`
3. `Learn.tsx` calls `api.chatStream()` → **direct to localhost:3001** (bypasses Vite proxy to avoid timeout)
4. Express `ollama.js` receives the request, calls `promptBuilder.buildPrompt('learn', ...)`:
   - Reads `system-context.txt` template
   - Reads `learn.txt` template
   - Calls `buildLearnerContext()` which reads `learner-profile.json`, `topic-mastery.json`, `sessions.json`, `review-queue.json`
   - Injects learner memory into the system prompt
5. Express sends the composed prompt to Ollama at `localhost:11434/api/chat` with `stream: true`
6. Ollama streams tokens back → Express converts to SSE (`data: {"token": "..."}`)
7. Client reads the SSE stream token by token, updating the UI in real-time
8. When user clicks "Complete & Next", `api.completeSubtopic()` → Express → `memoryManager.completeSubtopic()` → updates `topic-mastery.json`

### Connection Strategy

| Endpoint type | Route | Path |
|--------------|-------|------|
| Fast data (profile, mastery, stats) | Vite proxy | `/api/*` → `localhost:3001` |
| Ollama chat (streaming, long-lived) | Direct | `localhost:3001/api/ollama/chat` |
| Ollama evaluate (non-streaming, slow) | Direct | `localhost:3001/api/ollama/evaluate` |

Ollama calls bypass the Vite proxy because Vite's `http-proxy` has a default timeout that kills long-running LLM responses. Direct browser → Express connections have no such limit.

---

## Frontend Deep Dive

### App Shell (`App.tsx`)

Uses manual page state (`useState('dashboard')`) instead of react-router. The Sidebar emits `onNavigate` calls that swap the visible component. All pages are wrapped in `LearnerProvider` which loads profile, mastery, stats, and readiness on mount.

### State Management (`LearnerContext.tsx`)

Single React Context provides:
- `profile` — learner name, track, session count, study time
- `mastery` — per-module progress across all 3 certification tracks
- `stats` — aggregate stats (sessions this week, streak, unresolved gaps)
- `readiness` — per-track certification readiness (avg confidence, mastered count)
- `currentTrack` — active certification track (PL-100 / PL-200 / PL-400)
- `refreshData()` — re-fetches all data from server (called after mutations)

### Curriculum Data (`curriculum.ts`)

Static TypeScript definition of the full curriculum:

```
CURRICULUM
  └── TrackKey ("PL-100" | "PL-200" | "PL-400")
       └── modules[]
            ├── key, number, title
            └── sections[]
                 ├── title
                 └── subtopics[]
                      ├── key
                      └── label
```

- **PL-100**: 9 modules, 68 subtopics
- **PL-200**: 10 modules, 99 subtopics
- **PL-400**: 9 modules, 106 subtopics

### API Client (`api.ts`)

Two base URLs:
- `BASE = '/api'` — proxied through Vite for fast data calls
- `OLLAMA_BASE = 'http://localhost:3001/api'` — direct for Ollama calls

Key methods:
- `chatStream(data, onToken)` — SSE reader that calls `onToken` for each streamed token
- `chat(data)` — wraps `chatStream`, collects full response (used by Quiz, Scenario, CodeChallenge)
- `completeSubtopic(track, moduleKey, subtopicKey)` — marks a subtopic as learned
- `evaluate(data)` — sends answer for AI evaluation (quiz grading)

### Styling (`index.css`)

Tailwind 4 with `@import "tailwindcss"` and custom theme tokens via `@theme`. Markdown content from Ollama is styled with `.markdown-content` class rules (headings, paragraphs, lists, code blocks, pre blocks with dark theme).

---

## Backend Deep Dive

### Express Server (`server.js`)

Minimal Express 5 setup:
- CORS enabled (required for direct browser → server Ollama calls)
- JSON body parser
- Four route groups mounted at `/api/*`
- Runs on port 3001

### Route Modules

**`ollama.js`** — The AI bridge
- `POST /api/ollama/chat` — Streams responses from Ollama via SSE. Builds context-aware prompts using `promptBuilder`. The `stream: true` flag to Ollama means tokens arrive incrementally. Express reads the Ollama response stream, parses each JSON line, and re-emits as SSE events (`data: {"token": "..."}` and `data: {"done": true, "response": "full text"}`).
- `POST /api/ollama/evaluate` — Non-streaming. Sends a question + answer to Ollama, parses the JSON evaluation response, records the quiz result in mastery data, and adds weak points to the review queue.

**`learner.js`** — Learner data CRUD
- `GET /api/learner/profile` — Current learner profile
- `PUT /api/learner/profile` — Update profile fields
- `GET /api/learner/mastery` — All mastery data (all tracks)
- `GET /api/learner/mastery/:track` — Single track mastery
- `POST /api/learner/mastery/:track/:moduleKey/complete-subtopic` — Mark a subtopic as completed in Learn mode
- `GET /api/learner/review-queue` — Weak areas needing review
- `GET/POST /api/learner/flashcards` — Flashcard CRUD

**`sessions.js`** — Session lifecycle
- `GET /api/sessions` — Session history
- `GET /api/sessions/active` — Current active session
- `POST /api/sessions/start` — Start a new session (track + mode)
- `POST /api/sessions/end` — End session, save to history, update profile stats

**`progress.js`** — Aggregate analytics
- `GET /api/progress/readiness` — Per-track readiness scores (avg confidence, mastered/in-progress/not-started counts, weak topics)
- `GET /api/progress/stats` — Overall stats (total sessions, study minutes, streak, unresolved gaps)

### Services

**`memoryManager.js`** — JSON file persistence
- Reads/writes all five JSON files in `data/`
- `completeSubtopic(track, moduleKey, subtopicKey)` — adds to `completedSubtopics[]`, recalculates confidence (60% learn progress + 40% quiz score), updates status
- `recordQuizResult(track, topicKey, isCorrect, weakPoints, strongPoints)` — increments quiz counts, recalculates confidence, sets review dates via spaced repetition

**`sessionManager.js`** — In-memory active session
- Tracks: start time, topics covered, questions attempted/correct, mistakes, insights
- On end: calculates duration, score, saves to disk via memoryManager, updates learner profile

**`promptBuilder.js`** — Context-aware prompt assembly
- `buildLearnerContext()` — reads all JSON data files and constructs a learner summary string (name, track, confidence, last session, weak areas, topic progress)
- `buildPrompt(mode, params)` — reads the appropriate template from `prompts/`, replaces placeholders (`{{SYSTEM_CONTEXT}}`, `{{TOPIC}}`, `{{TRACK}}`, `{{DIFFICULTY}}`, etc.)
- `selectModel(mode)` — returns `qwen2.5-coder:7b` for code challenges, `qwen3.5:9b` for everything else

---

## Data Layer

### Mastery Structure (`topic-mastery.json`)

```json
{
  "PL-100": {
    "canvas-apps-fundamentals": {
      "label": "Canvas Apps Fundamentals",
      "status": "in-progress",
      "confidence": 45,
      "completedSubtopics": ["difference-canvas-model-driven", "creating-blank-vs-datasource"],
      "totalSubtopics": 6,
      "questionsAttempted": 3,
      "questionsCorrect": 2,
      "lastPracticed": "2026-04-24",
      "weakPoints": ["responsive layout confusion"],
      "strongPoints": ["understands app lifecycle"],
      "nextReviewDate": "2026-04-27"
    }
  }
}
```

**Confidence formula**: `learnProgress * 0.6 + quizScore * 0.4`
- `learnProgress` = `completedSubtopics.length / totalSubtopics * 100`
- `quizScore` = `questionsCorrect / questionsAttempted * 100`

**Status transitions**: `not-started` → `in-progress` (first subtopic completed or quiz attempted) → `mastered` (all subtopics completed + confidence ≥ 80% + ≥ 5 questions)

### Prompt Template System (`prompts/`)

Each template uses mustache-style placeholders:
- `{{SYSTEM_CONTEXT}}` — replaced with the base system prompt + injected learner memory
- `{{LEARNER_CONTEXT}}` — replaced with the full learner profile summary
- `{{TOPIC}}`, `{{TRACK}}`, `{{DIFFICULTY}}` — replaced with request-specific values

The system prompt is assembled in layers:
1. `system-context.txt` defines the tutor persona and constraints
2. `buildLearnerContext()` injects live learner data (confidence, weak areas, session history)
3. Mode-specific template (learn.txt, quiz.txt, etc.) adds task-specific instructions

---

## Running the Project

### Prerequisites
- Node.js 18+
- Ollama installed and running (`ollama serve`)
- Required models pulled: `ollama pull qwen3.5:9b` and `ollama pull qwen2.5-coder:7b`

### Start

**Terminal 1 — Server:**
```bash
cd server && npm run dev
# Runs on http://localhost:3001
```

**Terminal 2 — Client:**
```bash
cd client && npm run dev
# Runs on http://localhost:5173
```

Open `http://localhost:5173` in the browser.

### Build for Production

```bash
cd client && npm run build
# Output: client/dist/
```

Serve the built files via Express or any static file server, with API requests proxied to the Express backend.

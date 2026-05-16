================================================================
 Power Platform Training Hub
================================================================

A full-stack local web application that acts as a persistent,
intelligent tutor for Microsoft Power Platform certifications
(PL-100, PL-200, PL-400).

The AI backend runs entirely on-device via Ollama, so all data
stays local. The tutor maintains a memory system across sessions
- it remembers what you've studied, where you struggled, and
adapts the next session accordingly.


----------------------------------------------------------------
 Tech Stack
----------------------------------------------------------------

Frontend
  - React 19 (functional components, hooks)
  - Vite 8 (dev server, HMR, proxy, bundler)
  - TypeScript 6
  - Tailwind CSS 4 (via @tailwindcss/vite)
  - react-markdown 10 (renders AI lesson content)
  - react-router-dom 7 (installed, not actively used)

Backend
  - Node.js + Express 5 (REST API)
  - CORS enabled for direct browser -> server Ollama calls

AI Engine
  - Ollama (local, no cloud API keys)
  - qwen3.5:9b       -> general tutoring, quiz, scenario
  - qwen2.5-coder:7b -> code challenges

Persistence
  - Flat JSON files on disk (data/ directory)


----------------------------------------------------------------
 Project Structure
----------------------------------------------------------------

PowerPlatform-Learning/
  client/                    Frontend (React + Vite + TS)
    src/
      App.tsx                Root component, page router shell
      main.tsx               React DOM entry
      index.css              Tailwind + theme tokens + markdown styles
      context/
        LearnerContext.tsx   Global state: profile, mastery, stats
      utils/
        curriculum.ts        Full curriculum (3 tracks)
        topics.ts            Type re-exports + mastery interfaces
        api.ts               HTTP client + SSE streaming for Ollama
      components/
        Layout/Sidebar.tsx
        Dashboard/Dashboard.tsx
        Learn/Learn.tsx
        Quiz/Quiz.tsx
        Scenario/Scenario.tsx
        CodeChallenge/CodeChallenge.tsx
        Consultant/Consultant.tsx
    public/                  favicon.svg, icons.svg
    package.json             dev, build, lint, preview
    vite.config.ts           React + Tailwind plugins + /api proxy

  server/                    Backend (Node + Express)
    server.js                Entry: CORS, JSON, route mounting
    routes/
      ollama.js              SSE chat + non-streaming evaluate
      learner.js             Profile, mastery, flashcards CRUD
      sessions.js            Session lifecycle
      progress.js            Readiness + stats aggregates
    services/
      memoryManager.js       JSON file CRUD
      sessionManager.js      In-memory active session
      promptBuilder.js       Context-aware prompt assembly

  data/                      Persistent storage (JSON files)
    learner-profile.json
    topic-mastery.json
    sessions.json
    review-queue.json
    flashcards.json

  prompts/                   AI prompt templates
    system-context.txt
    learn.txt
    quiz.txt
    scenario.txt
    code-challenge.txt
    consultant-sim.txt
    evaluate-answer.txt

  TrainingPlatform.md        Original vision document
  Structure.md               Detailed architecture reference
  readme.txt                 This file


----------------------------------------------------------------
 Certification Tracks
----------------------------------------------------------------

PL-100 -- Power Platform App Maker        (9 modules,  68 subtopics)
  Canvas Apps, Power Fx, variables, collections, delegation,
  SharePoint as data source, galleries/forms, basic Power Automate.

PL-200 -- Power Platform Functional Consultant  (10 modules, 99 subtopics)
  Solutions, environments, model-driven apps, business process
  flows, cloud flows, connectors, Dataverse fundamentals, ALM.

PL-400 -- Power Platform Developer        (9 modules, 106 subtopics)
  JavaScript web resources, Client API, PCF concepts, custom
  connectors (OpenAPI), plugin theory, advanced Power Fx,
  testing/debugging, performance.


----------------------------------------------------------------
 Learning Modes
----------------------------------------------------------------

  Learn        Sequential lesson viewer with comprehension checks
  Quiz         AI-generated MCQ, scenario, and code-fix questions
  Scenario     Business problem -> propose a Power Platform solution
  Code         Fix broken Power Fx / JavaScript / JSON
  Consultant   Roleplay: AI plays the client, user is the consultant
  Flashcards   Spaced-repetition review (data layer ready)


----------------------------------------------------------------
 Tutor Memory System
----------------------------------------------------------------

Every prompt sent to Ollama is enriched with a learner context
block assembled by promptBuilder:
  - Per-topic confidence (0-100)
  - Days since last session (adjusts greeting + depth)
  - Unresolved weak areas to weave in
  - What was covered last time (avoid repetition)
  - Recommended next topic based on mastery progression

Confidence formula:
  confidence = learnProgress * 0.6 + quizScore * 0.4
  learnProgress = completedSubtopics / totalSubtopics * 100
  quizScore     = questionsCorrect / questionsAttempted * 100

Status transitions:
  not-started -> in-progress -> mastered
  (mastered requires: all subtopics done + confidence >= 80%
   + at least 5 questions attempted)


----------------------------------------------------------------
 Data Flow
----------------------------------------------------------------

  Browser (localhost:5173)
    React app + LearnerContext + api.ts
        |
        |--- /api/*           via Vite proxy ----> Express
        |--- /api/ollama/*    direct (bypass) ---> Express
                                                      |
  Express (localhost:3001)                            |
    routes -> services -> data/*.json                 |
    ollama.js -> promptBuilder -> Ollama --<---------+
                                       |
  Ollama (localhost:11434)
    qwen3.5:9b / qwen2.5-coder:7b

Ollama calls bypass the Vite proxy because Vite's http-proxy has
a default timeout that would kill long-running streamed LLM
responses. Direct browser -> Express connections have no limit.


----------------------------------------------------------------
 Prerequisites
----------------------------------------------------------------

  - Node.js 18 or newer
  - Ollama installed and running:           ollama serve
  - Models pulled:
        ollama pull qwen3.5:9b
        ollama pull qwen2.5-coder:7b


----------------------------------------------------------------
 Running the Project
----------------------------------------------------------------

Terminal 1 -- Server:
    cd server
    npm install
    npm run dev
    # http://localhost:3001

Terminal 2 -- Client:
    cd client
    npm install
    npm run dev
    # http://localhost:5173

Open http://localhost:5173 in your browser.


----------------------------------------------------------------
 Production Build
----------------------------------------------------------------

    cd client
    npm run build
    # output: client/dist/

Serve client/dist/ via Express or any static server, and proxy
API requests to the Express backend.


----------------------------------------------------------------
 Student Account Constraints
----------------------------------------------------------------

All practical content respects these limits:
  - No Azure AD / Entra ID administration
  - No environment creation or management
  - No premium connectors (unless on trial)
  - No direct Dataverse access (theory only)
  - Available: Canvas Apps, Power Automate (standard),
    SharePoint Lists, Forms

Theory questions can still cover admin topics (for the exams);
practical exercises stay inside these bounds.


----------------------------------------------------------------
 Further Reading
----------------------------------------------------------------

  TrainingPlatform.md   Original vision + backbone specification
  Structure.md          Deep-dive architecture reference

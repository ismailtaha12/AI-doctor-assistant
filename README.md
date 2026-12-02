# AI Doctor Assistant

**MediNotes Pro** is an AI clinical documentation assistant that helps physicians turn consultation notes and voice dictation into structured medical documentation.

## What it does

- 🎙️ **Voice-to-text** — converts physician dictation into written notes
- 🤖 **AI documentation** — generates structured consultation documentation
- 👨‍⚕️ **Doctor review** — allows physicians to review and edit AI-generated content
- 🔐 **Authentication & billing** — Clerk authentication and subscription management
- ⚡ **Real-time AI output** — streams generated documentation to the interface

## Tech Stack

**Frontend:** Next.js, React, TypeScript, Tailwind CSS
**Backend:** FastAPI, Python
**Database:** PostgreSQL
**AI:** OpenRouter
**Speech-to-text:** Deepgram
**Authentication & Billing:** Clerk
**Deployment:** Vercel

## Architecture

```text
Doctor
  ↓
Next.js Frontend
  ↓
FastAPI Backend
  ├── Speech-to-Text
  ├── AI Processing
  └── PostgreSQL
  ↓
Structured Documentation
  ↓
Doctor Review
```

##

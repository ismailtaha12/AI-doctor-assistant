# AI Doctor Assistant

MediNotes Pro is a side project and portfolio project exploring how AI can assist with clinical documentation. It is not a medical product and is not intended for use in real clinical settings.

The project demonstrates how a physician-facing workflow could combine voice input, LLMs, structured documentation, authentication, and a backend API.

Disclaimer: This is an experimental side project for learning and demonstration purposes only. It must not be used for medical diagnosis, treatment, clinical decision-making, or real patient care. AI-generated content is not medical advice.

## Features

### 🎙️ Voice-to-Text

Physicians can dictate consultation notes using their microphone. Speech is converted into text and added to the consultation notes, allowing doctors to document visits without manually typing everything.

### 🤖 AI Clinical Documentation

The consultation notes are sent to an LLM which generates structured documentation, including:

- Visit summary
- Clinical assessment
- Next-step considerations
- Patient-friendly communication draft

The AI output is streamed back to the interface so the doctor can see the documentation as it is generated.

### 👨‍⚕️ Doctor Review

AI-generated documentation is presented as a draft rather than a final medical record.

The physician can review and edit the generated content before using it.

### 🔐 Authentication

The application uses **Clerk** for user authentication, allowing doctors to securely sign up, sign in, and manage their accounts.

### 💳 Subscription Billing

The application includes subscription-based access using Clerk billing. Users without an active subscription are shown the available plans before accessing the consultation workflow.

### 🗄️ Consultation Data

PostgreSQL is used to store application and consultation data, providing a foundation for maintaining consultation history and expanding the application in future versions.

---

## Technology Stack

| Area | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS |
| Backend | FastAPI, Python |
| Database | PostgreSQL |
| AI | OpenRouter |
| Speech-to-Text | Deepgram |
| Authentication | Clerk |
| Billing | Clerk |
| Deployment | Vercel |

---

## Architecture

```text
                         Doctor
                           │
                           ▼
                  Next.js Frontend
                   React + TypeScript
                           │
              ┌────────────┴────────────┐
              │                         │
              ▼                         ▼
        Voice Dictation           Consultation Notes
              │                         │
              ▼                         │
        Speech-to-Text                  │
              │                         │
              └────────────┬────────────┘
                           ▼
                    FastAPI Backend
                           │
                           ▼
                    AI Processing
                           │
                           ▼
                  Structured Output
                           │
                           ▼
                    Doctor Review
                           │
                           ▼
                     PostgreSQL
```

## AI Workflow

```text
Consultation Notes
        │
        ▼
   Input Validation
        │
        ▼
      LLM API
        │
        ▼
Structured Documentation
        │
        ▼
   Doctor Review
        │
        ▼
   Finalized Draft
```

The system separates **AI generation from physician review**, keeping the doctor in control of the final documentation.

---

## Project Goals

The project focuses on building a practical AI application rather than a simple chatbot. The main engineering goals are:

- Integrating an LLM into a real application workflow
- Supporting voice-based input
- Producing consistent structured AI output
- Building a secure authenticated application
- Handling AI responses through a backend API
- Providing a foundation for reliable AI evaluation and monitoring

## Current Status

**MVP in development.**

The current version includes the core consultation workflow, AI documentation generation, voice-to-text input, authentication, subscription billing, and deployment.

Future development may include AI evaluations, guardrails, observability, consultation history, tool calling, and additional clinical workflow features.

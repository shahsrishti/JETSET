# Jetset Operations AI Assistant

A consulting prototype demonstrating how AI-powered knowledge management can streamline franchise operations for Jetset Pilates.

---

## Business Problem

Jetset Pilates is a premium boutique reformer Pilates franchise expanding aggressively through franchising across the United States. Their biggest differentiator is not simply fitness — customers buy the experience: premium instructors, choreography, music, community, and a premium studio experience.

As the franchise network grows, the Franchise Operations team faces increasing operational complexity. Every new studio multiplies repetitive work:

- Franchise owners ask the same operational questions repeatedly
- Operations teams spend hours answering questions that already exist in documentation
- Knowledge is scattered across documents, emails, and tribal knowledge
- Inconsistent answers across team members create operational risk
- Manual support becomes unsustainable with each new franchise location

Recent leadership hires (Head of Franchise Operations, VP Product & Talent) indicate that **operational scaling is currently a major focus**.

---

## Research Summary

This is an evidence-based business inference, not a verified fact. The identified business problem is based on:

- **Franchise expansion pattern**: Aggressive US expansion creates proportional operational overhead
- **Leadership signals**: Recent senior hires in operations and product indicate scaling challenges
- **Industry patterns**: Franchise operations typically face repetitive question volumes that grow non-linearly
- **Documentation gaps**: SOPs exist but aren't systematically accessible to franchise owners

---

## Why This Solution

WEAM's philosophy is NOT "sell AI." It is:

1. **Understand the business** — Deeply understand franchise operations, growth strategy, and pain points
2. **Identify repetitive work** — Map operational workflows and identify high-frequency, low-complexity tasks
3. **Improve the workflow** — Design the ideal workflow before implementing technology
4. **Implement AI** — Only after understanding the business and workflow, implement AI as an accelerator

This prototype demonstrates exactly that philosophy. It is not a chatbot — it is an operational workflow improvement that happens to use AI.

---

## Architecture

```
┌─────────────────────────────────────────────────┐
│                  Frontend                        │
│  Next.js 16 + React 19 + Tailwind + Shadcn UI  │
├─────────────────────────────────────────────────┤
│              Knowledge Search Engine             │
│  Semantic keyword matching with confidence       │
│  scoring across 28+ operational SOPs            │
├─────────────────────────────────────────────────┤
│              Escalation System                   │
│  Automatic ticket generation when AI confidence  │
│  is below threshold                             │
├─────────────────────────────────────────────────┤
│              Analytics Engine                    │
│  Real-time tracking of queries, responses,       │
│  escalations, and confidence scores             │
├─────────────────────────────────────────────────┤
│              Data Layer                          │
│  Local JSON knowledge base (no database)         │
└─────────────────────────────────────────────────┘
```

---

## Workflow

```
Franchise Owner
      │
      ▼
Ask Question (via AI Assistant)
      │
      ▼
AI Knowledge Search
(Semantic keyword matching across 28+ SOPs)
      │
      ├─── Answer Found (confidence > 35%) ───► Return Answer
      │                                              │
      │                                              ▼
      │                                     Log Interaction
      │                                              │
      │                                              ▼
      │                                     Analytics Updated
      │
      └─── No Answer (confidence < 35%) ────► Escalate
                                                     │
                                                     ▼
                                            Operations Team
                                                     │
                                                     ▼
                                            Answer Added to
                                            Knowledge Base
                                                     │
                                                     ▼
                                            Future Questions
                                            Automatically Answered
```

---

## Pages

| Page | Description |
|------|-------------|
| **Landing** | Business context, challenge overview, and entry to demo |
| **Dashboard** | Overview cards, recent activity, and prototype explanation |
| **Operations Assistant** | Chat interface for asking operational questions |
| **Knowledge Base** | Browsable/searchable catalog of all operational SOPs |
| **Workflow** | Visual representation of the AI-assisted workflow |
| **Analytics** | Real-time metrics dashboard with mock data |
| **About Solution** | Business problem, WEAM philosophy, and expected outcomes |

---

## Knowledge Base

The prototype includes **28 realistic operational SOPs** across 7 categories:

| Category | SOPs |
|----------|------|
| Studio Opening | 3 |
| Instructor Training | 4 |
| Operations | 6 |
| Equipment | 3 |
| Marketing | 3 |
| Franchise Support | 5 |
| Onboarding | 1 |

Each SOP includes: title, summary, full content, category, tags, confidence score, and estimated response time.

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js 16 | React framework with App Router |
| React 19 | UI library |
| TypeScript | Type safety |
| Tailwind CSS v4 | Utility-first styling |
| Shadcn UI | Pre-built component library |
| Lucide Icons | Icon library |
| Framer Motion | Subtle animations and transitions |

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page.

---

## Future Improvements

1. **Real Embeddings** — Replace keyword matching with vector embeddings for semantic search
2. **LLM Integration** — Connect to OpenAI/Claude for natural language understanding
3. **Authentication** — Add user roles (Franchise Owner, Studio Manager, Operations Team)
4. **Database** — Move from JSON to PostgreSQL for persistence
5. **Real Analytics** — Connect to actual usage data for production metrics
6. **Knowledge Authoring** — Admin interface for Operations team to add/edit SOPs
7. **Multi-language** — Support for international franchise locations
8. **Mobile App** — Native iOS/Android app for franchise owners
9. **Integration** — Connect to existing Jetset POS and CRM systems
10. **Feedback Loop** — Automated learning from user feedback on answer quality

---

## Business Value

| Metric | Current | With AI Assistant |
|--------|---------|-------------------|
| Support Request Volume | 100% | ~40% |
| Average Response Time | 24 hours | < 10 seconds |
| Operations Team Focus | Reactive | Strategic |
| Knowledge Consistency | Variable | Standardized |
| Scalability | Linear | Exponential |

---

## Presented by

**WEAM** — AI Solutions Consulting

We don't sell AI. We solve business problems.

This prototype demonstrates product thinking, consulting thinking, workflow design, AI implementation strategy, and strong UX — not simply a chatbot.

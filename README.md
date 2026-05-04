# AI Engineer Masterclass

> **A premium, interactive web application for mastering modern AI Engineering** — covering LLMs, RAG systems, MLOps, cost optimization, and system design.

---

## What is this?

The **AI Engineer Masterclass** is a self-paced, browser-based learning platform built to teach the technical architecture of Large Language Models and production AI systems. It combines structured lessons with interactive playgrounds, real-world code examples, and an AI tutor (powered by Mistral) to help you go from theory to deployment-ready knowledge.

Progress is saved automatically to `localStorage`, so you can pick up exactly where you left off.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + Vite 8 |
| Styling | Tailwind CSS 3 |
| Animations | Framer Motion |
| Icons | Lucide React |
| Confetti | canvas-confetti |
| Font | Outfit (Google Fonts) |

---

## Features

- 🎓 **30+ structured lessons** across 7 expert-curated modules
- 🧪 **Interactive simulators** — Inference Flow, Tokenization, Temperature, RAG, Guardrails, Caching, and Router demos
- 🤖 **AI Tutor chatbox** powered by Mistral for on-demand clarification on any topic
- 📊 **Progress tracking** with a visual progress bar, stored locally in the browser
- 🗺️ **Visual learning roadmap** on the landing page showing all 8 course stages
- 🎉 **Confetti celebrations** on lesson completion and course finish
- ✨ **Animated mesh gradient** background with cursor-tracking glow effect
- 💡 **Architecture diagrams** and real Python/LangChain code snippets in every relevant lesson

---

## Course Curriculum

### Module 01 — How LLMs Actually Work
- The Transformer Architecture & Self-Attention
- The 3-Step Training Pipeline (Pre-training → SFT → RLHF)
- The Inference Pipeline (Tokens → Embeddings → Logits → Output)

### Module 02 — LLM Fundamentals
- Tokenization and its impact on cost and quality
- Embedding models and why different models produce different results
- What changes inside a model during fine-tuning
- LoRA vs. full fine-tuning — when and why
- Overfitting: why loss drops while real quality degrades

### Module 03 — Prompting & Context
- Few-shot vs. zero-shot prompting — benefits and failure modes
- Why output is non-deterministic even at temperature 0
- Building robust, injection-resistant system prompts
- When to pass context directly vs. retrieve it (RAG decision)
- Short-term, summary, and long-term memory patterns

### Module 04 — RAG Systems
- Chunking strategies: fixed-size, semantic, and AST-aware
- How to choose a vector database (scale, hybrid search, metadata filtering)
- Why good retrieval metrics don't guarantee good answers
- Evaluating RAG pipelines with LLM-as-a-judge (RAGAS, TruLens)
- Re-embedding strategy when you need to change embedding models

### Module 05 — MLOps & LLMOps
- What to monitor in production (TTFT, TPS, cost, hallucination rate)
- CI/CD for LLMs using Golden Datasets and evaluator LLMs
- Prompt and output logging without blowing up storage costs
- Prompt versioning and zero-downtime rollback strategies
- Catching hallucinations with Guardrail Models before users do

### Module 06 — Cost & Latency
- Where hidden token usage lives in a pipeline
- When quantization (INT4/INT8) is worth the complexity trade-off
- Hosted APIs (OpenAI/Anthropic) vs. open-source models (Llama/Mistral)
- How semantic caching and batching affect latency and cost
- Using TTFT to diagnose whether the bottleneck is retrieval or generation

### Module 07 — System Design
- When to use an LLM vs. traditional deterministic code
- Tiered fallback strategies for when LLM providers go down
- SQL vs. NoSQL vs. Vector DB — choosing the right store for each job
- Making LLM output predictable with structured outputs and JSON schemas
- When 95% reliability is acceptable and when it is not

---

## Getting Started

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### Install & Run

```bash
# Clone the repository
git clone <your-repo-url>
cd ai-learning-app

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
src/
├── main.jsx            # App entry point
├── App.jsx             # Root component — landing page, course shell, progress logic
├── CourseSidebar.jsx   # Curriculum navigation with completion indicators
├── CoursePlayer.jsx    # Lesson renderer — content, demos, code, AI tutor
├── InteractiveDemo.jsx # All interactive simulators (tokenizer, RAG, guardrails, etc.)
├── AITutor.jsx         # Mistral-powered in-lesson chatbox
├── Roadmap.jsx         # Animated 8-step visual roadmap on landing page
├── data.js             # All lesson content (questions, explanations, code snippets)
└── index.css           # Global styles, Tailwind layers, animated mesh gradient
```

---

## Final Project

After completing all modules, the platform unlocks the capstone project:

> **Multi-Agent Enterprise Support Copilot**
>
> Build a Router Agent that reads a user's question and delegates to the right specialist: a RAG Agent for documentation, a Tool-Calling Agent for billing, or a Coding Agent for technical issues.

---

## License

MIT

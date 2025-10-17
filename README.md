# 🏀 NBA PSA Card Classifier Agent with LangGraph & LangSmith

This is **Challenge 3** in the NBA PSA Card Analyzer series. This iteration evolves the app into a **LangGraph-driven agent** for automated card classification, description, and embedding — all with integrated LangSmith tracing for full workflow visibility.

> Built with **Next.js**, **TypeScript**, **Tailwind**, and powered by **Google Gemini**, **CLIP**, and **Pg-vector**.

---
Add card:
![App Screenshot](./public/nba-landing.png)

Search:
![Search Screenshot](./public/nba-search.png)

Langgraph Trace:
![Langgraph Trace Screenshot](./public/nba-langsmith.png)


## 🚀 What's new in Challenge 3

- **LangGraph agent** implementation: orchestrates your multi-step card classification workflow as a state machine  
- **LangSmith integration**: visualize, debug, and trace every step of your agent’s execution from file validation to embedding storage  
- **Improved modularity**: each agent node encapsulates one responsibility, allowing easy extension or swapping of functionality  
- **Next.js API route** calls the LangGraph agent, enabling programmatic card classification from uploaded files  

---

### ✅ Features

- 📥 **Persist scanned PSA cards** (structured JSON + image)
- 🧠 **Text embedding generation** from extracted label metadata (e.g., player, brand, year)
- 🖼️ **Image embedding generation** using CLIP encoder
- 🔍 **Hybrid similarity search** (text → text + text → image)
- ⚙️ **Custom weighting** of text/image similarity scores
- 💬 **Chat interface** to search cards with natural language
- 🗃️ **Vector storage in PostgreSQL with pgvector**

---

## 🏗️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router, TypeScript)
- **AI Integration:** [Vercel AI SDK](https://sdk.vercel.ai/docs), Google Gemini
- **Database:** PostgreSQL with [pgvector](https://github.com/pgvector/pgvector)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Embeddings:**
  - Text: Google and OpenAI Embedding API
  - Image: CLIP (via `@xenova/transformers`)
- **Agent Orchestration:** LangGraph (`@langchain/langgraph`)  
- **Tracing & Debugging:** LangSmith (`langsmith` npm package)  
---

## 🔐 Environment Variables

To run the project locally, create a `.env.local` file in the root directory and add the following:

```
GOOGLE_GENERATIVE_AI_API_KEY=your_google_gemini_api_key_here
DATABASE_URL=postgresql://username:password@host:port/dbname
LANGCHAIN_API_KEY=your_langsmith_api_key_here
```

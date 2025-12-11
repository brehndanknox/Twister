🌪️ Twister

AI Product Teardown Engine

Twister is a multi-agent AI system that performs full product teardowns from a single URL.
Instead of a black-box answer, Twister exposes its entire reasoning process — vision analysis, research, critique, debate, synthesis, strategy, and generative mockups — all visualized in real time.

This project demonstrates how AI can be structured to think more like a product manager, not just a chatbot.

⸻

🚀 Why I Built Twister

Most AI tools hide their reasoning. But in product work, the thinking matters as much as the output.

To analyze a product effectively, you must:
    •    Study the UI/UX
    •    Understand the company and competitors
    •    Evaluate messaging & differentiation
    •    Identify threats and opportunities
    •    Challenge your own assumptions
    •    Reconcile conflicting signals
    •    Produce actionable strategy

No single agent or prompt can do all of this well.

Twister splits complex reasoning into specialized agents, forces them to debate, and exposes the entire process.
It’s transparent, structured, and intellectually honest — a teardown engine inspired by how real PMs think.

⸻

🖥️ UI Preview

![Twister UI](Public/twister-ui.png)

Here’s Twister mid-analysis:

The left panel shows the multi-agent pipeline updating live as each agent completes.

⸻

🧩 How It Works

URL → Screenshot → Vision → Research → Positioning
                             ↓
                       Critique Agent
                             ↓
                  Devil's Advocate Agent
                             ↓
                       Synthesis Agent
                             ↓
                       Strategy Agent
                             ↓
                    Generative Agent
                             ↓
                          Report

Twister streams every stage to the UI so users can watch the teardown happen step-by-step.

⸻

🧠 Agent Overview

Agent    Role
📸 Screenshot    Captures the target webpage
👁️ Vision    Analyzes layout, UI/UX, hierarchy, friction points
🔍 Research    Gathers company intel, competitors, and market signals
🎯 Positioning    Evaluates value prop, messaging, and differentiation
📝 Critique    Synthesizes findings into strengths, weaknesses, threats
😈 Devil’s Advocate    Challenges assumptions with counterarguments
🔮 Synthesis    Resolves debate + assigns confidence scores
🧠 Strategy    Produces prioritized, actionable recommendations
✨ Generative    Suggests new CTAs + generates wireframe mockups

The Critique ↔ Devil’s Advocate debate is the core innovation: it forces the model to re-evaluate its claims and surface uncertainty.

⸻

⭐ Features
    •    🔍 Full product teardown from a single URL
    •    👁️ Vision-based UI/UX analysis
    •    🧠 Multi-agent reasoning pipeline
    •    ⚔️ Built-in agent debate for higher accuracy
    •    📊 Confidence-weighted synthesis output
    •    🎯 Strategy recommendations (Immediate → Long-term)
    •    ✨ Auto-generated CTAs and wireframe mockups
    •    📡 Real-time agent-by-agent streaming UI
    •    🧱 Modular agent design for easy extension

⸻

📁 Project Structure

/app
  /api/analyze      → Agent pipeline + streaming responses
  /components       → UI components
  /lib/agents       → Individual agent logic
  /lib              → Screenshot + search helpers
  /types            → Shared TypeScript models
/public             → UI assets (screenshots, demo images)
README.md           → Documentation
.env.example        → Environment variable template


⸻

🔧 Setup
    1.    Clone the repo:

git clone https://github.com/yourusername/twister.git
cd twister

    2.    Install dependencies:

npm install

    3.    Add environment variables:

cp .env.example .env.local

    4.    Start the dev server:

npm run dev

    5.    Open → http://localhost:3000

⸻

🔑 API Keys

Key    Required    Source
GEMINI_API_KEY    ✅ Yes    https://aistudio.google.com/app/apikey
SCREENSHOTONE_API_KEY    Optional    https://screenshotone.com/
SERPER_API_KEY    Optional    https://serper.dev/

Without optional keys, Twister uses fallback modes (e.g., placeholder screenshots, reduced research depth).

⸻

🛠️ Tech Stack
    •    Framework: Next.js 14 (App Router)
    •    AI Model: Google Gemini 2.5 Flash (multimodal)
    •    Styling: Tailwind CSS
    •    Animation: Framer Motion
    •    Screenshots: ScreenshotOne / fallback to thum.io
    •    Search: Serper API

⸻

▲ Deploy to Vercel

Add your environment variables under Project Settings → Environment Variables.

⸻

📄 License

MIT

⸻


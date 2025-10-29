# 🪐 Pluto AI — Accessible Understanding for Every Mind

**Powered by NVIDIA Nemotron-Nano-9B-v2**

**Tagline:** "See the steps. Skip the stress."

Pluto: AI that understands how you think. 🧠 A multi-modal NVIDIA Nemotron Agent for accessibility. It minimizes cognitive struggle (dyslexia, ADHD) by transforming any complex input into a clear, actionable Checklist, Focused Summary, and Decoded Text in real-time via NIM. Unlocking every input.

---

## 💡 Use Case

Pluto AI helps individuals with **dyslexia, dysgraphia, dyscalculia, or ADHD** easily understand long, complex, or visually dense information.

Instead of overwhelming text or complicated visuals, Pluto AI transforms content into **simplified, visual, and structured outputs** — so every learner can process information in their own way.

## 🎯 What It Does

### 📝 Text Inputs
- Summarizes long passages
- Rewrites in simple, accessible language
- Adds visual cues and step-by-step structures
- Creates bullet points for easy scanning

### 🖼️ Image Inputs
- Reads and explains diagrams, charts, screenshots
- Extracts key information from visuals
- Presents content in easy-to-scan bullet points
- Uses plain language descriptions

### 🎥 Video Inputs
- Extracts key frames and scenes
- Generates short, scannable summaries
- Highlights important moments
- Creates time-stamped breakdowns

### 🚀 Future Scope
- Audio narration (TTS/ASR) for full multimodal accessibility

## 🧠 How It Works

Pluto AI runs entirely on **NVIDIA Nemotron-Nano-9B-v2**, which handles:
- Reasoning and summarization
- Multi-modal agent control
- Accessible content generation

The system uses **multi-agent orchestration** where one central orchestrator delegates tasks to specialized sub-agents (text, image, video) — all powered by the same Nemotron model.

## Features

- 🤖 **AI-Powered Chat**: Interactive, accessible chat interface
- 📝 **Text Simplification**: Break down complex text for dyslexia/ADHD-friendly reading
- 🖼️ **Image Processing**: Simplify diagrams and visual content
- 🎥 **Video Summarization**: Extract and explain video scenes
- 🎨 **Accessibility Controls**: Font sizes, themes, focus modes
- 💭 **ReAct Pattern**: Reasoning transparency with thought process extraction
- ⚡ **Streaming Responses**: Real-time responses with reasoning tokens
- 🧠 **Advanced Reasoning**: 1024-2048 thinking tokens for deep analysis

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI Backend**: NVIDIA NIM API with OpenAI SDK (Nemotron-nano-9B-v2)
- **API Client**: OpenAI SDK for Node.js

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Environment Configuration:
Create a `.env.local` file with your NVIDIA API keys:
```env
NIM_API_KEY=your-text-api-key-here
NIM_IMAGE_API_KEY=your-image-api-key-here
NIM_BASE_URL=https://integrate.api.nvidia.com/v1
NIM_MODEL=meta/llama-3.1-8b-instruct
NIM_IMAGE_MODEL=stabilityai/sdxl-turbo
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
pluto-ai/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Main UI (chat + output panel)
│   ├── layout.tsx         # Layout wrapper with theme
│   ├── globals.css        # Global Tailwind + accessibility styles
│   └── api/chat/route.ts  # API endpoint for chat
├── components/             # React components
│   ├── ChatPanel.tsx      # User chat input interface
│   ├── OutputPanel.tsx    # Output with animated text + subtitles
│   ├── AccessibilityControls.tsx # Font size/theme toggles
│   └── Loader.tsx         # Simple paw-print animation
├── lib/                    # Core logic
│   ├── nemotron.ts        # OpenAI SDK client for Nemotron-9B-v2 API
│   ├── orchestrator.ts    # Main reasoning and routing logic
│   ├── explainability.ts # Builds "How Pluto Reasoned" text
│   ├── imageGeneration.ts # Image generation logic
│   ├── videoGeneration.ts # Video generation logic
│   └── agents/            # Specialized agents
│       ├── textAgent.ts   # Summarize & simplify
│       ├── imageAgent.ts  # Simplify image captions/OCR
│       ├── videoAgent.ts  # Summarize visual scenes
│       ├── visualAgent.ts # Create diagrams
│       ├── textToImageAgent.ts # Generate images
│       └── textToVideoAgent.ts # Generate videos
├── public/                 # Static assets
│   ├── logo.jpeg          # Pluto logo
│   └── icons/             # Accessibility icons
└── styles/                 # Additional styles
    └── theme.css          # Color variables matching logo theme
```

## Usage

1. Enter your question or upload content in the chat panel
2. Wait for Pluto to process your request
3. View the simplified explanation in the output panel
4. Adjust accessibility settings (font size, theme, contrast, etc.)

## License

MIT

https://docs.google.com/document/d/19BnEgByiIroutMUesIan2URdubTlufJ3RlMBOy3OUuY/edit?usp=sharing

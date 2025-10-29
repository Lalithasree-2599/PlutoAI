# Pluto AI Setup Guide

## What's Changed

The project has been updated to use the **NVIDIA NIM API with OpenAI SDK**:

- ✅ **OpenAI SDK** added to dependencies
- ✅ **Streaming support** with reasoning tokens
- ✅ **Thinking tokens** configured (1024-2048 tokens)
- ✅ **API key** already configured in `.env.local`
- ✅ All agent functions now return both content and reasoning

## API Configuration

### Key Changes:

1. **API Client**: Now uses OpenAI SDK with NIM endpoint
2. **Model**: `nvidia/nvidia-nemotron-nano-9b-v2`
3. **Streaming**: Enabled with real-time content and reasoning extraction
4. **Thinking Tokens**: Min 1024, Max 2048 tokens for deep reasoning

### Implementation Details:

- **Base URL**: `https://integrate.api.nvidia.com/v1`
- **Model**: `nvidia/nvidia-nemotron-nano-9b-v2`
- **Streaming**: `true`
- **Extra Body**:
  ```json
  {
    "min_thinking_tokens": 1024,
    "max_thinking_tokens": 2048
  }
  ```

## How It Works

1. **User submits query** → Orchestrator detects content type
2. **Query routes** to appropriate agent (text/image/video/general)
3. **Agent calls NIM API** with OpenAI SDK
4. **Streaming response** provides both:
   - Regular content (what user sees)
   - Reasoning content (thinking process)
5. **UI displays** content with option to show reasoning

## Reasoning Transparency

The system automatically captures the AI's "thinking" process:

- **Reasoning tokens** are extracted from the streaming response
- Shown in the "How Pluto Reasoned" section
- Provides transparency into the AI's decision-making

## Next Steps

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Access the app**:
   Open http://localhost:3000 in your browser

4. **Test it**:
   - Ask any question
   - See the streaming response
   - Click "Show How Pluto Reasoned" to see the thinking process

## Environment Variables

The `.env.local` file contains:
```
NIM_API_KEY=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
```

**Note**: This is already configured for you!

## Troubleshooting

### If you get import errors:

```bash
npm install openai@^4.20.0
```

### If streaming doesn't work:

Check that the model supports streaming and reasoning tokens.

### If you see API errors:

1. Verify the API key is correct in `.env.local`
2. Check network connectivity to NVIDIA API
3. Ensure you have access to the Nemotron model

## Architecture

```
User Query
    ↓
Orchestrator (content type detection)
    ↓
Agent Selection (text/image/video/general)
    ↓
NIM API Call (OpenAI SDK)
    ↓
Stream Processing (content + reasoning)
    ↓
Return to UI
    ↓
Display (with reasoning toggle)
```

Enjoy building with Pluto AI! 🚀


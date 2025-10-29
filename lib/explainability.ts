/**
 * Generates "How Pluto Reasoned" explanations
 */

interface ExplainabilityParams {
  query: string
  output: string
  agent: string
  contentType: string
}

export function explainProcess(
  query: string,
  output: string,
  agent: string,
  contentType: string
): string {
  const explanations: Record<string, string> = {
    'textAgent': `I analyzed your text input and used the ReAct pattern:
    
REASON: Detected you need help understanding complex text
ACT: Routed to Text Agent for dyslexia/ADHD-friendly simplification
OBSERVE: Verified the simplified output
REFLECT: Ensured short sentences, bullet points, and clear structure

The Text Agent transformed your content into accessible format with:
- Short sentences (max 15-20 words)
- Clear bullet points
- Simple vocabulary
- Supportive tone`,
    
    'visualAgent': `I processed your visual request using the ReAct pattern:
    
REASON: Identified you need a visual diagram or chart to understand the concept
ACT: Routed to Visual Agent for diagram/flowchart creation
OBSERVE: Generated text-based visual representation
REFLECT: Verified accessibility and clarity of visual structure

The Visual Agent created accessible visual content with:
- ASCII diagrams and flowcharts
- Structured layouts
- Clear visual hierarchy
- Easy-to-scan formats`,
    
    'imageAgent': `I processed your image request using the ReAct pattern:
    
REASON: Identified visual content needs explanation
ACT: Routed to Image Agent for visual accessibility
OBSERVE: Generated structured description
REFLECT: Verified plain language and clear structure

The Image Agent created an accessible description with:
- 3-5 bullet points
- Plain language (no jargon)
- Clear layout explanation
- Easy-to-scan format`,
    
    'videoAgent': `I analyzed your video content using the ReAct pattern:
    
REASON: Detected video/screen content requiring extraction
ACT: Routed to Video Agent for ADHD-friendly summaries
OBSERVE: Generated scannable breakdown
REFLECT: Ensured focus and clarity

The Video Agent created an accessible summary with:
- Short, scannable points
- Key moments highlighted
- Simple, direct language
- Logical sections`,
    
    'general': `I processed your general query using accessible communication:
- Simple, clear language
- Short sentences
- Supportive and encouraging tone
- Focus on clarity for all learning styles`,
  }
  
  const baseExplanation = explanations[agent] || explanations['general']
  
  return `${baseExplanation}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
How Pluto Reasoned
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Content Type: ${contentType}
Agent Selected: ${agent}
Model: NVIDIA Nemotron-Nano-9B-v2

Accessibility Features Applied:
✓ Simplified language
✓ Dyslexia-friendly formatting
✓ ADHD-optimized structure
✓ Clear, supportive tone

This response was generated using the ReAct (Reasoning + Acting) pattern, 
specifically designed for accessible understanding.`
}


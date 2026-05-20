import type { SimulationResult, PivotSuggestion, MarketSize, Headline } from './types';

export async function runSimulation(idea: string, apiKey: string): Promise<SimulationResult> {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4000,
      system: `You are a brutally honest product simulation engine. You generate the reactions of 1000 real, diverse people to a product idea. Your job is not to encourage. Your job is to simulate reality. Include power users, skeptics, confused users, enthusiastic evangelists, indifferent passers-by, and people who completely misread the idea. Be specific. Be real. No corporate-speak.

Respond ONLY with valid JSON. No markdown. No explanation. No code fences. Just the JSON object.`,
      messages: [{
        role: 'user',
        content: `Simulate 1000 users reacting to: "${idea}"

Return EXACTLY this JSON structure:
{
  "dna": {
    "problem": "<one sentence: what problem this solves>",
    "solution": "<one sentence: how it solves it>",
    "novelty": "<one sentence: what's genuinely new here>",
    "risk": "<one sentence: the biggest threat to this idea>"
  },
  "stats": {
    "retention": <0-100>,
    "rageQuits": <0-200>,
    "fans": <0-100>,
    "confused": <0-200>,
    "wouldPay": <0-100>,
    "wouldShare": <0-100>
  },
  "personas": [
    {
      "id": "<unique string>",
      "name": "<FirstName L.>",
      "role": "<specific job title, age>",
      "sentiment": "loved" | "meh" | "bounced",
      "reaction": "<1-2 brutally honest sentences. specific details. no generic praise or criticism.>"
    }
  ],
  "report": {
    "landed": ["<specific thing that worked>", "<thing>", "<thing>"],
    "killed": ["<specific failure>", "<failure>", "<failure>"],
    "getsIt": ["<precise audience segment>", "<segment>"],
    "bounced": ["<precise audience segment>", "<segment>"],
    "verdict": "<one sentence. definitive. no hedging. the truth about this idea.>",
    "category": "<one of: productivity | social | dev-tools | health | finance | education | entertainment | other>"
  }
}

Generate exactly 18 personas. Age range 17-62. Mix technical and non-technical. Include at least 2 who completely misunderstood the idea. Include at least 2 who loved it for an unexpected reason.`
      }],
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`API error ${res.status}: ${errText}`);
  }

  const data = await res.json();
  const text = data.content[0].text;
  // Strip potential markdown fences
  const cleaned = text.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim();
  return JSON.parse(cleaned);
}

export async function chatWithPersona(
  persona: { name: string; role: string; sentiment: string; reaction: string },
  idea: string,
  messages: { role: string; text: string }[],
  userText: string,
  apiKey: string
): Promise<string> {
  const apiMessages = messages.map(m => ({
    role: m.role as 'user' | 'assistant',
    content: m.text,
  }));
  apiMessages.push({ role: 'user', content: userText });

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      system: `You are ${persona.name}, a ${persona.role}. You just reacted to this product idea: "${idea}". Your initial reaction was: "${persona.reaction}". You felt: ${persona.sentiment}.

Stay completely in character. Answer as this specific person would — with their knowledge level, their biases, their job context, their daily frustrations. Be honest. Be specific. If you're skeptical, say exactly why. If you loved it, say what would make you share it. Never break character. Never be generic. Keep responses to 2-3 sentences.`,
      messages: apiMessages,
    }),
  });

  if (!res.ok) throw new Error(`API error ${res.status}`);
  const data = await res.json();
  return data.content[0].text;
}

export async function generatePivots(
  idea: string,
  report: { getsIt: string[]; bounced: string[]; killed: string[] },
  apiKey: string
): Promise<PivotSuggestion[]> {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2000,
      system: `You are a product strategist. Given an idea and its simulated validation results, generate exactly 3 concrete pivot suggestions. Each pivot is a modified version of the original idea that would score higher with the audience that bounced, OR would score even higher with the audience that loved it. Be specific. No vague advice. Respond ONLY with valid JSON. No markdown. No explanation. No code fences.`,
      messages: [{
        role: 'user',
        content: `Original idea: "${idea}"
Who loved it: ${report.getsIt.join(', ')}
Who bounced: ${report.bounced.join(', ')}
What killed it: ${report.killed.join(', ')}

Return JSON:
{
  "pivots": [
    {
      "title": "<6 words max>",
      "description": "<2 sentences. what changes and why it works better>",
      "targetAudience": "<who this now targets>",
      "tradeoff": "<what you lose by pivoting>"
    }
  ]
}`
      }],
    }),
  });

  if (!res.ok) throw new Error(`API error ${res.status}`);
  const data = await res.json();
  const text = data.content[0].text.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim();
  return JSON.parse(text).pivots;
}

export async function generateMarketSize(idea: string, report: any, apiKey: string): Promise<MarketSize> {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      system: `You are a market analyst. Estimate the market size for a product idea. Be realistic. Respond ONLY with valid JSON. No markdown. No code fences.`,
      messages: [{
        role: 'user',
        content: `Idea: "${idea}"
Category: ${report.category}
Target audience: ${report.getsIt?.join(', ')}

Return JSON:
{
  "tam": { "size": "$X.XB", "description": "<one line>" },
  "sam": { "size": "$XXXM", "description": "<one line>" },
  "som": { "size": "$X.XM", "description": "<one line>" },
  "confidence": "low" | "medium" | "high",
  "note": "Based on public market research. Treat as directional only."
}`
      }],
    }),
  });

  if (!res.ok) throw new Error(`API error ${res.status}`);
  const data = await res.json();
  const text = data.content[0].text.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim();
  return JSON.parse(text);
}

export async function generateHeadlines(idea: string, report: any, apiKey: string): Promise<Headline[]> {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1500,
      system: `You are a landing page copywriter. Generate headlines based on what resonated with the target audience. Respond ONLY with valid JSON. No markdown. No code fences.`,
      messages: [{
        role: 'user',
        content: `Idea: "${idea}"
What landed: ${report.landed?.join(', ')}
Target audience: ${report.getsIt?.join(', ')}

Return JSON:
{
  "headlines": [
    { "headline": "<short punchy headline>", "subheadline": "<1-2 sentence supporting copy>", "cta": "<button text>" }
  ]
}
Generate exactly 5 headlines. Tones: direct, bold, curious, problem-first, benefit-first.`
      }],
    }),
  });

  if (!res.ok) throw new Error(`API error ${res.status}`);
  const data = await res.json();
  const text = data.content[0].text.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim();
  return JSON.parse(text).headlines;
}

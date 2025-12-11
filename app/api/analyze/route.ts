import { NextRequest } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
// Allow model override via env; default to a generally available model with a fallback
const PRIMARY_GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";
const FALLBACK_GEMINI_MODEL = "gemini-1.5-flash";

async function callGeminiWithRetry<T>(fn: () => Promise<T>, retries = 3): Promise<T> {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (err: any) {
      const status = err?.response?.status || err?.status;

      // Treat 429/503 as transient and back off a bit before retrying
      if ((status === 429 || status === 503) && i < retries - 1) {
        await new Promise((r) => setTimeout(r, 500 * (i + 1)));
        continue;
      }
      throw err;
    }
  }

  throw new Error("Failed to call Gemini");
}

async function callGeminiWithModelFallback<T>(call: (modelName: string) => Promise<T>): Promise<T> {
  const tryModel = (modelName: string) => callGeminiWithRetry(() => call(modelName));

  try {
    return await tryModel(PRIMARY_GEMINI_MODEL);
  } catch (err) {
    if (PRIMARY_GEMINI_MODEL !== FALLBACK_GEMINI_MODEL) {
      console.warn(
        `Primary Gemini model ${PRIMARY_GEMINI_MODEL} failed, falling back to ${FALLBACK_GEMINI_MODEL}`,
        err,
      );
      return tryModel(FALLBACK_GEMINI_MODEL);
    }
    throw err;
  }
}

// Helper to stream JSON lines
function createStream() {
  const encoder = new TextEncoder();
  let controller: ReadableStreamDefaultController;
  
  const stream = new ReadableStream({
    start(c) {
      controller = c;
    },
  });

  const send = (data: any) => {
    controller.enqueue(encoder.encode(JSON.stringify(data) + "\n"));
  };

  const close = () => {
    controller.close();
  };

  return { stream, send, close };
}

export async function POST(request: NextRequest) {
  const { url } = await request.json();
  
  if (!url) {
    return new Response(JSON.stringify({ error: "URL required" }), { status: 400 });
  }

  const { stream, send, close } = createStream();

  // Run analysis in background
  (async () => {
    try {
      const state: any = { url, timestamp: new Date().toISOString() };

      // 1. Screenshot Agent
      send({ type: "agent_start", agent: "screenshot" });
      send({ type: "agent_thinking", agent: "screenshot", thought: "Capturing screenshot of target..." });
      
      const screenshot = await captureScreenshot(url);
      state.screenshot = screenshot;
      
      send({ type: "agent_complete", agent: "screenshot" });

      // 2. Vision Agent
      send({ type: "agent_start", agent: "vision" });
      send({ type: "agent_thinking", agent: "vision", thought: "Analyzing visual hierarchy, layout, and UX patterns..." });
      
      const vision = await analyzeVision(screenshot);
      state.vision = vision;
      
      send({ type: "agent_complete", agent: "vision" });

      // 3. Research Agent
      send({ type: "agent_start", agent: "research" });
      send({ type: "agent_thinking", agent: "research", thought: "Researching company, competitors, and market position..." });
      
      const research = await conductResearch(url);
      state.research = research;
      
      send({ type: "agent_complete", agent: "research" });

      // 4. Positioning Agent
      send({ type: "agent_start", agent: "positioning" });
      send({ type: "agent_thinking", agent: "positioning", thought: "Analyzing messaging, value proposition, and differentiation..." });
      
      const positioning = await analyzePositioning(state);
      state.positioning = positioning;
      
      send({ type: "agent_complete", agent: "positioning" });

      // 5. Critique Agent
      send({ type: "agent_start", agent: "critique" });
      send({ type: "agent_thinking", agent: "critique", thought: "Synthesizing findings and identifying opportunities..." });
      
      const critique = await generateCritique(state);
      state.critique = critique;
      
      send({ type: "agent_complete", agent: "critique" });

      // 6. Devil's Advocate Agent
      send({ type: "agent_start", agent: "advocate" });
      send({ type: "agent_thinking", agent: "advocate", thought: "Challenging assumptions and finding counterarguments..." });
      
      const advocate = await playDevilsAdvocate(state);
      state.advocate = advocate;
      
      send({ type: "agent_complete", agent: "advocate" });

      // 7. Synthesis Agent
      send({ type: "agent_start", agent: "synthesis" });
      send({ type: "agent_thinking", agent: "synthesis", thought: "Resolving debates and assigning confidence scores..." });
      
      const synthesis = await synthesizeFindings(state);
      state.synthesis = synthesis;
      
      send({ type: "agent_complete", agent: "synthesis" });

      // 8. Strategy Agent
      send({ type: "agent_start", agent: "strategy" });
      send({ type: "agent_thinking", agent: "strategy", thought: "Generating prioritized recommendations..." });
      
      const strategy = await generateStrategy(state);
      state.strategy = strategy;
      
      send({ type: "agent_complete", agent: "strategy" });

      // 9. Generative Agent
      send({ type: "agent_start", agent: "generative" });
      send({ type: "agent_thinking", agent: "generative", thought: "Creating improved mockups and suggestions..." });
      
      const generative = await generateImprovements(state);
      state.generative = generative;
      
      send({ type: "agent_complete", agent: "generative" });

      // Send final report
      send({ type: "report", report: state });

    } catch (error) {
      console.error("Analysis error:", error);
      send({ type: "error", message: error instanceof Error ? error.message : "Analysis failed" });
    } finally {
      close();
    }
  })();

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Transfer-Encoding": "chunked",
    },
  });
}

// Screenshot capture using ScreenshotOne API
async function captureScreenshot(url: string): Promise<string> {
  const apiKey = process.env.SCREENSHOTONE_API_KEY;
  
  if (!apiKey) {
    // Return placeholder if no API key
    return `https://image.thum.io/get/width/1200/crop/800/noanimate/${encodeURIComponent(url)}`;
  }

  const screenshotUrl = `https://api.screenshotone.com/take?url=${encodeURIComponent(
    url
  )}&access_key=${apiKey}&full_page=true&format=png&block_ads=true&block_cookie_banners=true`;
  
  return screenshotUrl;
}

// Vision analysis using Gemini
async function analyzeVision(screenshotUrl: string) {
  // Fetch image and convert to base64
  const response = await fetch(screenshotUrl);
  const arrayBuffer = await response.arrayBuffer();
  const base64 = Buffer.from(arrayBuffer).toString("base64");
  
  const prompt = `Analyze this website screenshot as a senior product designer. Provide a detailed analysis in the following JSON format:

{
  "layout": "Description of the overall layout structure",
  "hierarchy": "Analysis of visual hierarchy and information architecture",
  "colorScheme": "Description of colors used and their effectiveness",
  "typography": "Analysis of fonts, sizing, and readability",
  "cta": "Analysis of call-to-action buttons and their effectiveness",
  "frictionPoints": ["List of UX friction points or usability issues"],
  "strengths": ["List of design strengths"],
  "weaknesses": ["List of design weaknesses"]
}

Be specific and actionable in your analysis. Return ONLY valid JSON.`;

  try {
    const result = await callGeminiWithModelFallback((modelName) =>
      genAI.getGenerativeModel({ model: modelName }).generateContent([
        prompt,
        {
          inlineData: {
            mimeType: "image/png",
            data: base64,
          },
        },
      ]),
    );

    const text = result.response.text();
    return parseJSON(text);
  } catch (err) {
    console.error("Vision analysis failed, continuing with placeholder:", err);
    return {
      layout: "Vision analysis unavailable (model rate limit or error)",
      hierarchy: "Vision analysis unavailable (model rate limit or error)",
      colorScheme: "Vision analysis unavailable (model rate limit or error)",
      typography: "Vision analysis unavailable (model rate limit or error)",
      cta: "Vision analysis unavailable (model rate limit or error)",
      frictionPoints: [],
      strengths: [],
      weaknesses: [],
    };
  }
}

// Research using Serper API
async function conductResearch(url: string) {
  const apiKey = process.env.SERPER_API_KEY;
  const domain = new URL(url).hostname.replace("www.", "");
  
  let companyInfo = "";
  let competitors: string[] = [];
  let funding = "";
  let marketPosition = "";

  if (apiKey) {
    // Search for company info
    const companySearch = await searchGoogle(`${domain} company about`, apiKey);
    companyInfo = companySearch.snippet || "Unable to find company information";

    // Search for competitors
    const competitorSearch = await searchGoogle(`${domain} competitors alternatives`, apiKey);
    competitors = extractCompetitors(competitorSearch);

    // Search for funding
    const fundingSearch = await searchGoogle(`${domain} funding raised valuation`, apiKey);
    funding = fundingSearch.snippet || "Funding information not found";

    // Market position
    const marketSearch = await searchGoogle(`${domain} market share position`, apiKey);
    marketPosition = marketSearch.snippet || "Market position information not found";
  } else {
    // Fallback without API
    companyInfo = `Analysis of ${domain}`;
    competitors = ["Competitor analysis requires Serper API key"];
    marketPosition = "Market position analysis requires Serper API key";
  }

  return {
    companyInfo,
    competitors,
    funding,
    marketPosition,
  };
}

async function searchGoogle(query: string, apiKey: string) {
  const response = await fetch("https://google.serper.dev/search", {
    method: "POST",
    headers: {
      "X-API-KEY": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ q: query, num: 3 }),
  });

  const data = await response.json();
  return {
    snippet: data.organic?.[0]?.snippet || "",
    results: data.organic || [],
  };
}

function extractCompetitors(searchResult: any): string[] {
  const competitors: string[] = [];
  const text = searchResult.results?.map((r: any) => r.snippet).join(" ") || "";
  
  // Simple extraction - in production you'd use NER
  const patterns = [
    /alternatives?\s+(?:to\s+)?(?:include\s+)?([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/gi,
    /competitors?\s+(?:like\s+|such as\s+)?([A-Z][a-z]+)/gi,
  ];
  
  patterns.forEach(pattern => {
    let match;
    while ((match = pattern.exec(text)) !== null) {
      if (match[1] && !competitors.includes(match[1])) {
        competitors.push(match[1]);
      }
    }
  });

  return competitors.slice(0, 5);
}

// Positioning analysis using Gemini
async function analyzePositioning(state: any) {
  const prompt = `Based on this product analysis data, analyze the company's positioning:

Visual Analysis: ${JSON.stringify(state.vision)}
Research: ${JSON.stringify(state.research)}

Provide analysis in this JSON format:
{
  "valueProposition": "What is their core value proposition?",
  "targetAudience": "Who is their target audience?",
  "messaging": "How effective is their messaging?",
  "differentiation": "How do they differentiate from competitors?",
  "weakPoints": ["List of positioning weaknesses"]
}

Return ONLY valid JSON.`;

  const result = await callGeminiWithModelFallback((modelName) =>
    genAI.getGenerativeModel({ model: modelName }).generateContent(prompt),
  );
  return parseJSON(result.response.text());
}

// Critique synthesis using Gemini
async function generateCritique(state: any) {
  const prompt = `As a senior product strategist, synthesize these findings into a critical analysis:

Vision: ${JSON.stringify(state.vision)}
Research: ${JSON.stringify(state.research)}
Positioning: ${JSON.stringify(state.positioning)}

Provide analysis in this JSON format:
{
  "summary": "Executive summary of findings",
  "keyFindings": ["List of most important findings"],
  "opportunities": ["List of growth opportunities"],
  "threats": ["List of competitive threats or risks"]
}

Return ONLY valid JSON.`;

  const result = await callGeminiWithModelFallback((modelName) =>
    genAI.getGenerativeModel({ model: modelName }).generateContent(prompt),
  );
  return parseJSON(result.response.text());
}

// Devil's advocate using Gemini
async function playDevilsAdvocate(state: any) {
  const prompt = `You are a devil's advocate. Challenge the following analysis and findings:

Critique: ${JSON.stringify(state.critique)}
Positioning: ${JSON.stringify(state.positioning)}

Your job is to find holes in the analysis, challenge assumptions, and identify risks. Provide response in this JSON format:
{
  "challenges": ["List of challenges to the findings"],
  "counterpoints": ["Alternative interpretations or counterarguments"],
  "risksOfRecommendations": ["Potential risks if the recommendations are followed"]
}

Be critical but constructive. Return ONLY valid JSON.`;

  const result = await callGeminiWithModelFallback((modelName) =>
    genAI.getGenerativeModel({ model: modelName }).generateContent(prompt),
  );
  return parseJSON(result.response.text());
}

// Synthesis resolution using Gemini
async function synthesizeFindings(state: any) {
  const prompt = `Resolve the debate between the critique and devil's advocate:

Original Critique: ${JSON.stringify(state.critique)}
Devil's Advocate: ${JSON.stringify(state.advocate)}

Synthesize into final conclusions with confidence scores. Provide response in this JSON format:
{
  "resolvedFindings": ["List of findings that survived scrutiny"],
  "confidenceScores": {
    "uxAnalysis": 0.0-1.0,
    "competitivePosition": 0.0-1.0,
    "growthOpportunities": 0.0-1.0,
    "threatAssessment": 0.0-1.0
  },
  "uncertainties": ["Areas where more research is needed"]
}

Return ONLY valid JSON.`;

  const result = await callGeminiWithModelFallback((modelName) =>
    genAI.getGenerativeModel({ model: modelName }).generateContent(prompt),
  );
  return parseJSON(result.response.text());
}

// Strategy generation using Gemini
async function generateStrategy(state: any) {
  const prompt = `Generate strategic recommendations based on this analysis:

Synthesis: ${JSON.stringify(state.synthesis)}
Vision: ${JSON.stringify(state.vision)}
Positioning: ${JSON.stringify(state.positioning)}

Provide prioritized recommendations in this JSON format:
{
  "immediate": ["Actions to take this week"],
  "shortTerm": ["Actions for the next 1-3 months"],
  "longTerm": ["Strategic initiatives for 3-6 months"],
  "prioritization": "Explanation of why these are prioritized this way"
}

Be specific and actionable. Return ONLY valid JSON.`;

  const result = await callGeminiWithModelFallback((modelName) =>
    genAI.getGenerativeModel({ model: modelName }).generateContent(prompt),
  );
  return parseJSON(result.response.text());
}

// Generative improvements using Gemini
async function generateImprovements(state: any) {
  const prompt = `Generate specific improvement suggestions:

Vision Analysis: ${JSON.stringify(state.vision)}
Strategy: ${JSON.stringify(state.strategy)}

Provide creative suggestions in this JSON format:
{
  "ctaSuggestions": ["3-5 improved CTA copy suggestions"],
  "messagingAlternatives": ["3-5 alternative headline/tagline suggestions"],
  "wireframeSvg": "Simple SVG code for an improved hero section layout (use viewBox='0 0 400 200' and basic shapes)"
}

Make the SVG simple but illustrative of the recommended changes. Return ONLY valid JSON.`;

  const result = await callGeminiWithModelFallback((modelName) =>
    genAI.getGenerativeModel({ model: modelName }).generateContent(prompt),
  );
  return parseJSON(result.response.text());
}

// Helper to parse JSON from LLM output
function parseJSON(text: string) {
  // Remove markdown code blocks if present
  let cleaned = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
  
  try {
    return JSON.parse(cleaned);
  } catch (e) {
    console.error("JSON parse error:", e, "Text:", cleaned);
    // Try to extract JSON from the text
    const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[0]);
      } catch (e2) {
        console.error("Secondary JSON parse error:", e2);
      }
    }
    return { error: "Failed to parse response", raw: cleaned };
  }
}

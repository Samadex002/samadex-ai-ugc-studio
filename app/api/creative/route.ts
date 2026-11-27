import { NextRequest, NextResponse } from "next/server";
export const runtime = "nodejs";
export async function POST(req: NextRequest) {
  try {
    const key = process.env.GROQ_API_KEY;
    if (!key) return NextResponse.json({ error: "Groq is not connected yet. Add GROQ_API_KEY in Vercel → Project Settings → Environment Variables, then redeploy." }, { status: 503 });
    const body = await req.json();
    if (body.task !== "brief") return NextResponse.json({ error: "Unsupported creative task." }, { status: 400 });
    const { client = {}, content = {} } = body;
    const prompt = `You are the senior content strategist and video creative director inside SAMADEX Creative Studio. Create a practical, client-specific video production brief using ONLY supplied facts. Never invent testimonials, results, prices, guarantees, credentials, customer stories, product features or claims. Clearly mark missing information as [CONFIRM WITH CLIENT]. If conversation details conflict, flag the conflict instead of choosing silently.
CLIENT PROFILE
Business: ${client.name || "Not supplied"}
Website: ${client.website || "Not supplied"}
Industry: ${client.industry || "Not supplied"}
Audience: ${client.audience || "Not supplied"}
Services / offer: ${client.offer || "Not supplied"}
Additional notes: ${client.notes || "Not supplied"}
Client conversation: ${client.conversation || "Not supplied"}
Article URL: ${client.articleUrl || "Not supplied"}
CONTENT REQUEST
Format: ${content.type || "Educational video"}
Objective: ${content.goal || "Not supplied"}
Topic / key message / article information: ${content.topic || "Not supplied"}
Create sections: 1) Client context summary, 2) recommended angle and why, 3) audience and single core message, 4) 3 hook options, 5) complete spoken script with natural language, 6) scene-by-scene table with timing, visuals, on-screen text and voiceover, 7) motion / UGC / image guidance appropriate to the chosen format, 8) CTA, 9) production prompt ready for a video tool, 10) facts to verify before publishing. Keep the content specific, persuasive without hype, and appropriate for the stated business. If an article's contents were not supplied, do not pretend to have read it; ask for the article text or source material.`;
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: "llama-3.3-70b-versatile", temperature: 0.55, max_tokens: 3500, messages: [{ role: "system", content: "You create accurate, commercially useful video briefs. Follow the supplied facts and structure." }, { role: "user", content: prompt }] })
    });
    const data = await response.json();
    if (!response.ok) return NextResponse.json({ error: data?.error?.message || "Groq request failed. Check API key, model availability and usage limits." }, { status: response.status });
    return NextResponse.json({ result: data.choices?.[0]?.message?.content || "No brief was returned." });
  } catch {
    return NextResponse.json({ error: "The request could not be processed. Please try again." }, { status: 500 });
  }
}

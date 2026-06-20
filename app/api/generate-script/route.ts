import { generateText } from 'ai';
import { z } from 'zod';

const GenerateScriptRequestSchema = z.object({
  topic: z.string().min(1),
  platform: z.enum(['youtube', 'tiktok', 'instagram', 'linkedin']),
  duration: z.enum(['15s', '30s', '60s', '120s']),
  tone: z.enum(['cinematic', 'energetic', 'educational', 'conversational', 'dramatic']),
});

const scriptSystemPrompt = `You are an expert video script writer specializing in creating engaging, data-driven scripts that maximize viewer retention.

Your scripts follow these principles:
1. HOOK (First 5 seconds): Start with Pattern Interrupt, Negative Frame, or Direct Value Promise
2. MULTI-COLUMN FORMAT: Each beat must include timing, audio, visuals, on-screen text, and dialogue
3. PACING: Adjust visual cuts and dialogue speed based on tone and platform
4. PLATFORM OPTIMIZATION: Tailor CTAs and format to platform (YouTube: Subscribe button, TikTok: Follow, Instagram: Link in bio)

Output format: Return a JSON array of script beats with this structure:
{
  "beats": [
    {
      "time_start": "0:00",
      "time_end": "0:05",
      "pacing": "Fast cut with visual transition",
      "visuals": "Description of visual content",
      "audio": "Sound effects, music style, or silence",
      "text": "On-screen text (max 3 words per beat)",
      "dialogue": "Exact script dialogue to read"
    }
  ]
}

Ensure dialogue is natural, persuasive, and platform-appropriate.`;

// Mock response for demo purposes when API key is not configured
function generateMockScript(topic: string, duration: string, tone: string, platform: string) {
  const durationMap: Record<string, number> = { '15s': 15, '30s': 30, '60s': 60, '120s': 120 };
  const totalSeconds = durationMap[duration] || 60;
  const beatsCount = Math.ceil(totalSeconds / 5);

  const beats = Array.from({ length: beatsCount }, (_, i) => ({
    time_start: `0:${String(i * 5).padStart(2, '0')}`,
    time_end: `0:${String((i + 1) * 5).padStart(2, '0')}`,
    pacing: i === 0 ? 'Fast hook with visual pop' : 'Medium paced',
    visuals: i === 0 ? 'Eye-catching visual hook' : `B-roll related to "${topic}"`,
    audio: i === 0 ? 'Upbeat music sting' : 'Background music with voiceover',
    text: i === 0 ? 'STOP SCROLLING' : 'Key insight',
    dialogue: i === 0 
      ? `Ever wondered about ${topic.toLowerCase()}? You won't believe what we discovered...`
      : `Check this out: ${topic} is changing how creators work.`,
  }));

  return { beats };
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { topic, platform, duration, tone } = GenerateScriptRequestSchema.parse(body);

    // Check if API is configured, use mock if not
    if (!process.env.OPENAI_API_KEY && !process.env.AI_GATEWAY_API_KEY) {
      console.log('[v0] Using mock script generation (no API keys configured)');
      return Response.json(generateMockScript(topic, duration, tone, platform));
    }

    const userPrompt = `Generate a ${duration} video script about: "${topic}"
    
Platform: ${platform}
Tone: ${tone}

Requirements:
- First 5 seconds must have a strong hook that stops scrolling
- Include visual transitions and B-roll suggestions
- Add specific sound design recommendations
- Include on-screen text cues
- End with a platform-specific CTA (YouTube: subscribe, TikTok: follow, Instagram: link in bio, LinkedIn: connect)
- Ensure the script matches the ${tone} tone throughout

Return ONLY valid JSON in the exact format specified.`;

    const result = await generateText({
      model: 'openai/gpt-4-turbo',
      system: scriptSystemPrompt,
      prompt: userPrompt,
      temperature: 0.7,
      maxTokens: 2000,
    });

    // Parse the generated script
    try {
      const jsonMatch = result.text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('No valid JSON found in response');
      }
      const scriptData = JSON.parse(jsonMatch[0]);
      return Response.json(scriptData);
    } catch (parseError) {
      console.error('[v0] Failed to parse AI response:', parseError);
      // Fallback to mock response if parsing fails
      return Response.json(generateMockScript(topic, duration, tone, platform));
    }
  } catch (error) {
    console.error('[v0] Script generation error:', error);
    // Return a basic mock response for demo
    const body = await req.json().catch(() => ({}));
    return Response.json(
      generateMockScript(body.topic || 'video content', body.duration || '60s', body.tone || 'cinematic', body.platform || 'youtube')
    );
  }
}

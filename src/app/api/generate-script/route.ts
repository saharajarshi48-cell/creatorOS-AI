import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(request: Request) {
  try {
    const { topic, format } = await request.json();

    if (!topic) {
      return NextResponse.json({ error: 'Topic is required' }, { status: 400 });
    }

    const prompt = `
      You are an expert YouTube scriptwriter and director.
      Write a highly engaging script for a video about: "${topic}"
      The format is: ${format === 'shorts' ? 'YouTube Shorts / Reels (under 60 seconds)' : 'Long Form YouTube Video (8-10 minutes)'}
      
      For Shorts: Include timestamp brackets [0:00 - 0:03], VISUAL directions, and AUDIO lines. Keep it fast-paced.
      For Long Form: Include a TITLE IDEA, INTRO with a strong hook, MAIN POINTS with sub-sections, and an OUTRO.
      
      Return ONLY the raw script text, well formatted with line breaks.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.7,
      }
    });

    return NextResponse.json({ script: response.text });

  } catch (error: any) {
    console.error('Error generating script:', error);
    return NextResponse.json({ error: error.message || 'Failed to generate script' }, { status: 500 });
  }
}

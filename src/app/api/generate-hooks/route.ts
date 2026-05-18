import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(request: Request) {
  try {
    const { topic } = await request.json();

    if (!topic) {
      return NextResponse.json({ error: 'Topic is required' }, { status: 400 });
    }

    const prompt = `
      You are an expert YouTube growth strategist and copywriter.
      Generate exactly 4 viral hooks for a video about: "${topic}"
      
      The hooks must be strictly structured in this JSON format:
      [
        { "type": "Curiosity", "text": "Hook text here..." },
        { "type": "Storytelling", "text": "Hook text here..." },
        { "type": "Controversial", "text": "Hook text here..." },
        { "type": "Faceless", "text": "Hook text here..." }
      ]
      
      Make the hooks highly engaging, designed to stop the scroll in the first 3 seconds. Return ONLY the JSON array.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.7,
      }
    });

    const parsedHooks = JSON.parse(response.text || '[]');
    return NextResponse.json({ hooks: parsedHooks });

  } catch (error: any) {
    console.error('Error generating hooks:', error);
    return NextResponse.json({ error: error.message || 'Failed to generate hooks' }, { status: 500 });
  }
}

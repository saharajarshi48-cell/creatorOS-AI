import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(request: Request) {
  try {
    const { url } = await request.json();

    if (!url) {
      return NextResponse.json({ error: 'Competitor URL is required' }, { status: 400 });
    }

    const prompt = `
      You are an expert YouTube growth strategist. I am giving you a competitor channel URL: "${url}".
      (Assume you have scraped this channel for this exercise).
      
      Please generate a highly realistic, actionable competitor analysis formatted exactly as the following JSON structure:
      {
        "pacingAndFormat": "Detailed analysis of their video pacing, hook style, and editing tempo...",
        "thumbnailPatterns": "Detailed analysis of the colors, text, and psychology behind their thumbnails...",
        "topVideos": [
          { "title": "A viral video title related to their niche", "views": "1.5M", "date": "1 month ago" },
          { "title": "Another viral video title", "views": "900K", "date": "2 weeks ago" }
        ],
        "contentGaps": [
          "A specific topic they haven't covered well that I can capitalize on",
          "Another content gap or audience complaint",
          "A format they aren't using (e.g. YouTube Shorts)"
        ]
      }
      
      Return ONLY the raw JSON object.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.7,
      }
    });

    const parsedInsights = JSON.parse(response.text || '{}');
    return NextResponse.json({ insights: parsedInsights });

  } catch (error: any) {
    console.error('Error generating competitor insights:', error);
    return NextResponse.json({ error: error.message || 'Failed to analyze competitor' }, { status: 500 });
  }
}

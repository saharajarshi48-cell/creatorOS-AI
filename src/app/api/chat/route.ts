import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(request: Request) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Messages array is required' }, { status: 400 });
    }

    // Format history for Gemini chat
    const history = messages.slice(0, -1).map((msg: any) => ({
      role: msg.role === 'ai' ? 'model' : 'user',
      parts: [{ text: msg.text }]
    }));
    
    const latestMessage = messages[messages.length - 1].text;

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: "You are CreatorOS AI, an expert YouTube growth strategist and coach. You help content creators grow their audience, analyze competitors, and come up with viral ideas. Keep your answers concise, actionable, and encouraging.",
        temperature: 0.7,
      },
      history: history
    });

    const response = await chat.sendMessage({ message: latestMessage });

    return NextResponse.json({ text: response.text });

  } catch (error: any) {
    console.error('Error in chat:', error);
    return NextResponse.json({ error: error.message || 'Failed to generate response' }, { status: 500 });
  }
}
